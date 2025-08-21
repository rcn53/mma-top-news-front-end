import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setActiveDropdown(null);
  };

  const handleDropdownToggle = (dropdownName) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  const menuItems = [
    {
      name: 'Logo',
      isLogo: true,
      to: '/'
    },
    {
      name: 'Newsy',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Polska', to: '/polska' },
        { name: 'Świat', to: '/swiat' }
      ]
    },
    {
      name: 'Wywiady',
      to: '/wywiady'
    },
    {
      name: 'Typowania',
      to: '/typowania'
    },
    {
      name: 'Rankingi',
      to: '/rankingi'
    },
    {
      name: 'Redakcja',
      to: '/redakcja'
    }
  ];

  return (
    <nav className="bg-gradient-to-r from-slate-900 via-green-900 to-emerald-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center h-16">
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item, index) => (
              <div key={index} className="relative group">
                {item.isLogo ? (
                  <Link
                    to={item.to}
                    className="flex items-center px-3 py-2"
                  >
                    {/* Logo placeholder - zastąp swoim logo */}
                    <img 
                      src="/logo.png" 
                      alt="Logo" 
                      className="w-16 h-16 object-contain"
                    />
                  </Link>
                ) : item.hasDropdown ? (
                  <div className="relative">
                    <button
                      className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium flex items-center transition-colors duration-200"
                      onMouseEnter={() => setActiveDropdown(item.name)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      {item.name}
                      <span className="ml-1">▼</span>
                    </button>
                    
                    {/* Dropdown Menu */}
                    <div
                      className={`absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg py-1 z-50 transition-all duration-200 ${
                        activeDropdown === item.name ? 'opacity-100 visible' : 'opacity-0 invisible'
                      }`}
                      onMouseEnter={() => setActiveDropdown(item.name)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
                        <Link
                          key={dropdownIndex}
                          to={dropdownItem.to}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-200"
                        >
                          {dropdownItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.to}
                    className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="absolute right-4 top-4 md:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 p-2 rounded-md"
            >
              {isMobileMenuOpen ? (
                <span className="text-2xl">✕</span>
              ) : (
                <span className="text-2xl">☰</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${
        isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
      }`}>
        <div className="px-2 pt-2 pb-3 space-y-1 bg-gray-800">
          {/* Logo w menu mobilnym */}
          <div className="flex justify-center py-4">
            <Link to="/" className="flex items-center">
              <img 
                src="/logo.png" 
                alt="Logo" 
                className="w-12 h-12 object-contain"
            />
            </Link>
          </div>
          
          {menuItems.filter(item => !item.isLogo).map((item, index) => (
            <div key={index}>
              {item.hasDropdown ? (
                <div>
                  <button
                    onClick={() => handleDropdownToggle(item.name)}
                    className="text-gray-300 hover:text-white block px-3 py-2 text-base font-medium w-full text-left flex items-center justify-between"
                  >
                    {item.name}
                    <span 
                      className={`transition-transform duration-200 ${
                        activeDropdown === item.name ? 'rotate-180' : ''
                      }`} 
                    >
                      ▼
                    </span>
                  </button>
                  
                  {/* Mobile Dropdown */}
                  <div className={`pl-4 transition-all duration-200 ${
                    activeDropdown === item.name ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                  }`}>
                    {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
                      <Link
                        key={dropdownIndex}
                        to={dropdownItem.to}
                        className="text-gray-400 hover:text-white block px-3 py-2 text-sm font-medium"
                      >
                        {dropdownItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  to={item.to}
                  className="text-gray-300 hover:text-white block px-3 py-2 text-base font-medium"
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;