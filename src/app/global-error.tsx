"use client"

import { useEffect } from "react"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <html lang="en">
      <body>
        <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-50 p-4">
          <div className="text-center space-y-4 max-w-md">
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900">
              Something went wrong!
            </h2>
            <p className="text-neutral-600">
              We apologize for the inconvenience. A critical error has occurred on our servers.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => reset()}
                className="inline-flex items-center justify-center h-11 px-6 py-2 rounded-xl bg-gradient-premium text-white text-sm font-medium shadow-lg cursor-pointer"
              >
                Try again
              </button>
            </div>
          </div>
        </div>
      </body>
    </html>
  )
}
