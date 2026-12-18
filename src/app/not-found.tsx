import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-linear-to-b from-slate-900 from-15% via-slate-800 to-indigo-900 text-white">
      <div className="text-center">
        <h1 className="font-serif text-8xl font-bold text-transparent bg-clip-text bg-linear-to-r from-sky-300 to-indigo-300 mb-4">
          404
        </h1>
        <h2 className="font-serif text-2xl font-semibold text-white mb-4">
          Page Not Found
        </h2>
        <p className="text-slate-300 mb-8 max-w-md mx-auto">
          Sorry, the page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center h-11 px-6 py-2 rounded-xl bg-gradient-premium text-white text-sm font-medium shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  )
}
