"use client"

import { Home, FolderOpen, MessageSquare, Star, Settings } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Sidebar() {
  const navItems = [
    { icon: Home, label: "Inicio", href: "/" },
    { icon: FolderOpen, label: "Mis Repositorios", href: "/repositories" },
    { icon: MessageSquare, label: "Foros", href: "/forums" },
    { icon: Star, label: "Favoritos", href: "/favorites" },
    { icon: Settings, label: "Configuración", href: "/settings" },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-2xl font-bold text-sidebar-primary">JaveHub</h1>
        <p className="text-xs text-sidebar-foreground/60">Red Académica</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Button>
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/60">© 2025 JaveHub - Javeriana</p>
      </div>
    </aside>
  )
}
