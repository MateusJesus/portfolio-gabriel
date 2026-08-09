import React, { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { categories } from '../../db/categories.json';

export default function Header() {
  const location = useLocation().pathname;
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Sobre Mim', path: '/about-me' },
    { 
      name: 'Projetos', 
      path: '/projects', 
      categories: ["Todos", "Ecobags", "Artes", "Personalização", "Digital"] 
    },
  ];

  return (
    <header className="flex items-center px-6 bg-(--color-background-secondary) z-50 fixed top-0 left-0 w-full h-16 shadow-sm">
      <div className="text-lg font-semibold text-(--color-text) flex items-center pr-7">
        <Link to="/">Logo</Link>
      </div>

      <nav className="flex items-center h-full space-x-2">
        {navLinks.map((link) => {
          const isActive = location === link.path;
          const hasDropdown = !!link.categories;
          const isDropdownOpen = activeDropdown === link.name;

          return (
            <div 
              className="relative flex items-center h-full" 
              key={link.name}
              onMouseEnter={() => hasDropdown && setActiveDropdown(link.name)}
              onMouseLeave={() => hasDropdown && setActiveDropdown(null)}
            >
              <Link
                className={`py-5 px-3 transition-all duration-300 ease-in-out ${
                  isActive 
                    ? 'text-(--color-accent) border-(--color-accent) border-b-2' 
                    : 'text-(--color-text) border-transparent border-b-2 hover:border-(--color-accent) hover:text-(--color-accent)'
                }`}
                to={link.path}
              >
                {link.name}
              </Link>
              
              {categories && (
                <div 
                  className={`absolute top-full left-0 min-w-[200px] bg-(--color-background-secondary) shadow-lg rounded-b-md py-2 border-t border-(--color-background) transform transition-all duration-300 ease-out ${
                    isDropdownOpen 
                      ? 'opacity-100 translate-y-0 pointer-events-auto' 
                      : 'opacity-0 -translate-y-2 pointer-events-none'
                  }`}
                >
                  <ul className="flex flex-col">
                    {categories.map((category) => (
                      <li key={category.slug}>
                        <Link
                          className="block px-4 py-2 text-sm text-(--color-text) hover:bg-(--color-background) hover:text-(--color-accent) transition-colors duration-200"
                          to={`${link.path}?category=${category.slug}`}
                        >
                          {category.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </header>
  );
}
