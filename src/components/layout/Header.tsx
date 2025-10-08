import React, { useState } from 'react';
import { Link} from 'react-router-dom';
import type { NavItem } from '../../types';

const navItems: NavItem[] = [
  { label: 'Jobs', path: '/jobs' },
  { label: 'Search', path: '/jobs/search' },
];

export const Header: React.FC = () => {
  const [nav, setNav] = useState(false);

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          wuzzuf Jobs
        </Link>

        <nav className="header__nav">
          <ul className={`header__nav-list ${nav ? 'header__nav-list--open' : ''}`}>
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`header__nav-link ${isActive ? 'header__nav-link--active' : ''}`}
                    onClick={() => setNav(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};