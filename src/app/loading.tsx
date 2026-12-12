export default function Loading() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-indigo-900 flex items-center justify-center">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-sky-400/30 rounded-full animate-spin border-t-sky-400" />
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  )
}
