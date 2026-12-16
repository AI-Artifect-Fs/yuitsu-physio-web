export interface PatientExercisePlan {
  code: string
  patientAlias: string
  therapistName: string
  updatedDate: string
  phaseZh: string
  phaseEn: string
  titleZh: string
  titleEn: string
  notesZh: string
  notesEn: string
  /** Cloud storage path when uploaded to Supabase Storage (e.g. "YT-7K92M.pdf") */
  cloudPdfPath?: string
  /** Direct public download URL when backed by Supabase Storage */
  cloudPdfUrl?: string
  /** Optional externally hosted PDF URL (e.g. Google Drive / Dropbox / Cloud R2) */
  externalPdfUrl?: string
  /** Original filename and byte size of the uploaded PDF */
  uploadedPdfName?: string
  uploadedPdfSize?: number
  hasUploadedPdfBlob?: boolean
}

/**
 * Clinic Therapist Portal Passcode.
 * Set `VITE_STAFF_PASSCODE` in your hosting environment (Vercel / Netlify / Cloudflare Pages)
 * to customize your clinic password without editing source code.
 */
export const THERAPIST_PORTAL_PASSCODE: string =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.VITE_STAFF_PASSCODE === 'string' &&
    import.meta.env.VITE_STAFF_PASSCODE.trim()) ||
  'YUITSU-STAFF'
