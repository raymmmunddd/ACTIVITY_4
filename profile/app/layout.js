import Link from 'next/link';
import { Code, User, Book, Phone } from 'lucide-react';
import './globals.css';

export const metadata = {
  title: 'Raymund Leean Caolboy - Portfolio',
  description: 'BSIT Student | Web Developer Portfolio',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-700">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl hover:text-blue-400 transition-colors">
                <Code className="w-6 h-6 text-blue-500" />
                RAYMUND LEEAN CAOLBOY
              </Link>
              <div className="flex gap-6">
                <Link 
                  href="/"
                  className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <User className="w-4 h-4" />
                  Profile
                </Link>
                <Link 
                  href="/about"
                  className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <Book className="w-4 h-4" />
                  About
                </Link>
                <Link 
                  href="/contact"
                  className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main>{children}</main>

      </body>
    </html>
  );
}
