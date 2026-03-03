import Link from "next/link"
import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface HeaderProps {
  className?: string
  readonly children?: ReactNode
}

export default function Header({ className, children }: HeaderProps) {
  const defaultContent = (
    <div className="flex h-16 items-center justify-between px-8 md:px-16 lg:px-52">
      {/* Logo */}
      <Link
        href="/"
        className="text-xl font-bold text-gray-900 transition-colors hover:text-blue-600"
      >
        Eternity
      </Link>

      {/* 导航链接 */}
      <nav className="flex items-center gap-6">
        <Link
          href="/blog"
          className="text-sm text-gray-600 transition-colors hover:text-blue-600"
        >
          博客
        </Link>
      </nav>
    </div>
  )

  return (
    <div
      className={cn(
        "fixed top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md",
        className,
      )}
    >
      {children || defaultContent}
    </div>
  )
}
