export interface AcademicSession {
  startYear: number
  endYear: number
  sessionLabel: string
}

/**
 * Formats start and end years into standard academic session notation (e.g., "2026-27").
 */
export function formatAcademicSession(startYear: number, endYear: number): string {
  return `${startYear}-${String(endYear).slice(-2)}`
}

/**
 * Returns the default academic session based on the current calendar year.
 */
export function getDefaultAcademicSession(): AcademicSession {
  const currentYear = new Date().getFullYear()
  const startYear = currentYear
  const endYear = currentYear + 1
  return {
    startYear,
    endYear,
    sessionLabel: formatAcademicSession(startYear, endYear),
  }
}

/**
 * Returns dynamic year dropdown options relative to the current year:
 * - startYears: [currentYear, currentYear + 1, currentYear + 2]
 * - endYears: [currentYear + 1, currentYear + 2, currentYear + 3]
 */
export function getSessionYearOptions(baseYear: number = new Date().getFullYear()) {
  return {
    startYears: [baseYear, baseYear + 1, baseYear + 2],
    endYears: [baseYear + 1, baseYear + 2, baseYear + 3],
  }
}
