import Link from "next/link"
import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface FooterProps {
  className?: string
  readonly children?: ReactNode
}

export default function Footer({ className, children }: FooterProps) {
  const currentYear = new Date().getFullYear()

  const defaultContent = (
    <div className="flex flex-col items-center justify-center gap-2 px-8 py-6 text-sm text-gray-400">
      <div className="flex items-center gap-4">
        <Link href="/" className="transition-colors hover:text-gray-600">
          首页
        </Link>
        <span>·</span>
        <Link href="/blog" className="transition-colors hover:text-gray-600">
          博客
        </Link>
      </div>
      <p>© {currentYear} Eternity. All rights reserved.</p>
    </div>
  )

  return (
    <div className={cn("w-full border-t border-gray-100 bg-white", className)}>
      {children || defaultContent}
    </div>
  )
}
