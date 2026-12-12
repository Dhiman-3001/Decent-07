import fs from 'fs/promises'
import path from 'path'
import {
  AcademicSession,
  formatAcademicSession,
  getDefaultAcademicSession,
} from './session-utils'

const SETTINGS_PATH = path.join(process.cwd(), 'src', 'data', 'site-settings.json')

/**
 * Reads the persisted academic session from src/data/site-settings.json on the server.
 * Falls back to the current calendar year session if the file is missing or invalid.
 */
export async function getAcademicSession(): Promise<AcademicSession> {
  try {
    const raw = await fs.readFile(SETTINGS_PATH, 'utf-8')
    const parsed = JSON.parse(raw)
    const startYear = Number(parsed?.startYear)
    const endYear = Number(parsed?.endYear)

    if (
      Number.isInteger(startYear) &&
      Number.isInteger(endYear) &&
      endYear > startYear
    ) {
      return {
        startYear,
        endYear,
        sessionLabel: formatAcademicSession(startYear, endYear),
      }
    }
  } catch {
    // Fallback to default if file does not exist or cannot be parsed
  }

  return getDefaultAcademicSession()
}
