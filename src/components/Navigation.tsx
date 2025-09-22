import { useState } from 'react';
import { Menu, X, FileText, Briefcase, Home, Info, Globe } from 'lucide-react';
import { Language } from '../utils/translations';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
  translations: any;
}

export function Navigation({ currentPage, onPageChange, language, onLanguageChange, translations }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: translations.home, icon: Home },
    { id: 'resume-builder', label: translations.resumeBuilder, icon: FileText },
    { id: 'internships', label: translations.internships, icon: Briefcase },
    { id: 'about', label: translations.about, icon: Info },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      {/* Tricolor top accent */}
      <div className="h-1 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={() => onPageChange('home')}
              className="text-gray-900 hover:text-blue-600 transition-colors duration-200"
            >
              <span className="text-2xl font-semibold">InterBuzz</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`px-3 py-2 rounded-md transition-all duration-200 font-medium ${
                    currentPage === item.id
                      ? 'text-blue-600 bg-blue-50 border border-blue-200'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              {/* Language Switcher */}
              <div className="relative group">
                <button className="flex items-center px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-all duration-200 font-medium">
                  <Globe size={16} className="mr-2" />
                  {translations.language}
                </button>
                <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <button
                    onClick={() => onLanguageChange('en')}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors duration-200 ${
                      language === 'en' ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => onLanguageChange('hi')}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors duration-200 ${
                      language === 'hi' ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
                    }`}
                  >
                    हिन्दी
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 hover:text-gray-900 p-2 rounded-md transition-colors duration-200"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-100">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onPageChange(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full text-left flex items-center px-3 py-2 rounded-md transition-all duration-200 font-medium ${
                      currentPage === item.id
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon size={18} className="mr-3" />
                    {item.label}
                  </button>
                );
              })}
              
              {/* Mobile Language Switcher */}
              <div className="border-t border-gray-100 pt-2 mt-2">
                <div className="px-3 py-2 text-gray-600 font-medium flex items-center">
                  <Globe size={18} className="mr-3" />
                  {translations.language}
                </div>
                <button
                  onClick={() => {
                    onLanguageChange('en');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-6 py-2 ml-6 transition-colors duration-200 ${
                    language === 'en' ? 'text-blue-600' : 'text-gray-700'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => {
                    onLanguageChange('hi');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-6 py-2 ml-6 transition-colors duration-200 ${
                    language === 'hi' ? 'text-blue-600' : 'text-gray-700'
                  }`}
                >
                  हिन्दी
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}