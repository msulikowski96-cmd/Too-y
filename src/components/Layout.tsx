import React from 'react';
import { Wrench } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-gray-900 hover:opacity-80 transition-opacity">
            <div className="bg-indigo-600 text-white p-2 rounded-lg">
              <Wrench size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">Tooły.pl</span>
          </Link>
          <nav className="hidden sm:flex gap-6 text-sm font-medium text-gray-600">
            <Link to="/" className="hover:text-indigo-600 transition-colors">Narzędzia</Link>
            <Link to="/polityka-prywatnosci" className="hover:text-indigo-600 transition-colors">Polityka Prywatności</Link>
            <Link to="/kontakt" className="hover:text-indigo-600 transition-colors">Kontakt</Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-5xl w-full mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto py-12">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-gray-900 opacity-80">
            <Wrench size={20} />
            <span className="font-bold">Tooły.pl</span>
          </div>
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Tooły.pl - Wszystkie prawa zastrzeżone.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <Link to="/regulamin" className="hover:text-gray-900 transition-colors">Regulamin</Link>
            <Link to="/polityka-prywatnosci" className="hover:text-gray-900 transition-colors">Prywatność</Link>
            <Link to="/kontakt" className="hover:text-gray-900 transition-colors">Kontakt</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
