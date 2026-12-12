"use client"

import { createContext, useContext, useState, useCallback, ReactNode } from "react"
import { AcademicSession, getDefaultAcademicSession } from "@/lib/session-utils"

interface SessionContextValue {
  session: AcademicSession
  setSession: (next: AcademicSession) => void
  refreshSession: () => Promise<void>
}

const SessionContext = createContext<SessionContextValue | null>(null)

export function SessionProvider({
  initialSession,
  children,
}: {
  initialSession: AcademicSession
  children: ReactNode
}) {
  const [session, setSession] = useState<AcademicSession>(initialSession)

  const refreshSession = useCallback(async () => {
    try {
      const res = await fetch('/api/settings', { cache: 'no-store' })
      if (res.ok) {
        const data = await res.json()
        if (data?.sessionLabel) {
          setSession(data)
        }
      }
    } catch (error) {
      console.error('Failed to refresh academic session:', error)
    }
  }, [])

  return (
    <SessionContext.Provider value={{ session, setSession, refreshSession }}>
      {children}
    </SessionContext.Provider>
  )
}

export function useAcademicSession(): SessionContextValue {
  const ctx = useContext(SessionContext)
  if (!ctx) {
    return {
      session: getDefaultAcademicSession(),
      setSession: () => {},
      refreshSession: async () => {},
    }
  }
  return ctx
}
