import type { PatientExercisePlan } from '../data/patientPlans'

const DB_NAME = 'yuitsu_physio_plans_db'
const DB_VERSION = 1
const STORE_PLANS = 'plans'
const STORE_PDFS = 'pdfs'
const SUPABASE_BUCKET = 'exercise-pdfs'
const SUPABASE_TABLE = 'patient_exercise_plans'

const RAW_SUPABASE_URL: string =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.VITE_SUPABASE_URL === 'string' &&
    import.meta.env.VITE_SUPABASE_URL.trim()) ||
  ''

const SUPABASE_URL: string = (() => {
  if (!RAW_SUPABASE_URL) return ''
  try {
    return new URL(RAW_SUPABASE_URL).origin
  } catch {
    return RAW_SUPABASE_URL.replace(/\/(rest|storage)\/v1.*$/i, '').replace(/\/+$/, '')
  }
})()

const SUPABASE_ANON_KEY: string =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.VITE_SUPABASE_ANON_KEY === 'string' &&
    import.meta.env.VITE_SUPABASE_ANON_KEY.trim()) ||
  ''

export function isCloudStorageConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)
}

/**
 * In-memory fallback for restricted / sandboxed iframe origins where IndexedDB throws SecurityError.
 */
const memoryPlans = new Map<string, PatientExercisePlan>()
const memoryPdfs = new Map<string, Blob>()

export function normalizeCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, '')
}

export function generateRandomPatientCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let suffix = ''
  for (let i = 0; i < 5; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)]
  }
  return `YT-${suffix}`
}

function supabaseHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const headers: Record<string, string> = {
    apikey: SUPABASE_ANON_KEY,
    ...extra,
  }
  if (SUPABASE_ANON_KEY.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`
  }
  return headers
}

function mapSupabaseRow(row: Record<string, unknown>): PatientExercisePlan {
  const pdfPath = typeof row.pdf_path === 'string' ? row.pdf_path : undefined
  const cloudPdfUrl = pdfPath
    ? `${SUPABASE_URL}/storage/v1/object/public/${SUPABASE_BUCKET}/${encodeURIComponent(pdfPath)}`
    : undefined
  return {
    code: normalizeCode(String(row.code ?? '')),
    patientAlias: String(row.patient_alias ?? ''),
    therapistName: String(row.therapist_name ?? ''),
    updatedDate: String(row.updated_date ?? ''),
    phaseZh: String(row.phase_zh ?? ''),
    phaseEn: String(row.phase_en ?? ''),
    titleZh: String(row.title_zh ?? ''),
    titleEn: String(row.title_en ?? ''),
    notesZh: String(row.notes_zh ?? ''),
    notesEn: String(row.notes_en ?? ''),
    cloudPdfPath: pdfPath,
    cloudPdfUrl,
    externalPdfUrl:
      typeof row.external_pdf_url === 'string' && row.external_pdf_url
        ? row.external_pdf_url
        : undefined,
    uploadedPdfName:
      typeof row.pdf_name === 'string' && row.pdf_name ? row.pdf_name : undefined,
    uploadedPdfSize:
      typeof row.pdf_size === 'number' ? row.pdf_size : undefined,
    hasUploadedPdfBlob: Boolean(pdfPath),
  }
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    try {
      if (typeof indexedDB === 'undefined') {
        reject(new Error('IndexedDB unavailable'))
        return
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION)
      req.onupgradeneeded = () => {
        const db = req.result
        if (!db.objectStoreNames.contains(STORE_PLANS)) {
          db.createObjectStore(STORE_PLANS, { keyPath: 'code' })
        }
        if (!db.objectStoreNames.contains(STORE_PDFS)) {
          db.createObjectStore(STORE_PDFS)
        }
      }
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    } catch (err) {
      reject(err)
    }
  })
}

export async function listAllPlans(): Promise<PatientExercisePlan[]> {
  if (isCloudStorageConfigured()) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}?select=*&order=created_at.desc`,
      { headers: supabaseHeaders() },
    )
    if (!res.ok) {
      throw new Error(`Cloud sync read failed (${res.status})`)
    }
    const rows = (await res.json()) as Record<string, unknown>[]
    return rows.map(mapSupabaseRow)
  }

  const map = new Map<string, PatientExercisePlan>()
  try {
    const db = await openDb()
    const saved = await new Promise<PatientExercisePlan[]>((resolve, reject) => {
      const tx = db.transaction(STORE_PLANS, 'readonly')
      const req = tx.objectStore(STORE_PLANS).getAll()
      req.onsuccess = () => resolve((req.result as PatientExercisePlan[]) || [])
      req.onerror = () => reject(req.error)
    })
    for (const p of saved) {
      map.set(normalizeCode(p.code), p)
    }
  } catch {
    // Fallback to in-memory plans
  }
  for (const [k, v] of memoryPlans.entries()) {
    map.set(k, v)
  }
  return Array.from(map.values()).sort((a, b) =>
    b.updatedDate.localeCompare(a.updatedDate),
  )
}

