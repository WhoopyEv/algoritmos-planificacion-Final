import type React from "react"
import { Nav } from "@/components/layout/nav"

export default function AlgorithmsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <Nav>{children}</Nav>
}
