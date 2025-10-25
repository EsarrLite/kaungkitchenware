'use client';

import { useState } from 'react';
import Link from 'next/link';
import { categories } from '@/data/products';
import { ChevronDown, Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleDropdown = (category: string) => {
    setActiveDropdown(activeDropdown === category ? null : category);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">K</span>
            </div>
            <span className="text-xl font-bold text-gray-800">KitchenCraft</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-gray-700 hover:text-orange-500 transition-colors duration-200"
            >
              Home
            </Link>
            
            <Link 
              href="/products" 
              className="text-gray-700 hover:text-orange-500 transition-colors duration-200"
            >
              All Products
            </Link>
            
            {categories.map((category) => (
              <div key={category.name} className="relative group">
                <button
                  className="flex items-center space-x-1 text-gray-700 hover:text-orange-500 transition-colors duration-200"
                  onMouseEnter={() => setActiveDropdown(category.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <span>{category.name}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                
                {activeDropdown === category.name && (
                  <div 
                    className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
                    onMouseEnter={() => setActiveDropdown(category.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    {category.subcategories.map((subcategory) => (
                      <Link
                        key={subcategory}
                        href={`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}/${subcategory.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 transition-colors duration-200"
                      >
                        {subcategory}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-orange-500 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
              <Link
                href="/"
                className="block px-3 py-2 text-gray-700 hover:text-orange-500 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              
              <Link
                href="/products"
                className="block px-3 py-2 text-gray-700 hover:text-orange-500 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                All Products
              </Link>
              
              {categories.map((category) => (
                <div key={category.name}>
                  <button
                    className="flex items-center justify-between w-full px-3 py-2 text-gray-700 hover:text-orange-500 transition-colors duration-200"
                    onClick={() => toggleDropdown(category.name)}
                  >
                    <span>{category.name}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === category.name ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {activeDropdown === category.name && (
                    <div className="pl-6 space-y-1">
                      {category.subcategories.map((subcategory) => (
                        <Link
                          key={subcategory}
                          href={`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}/${subcategory.toLowerCase().replace(/\s+/g, '-')}`}
                          className="block px-3 py-2 text-sm text-gray-600 hover:text-orange-500 transition-colors duration-200"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {subcategory}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