export async function findPlanByCode(
  rawCode: string,
): Promise<PatientExercisePlan | null> {
  const code = normalizeCode(rawCode)
  if (!code) return null

  if (isCloudStorageConfigured()) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}?code=eq.${encodeURIComponent(code)}&select=*&limit=1`,
      { headers: supabaseHeaders() },
    )
    if (!res.ok) {
      throw new Error(`Cloud lookup failed (${res.status})`)
    }
    const rows = (await res.json()) as Record<string, unknown>[]
    return rows.length > 0 ? mapSupabaseRow(rows[0]) : null
  }

  const all = await listAllPlans()
  return all.find((p) => normalizeCode(p.code) === code) ?? null
}

export async function savePlanWithPdf(
  plan: PatientExercisePlan,
  pdfFile?: File | null,
): Promise<PatientExercisePlan> {
  const code = normalizeCode(plan.code)

  if (isCloudStorageConfigured()) {
    let pdfPath = plan.cloudPdfPath
    if (pdfFile) {
      pdfPath = `${code}.pdf`
      const uploadRes = await fetch(
        `${SUPABASE_URL}/storage/v1/object/${SUPABASE_BUCKET}/${encodeURIComponent(pdfPath)}`,
        {
          method: 'POST',
          headers: supabaseHeaders({
            'Content-Type': 'application/pdf',
            'x-upsert': 'true',
          }),
          body: pdfFile,
        },
      )
      if (!uploadRes.ok) {
        throw new Error(`PDF cloud upload failed (${uploadRes.status})`)
      }
    }

    const payload = {
      code,
      patient_alias: plan.patientAlias || code,
      therapist_name: plan.therapistName,
      updated_date: plan.updatedDate,
      phase_zh: plan.phaseZh,
      phase_en: plan.phaseEn,
      title_zh: plan.titleZh,
      title_en: plan.titleEn,
      notes_zh: plan.notesZh,
      notes_en: plan.notesEn,
      pdf_path: pdfPath ?? null,
      pdf_name: pdfFile ? pdfFile.name : (plan.uploadedPdfName ?? null),
      pdf_size: pdfFile ? pdfFile.size : (plan.uploadedPdfSize ?? null),
      external_pdf_url: plan.externalPdfUrl ?? null,
    }

    const upsertRes = await fetch(
      `${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}?on_conflict=code`,
      {
        method: 'POST',
        headers: supabaseHeaders({
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=representation',
        }),
        body: JSON.stringify(payload),
      },
    )
    if (!upsertRes.ok) {
      throw new Error(`Plan record save failed (${upsertRes.status})`)
    }
    const savedRows = (await upsertRes.json()) as Record<string, unknown>[]
    return mapSupabaseRow(savedRows[0] ?? payload)
  }

  // Local IndexedDB + memory fallback (before Supabase env vars are configured)
  const normalized: PatientExercisePlan = {
    ...plan,
    code,
    ...(pdfFile
      ? {
          uploadedPdfName: pdfFile.name,
          uploadedPdfSize: pdfFile.size,
          hasUploadedPdfBlob: true,
        }
      : {}),
  }

  memoryPlans.set(normalized.code, normalized)
  if (pdfFile) {
    memoryPdfs.set(normalized.code, pdfFile)
  }

  try {
    const db = await openDb()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_PLANS, STORE_PDFS], 'readwrite')
      tx.objectStore(STORE_PLANS).put(normalized)
      if (pdfFile) {
        tx.objectStore(STORE_PDFS).put(pdfFile, normalized.code)
      }
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    // Persisted safely in memory fallback
  }
  return normalized
}

export async function deleteCustomPlan(rawCode: string): Promise<void> {
  const code = normalizeCode(rawCode)

  if (isCloudStorageConfigured()) {
    await fetch(
      `${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}?code=eq.${encodeURIComponent(code)}`,
      {
        method: 'DELETE',
        headers: supabaseHeaders(),
      },
    )
    await fetch(
      `${SUPABASE_URL}/storage/v1/object/${SUPABASE_BUCKET}/${encodeURIComponent(`${code}.pdf`)}`,
      {
        method: 'DELETE',
        headers: supabaseHeaders(),
      },
    ).catch(() => undefined)
    return
  }

  memoryPlans.delete(code)
  memoryPdfs.delete(code)
  try {
    const db = await openDb()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_PLANS, STORE_PDFS], 'readwrite')
      tx.objectStore(STORE_PLANS).delete(code)
      tx.objectStore(STORE_PDFS).delete(code)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    // Removed from memory fallback
  }
}

export async function getUploadedPdfBlob(
  plan: PatientExercisePlan,
): Promise<Blob | null> {
  if (plan.cloudPdfUrl) {
    try {
      const res = await fetch(plan.cloudPdfUrl)
      if (res.ok) return await res.blob()
    } catch {
      return null
    }
  }

  const code = normalizeCode(plan.code)
  if (memoryPdfs.has(code)) {
    return memoryPdfs.get(code) ?? null
  }
  try {
    const db = await openDb()
    return await new Promise<Blob | null>((resolve, reject) => {
      const tx = db.transaction(STORE_PDFS, 'readonly')
      const req = tx.objectStore(STORE_PDFS).get(code)
      req.onsuccess = () => resolve((req.result as Blob) || null)
      req.onerror = () => reject(req.error)
    })
  } catch {
    return null
  }
}
