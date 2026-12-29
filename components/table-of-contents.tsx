"use client"

import { useEffect, useState } from "react"
import type { HeadingItem } from "@/content/posts"

interface TableOfContentsProps {
  headings: HeadingItem[]
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "")

  useEffect(() => {
    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: "-15% 0% -70% 0%" }
    )

    for (const heading of headings) {
      const element = document.getElementById(heading.id)
      if (element) observer.observe(element)
    }

    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) {
    return null
  }

  return (
    <nav aria-label="Table of contents" className="space-y-2.5">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        On this page
      </p>
      <ul className="space-y-1.5 border-l border-border pl-3 text-sm">
        {headings.map((heading) => {
          const isActive = activeId === heading.id
          return (
            <li
              key={heading.id}
              style={{ paddingLeft: `${Math.min(heading.level, 2) * 0.65}rem` }}
            >
              <a
                href={`#${heading.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`block py-0.5 transition-colors hover:text-foreground ${
                  isActive ? "font-medium text-primary" : "text-muted-foreground"
                }`}
              >
                {heading.text}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
