import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        404 · Not Found
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base text-muted-foreground">
        The page you requested does not exist, has been moved, or is not publicly published.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/" className="inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/projects">Browse Work</Link>
        </Button>
      </div>
    </main>
  )
}
