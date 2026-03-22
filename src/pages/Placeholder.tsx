import { Link } from 'react-router-dom'

export default function Placeholder({ title }: { title: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="text-center">
        <h1
          className="text-4xl font-bold text-text-white mb-4"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {title}
        </h1>
        <p
          className="text-text-muted text-lg mb-8"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Coming soon. We're working on something great.
        </p>
        <Link
          to="/"
          className="inline-block bg-surface border border-surface-border hover:bg-surface-hover text-text-white font-semibold text-sm px-6 py-3 no-underline transition-colors duration-200"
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
