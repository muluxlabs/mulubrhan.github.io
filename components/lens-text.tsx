import type React from "react"
import { cn } from "@/lib/utils"

/**
 * Renders both versions; CSS shows the one matching html[data-lens].
 * Works on the server, so both versions are in the HTML (good for SEO and no-JS visitors).
 */
export function L({
  builder,
  business,
  as: Tag = "span",
  className,
}: {
  builder: React.ReactNode
  business: React.ReactNode
  as?: "span" | "div" | "p" | "ul"
  className?: string
}) {
  return (
    <>
      <Tag className={cn("only-builder", className)}>{builder}</Tag>
      <Tag className={cn("only-business", className)}>{business}</Tag>
    </>
  )
}
