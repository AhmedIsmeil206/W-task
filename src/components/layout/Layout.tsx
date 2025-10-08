import React from 'react';
import { Header } from './Header';
import { SearchHistory } from '../search/search-history';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="app">
      <Header />
      <div className="main-layout">
        <aside className="sidebar">
            <SearchHistory />
        </aside>
        <div className={`main-content`}>
          {children}
        </div>
      </div>
    </div>
  );
};