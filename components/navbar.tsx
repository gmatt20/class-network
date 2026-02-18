'use client';

import Link from 'next/link';
import { Shield, Users } from 'lucide-react';
import { AuthButton } from './auth-button';

export function Navbar() {
  return (
    <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Users className="h-6 w-6 text-primary" />
            <span className="hidden sm:inline">GCA LinkedIn</span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-4">
            <Link 
              href="/directory" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Directory
            </Link>
            <Link 
              href="/sections" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Sections
            </Link>
            
            {/* Auth Button */}
            <AuthButton />
          </div>
        </div>
      </div>
    </nav>
  );
}
