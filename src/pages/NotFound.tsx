import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <h1
          className="text-6xl font-bold text-accent mb-4"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          404
        </h1>
        <p
          className="text-text-muted text-lg mb-8"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          This filing doesn't exist. Maybe it was redacted.
        </p>
        <Link
          to="/"
          className="inline-block bg-accent hover:bg-accent-hover text-primary font-semibold text-sm px-6 py-3 no-underline transition-colors duration-200"
          style={{
            borderRadius: '8px',
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}
