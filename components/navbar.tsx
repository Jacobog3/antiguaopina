"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="border-b bg-white/95 backdrop-blur sticky top-0 z-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <MessageCircle className="h-6 w-6 text-primary" />
            <span className="text-gray-900">Antigua Opina</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Inicio
            </Link>
            <Link
              href="/encuestas"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Encuestas
            </Link>
            <Link
              href="/acerca-de"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Acerca De
            </Link>
            <Button asChild>
              <Link href="/encuestas">Participar</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t">
            <Link
              href="/"
              className="block py-2 text-gray-700 hover:text-primary transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Inicio
            </Link>
            <Link
              href="/encuestas"
              className="block py-2 text-gray-700 hover:text-primary transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Encuestas
            </Link>
            <Link
              href="/acerca-de"
              className="block py-2 text-gray-700 hover:text-primary transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Acerca De
            </Link>
            <Button asChild className="w-full">
              <Link href="/encuestas" onClick={() => setIsMenuOpen(false)}>
                Participar
              </Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}


