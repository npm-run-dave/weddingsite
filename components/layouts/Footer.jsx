import React from 'react'
import { Heart, Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="py-12 container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-serif text-2xl mb-4">Rie & Rufa</h2>

          <p className="flex items-center justify-center mb-6">
            <span>Sep 20, 2025</span>
            <Heart className="h-4 w-4 mx-2 text-rose-400" />
            <span>Cebu City</span>
          </p>

          <div className="flex justify-center space-x-4 mb-8">
            <a href="#" className="hover:text-rose-400 transition-colors">
              <Instagram className="h-6 w-6" />
            </a>
            <a href="#" className="hover:text-rose-400 transition-colors">
              <Facebook className="h-6 w-6" />
            </a>
          </div>

          <div className="w-16 h-0.5 bg-rose-400 mx-auto mb-8"></div>

          <nav>
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
              <li>
                <a href="#home" className="hover:text-rose-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-rose-400 transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-rose-400 transition-colors">
                  Events
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-rose-400 transition-colors">
                  Gallery
                </a>
              </li>
            </ul>
          </nav>

          <p className="mt-8 text-gray-400 text-sm">
            © {new Date().getFullYear()} Rie & Rufa. Made with love for our special day.
          </p>
        </div>
      </div>
    </footer>
  )
}
