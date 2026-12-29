"use client"

import { useState } from "react"
import { Check, Copy, Linkedin, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { absoluteUrl } from "@/content/site"

interface ShareButtonsProps {
  title: string
  path: string
}

export function ShareButtons({ title, path }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)
  const shareUrl = absoluteUrl(path)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share this article">
      <Button variant="outline" size="sm" asChild className="bg-card">
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2"
        >
          <Linkedin className="h-4 w-4" aria-hidden="true" />
          <span>LinkedIn</span>
        </a>
      </Button>

      <Button variant="outline" size="sm" asChild className="bg-card">
        <a
          href={`https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
          <span>Share on X</span>
        </a>
      </Button>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 bg-card"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Link copied</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>Copy link</span>
          </>
        )}
      </Button>
    </div>
  )
}
