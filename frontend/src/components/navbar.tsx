'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Play, Eye } from 'lucide-react';

const navigation = [
  { name: 'Возможности', href: '#features' },
  { name: 'Как работает', href: '#how-it-works' },
  { name: 'Контакты', href: '#contact' },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <nav className="container mx-auto px-6 h-16">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-3 group"
          >
            <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl group-hover:shadow-lg transition-all duration-200">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900 tracking-tight">
              Sapiens
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200 relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600 group-hover:w-full transition-all duration-200"></span>
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-3">
            <Link
              href="#demo"
              className="hidden sm:flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
            >
              <Eye className="h-4 w-4" />
              <span>Посмотреть демо</span>
            </Link>
            <Link
              href="#start"
              className="flex items-center space-x-2 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <Play className="h-4 w-4" />
              <span>Начать анализ</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}