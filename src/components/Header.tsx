import React from 'react';
import { ShoppingCart, Search, Menu, User } from 'lucide-react';

interface HeaderProps {
  cartItemsCount: number;
  onToggleCart: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartItemsCount, onToggleCart }) => {
  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-blue-600">TechStore</h1>
          </div>

          {/* Navigation - Hidden on mobile */}
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">
              Início
            </a>
            <a href="#produtos" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">
              Produtos
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">
              Categorias
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">
              Contato
            </a>
          </nav>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Buscar produtos..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            <button className="text-gray-700 hover:text-blue-600 transition-colors duration-200">
              <User className="h-6 w-6" />
            </button>
            
            <button
              onClick={onToggleCart}
              className="relative text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                  {cartItemsCount}
                </span>
              )}
            </button>

            <button className="md:hidden text-gray-700 hover:text-blue-600 transition-colors duration-200">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;