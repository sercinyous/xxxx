'use client';

import { useState } from 'react';
import { Search, Settings, RefreshCw, Menu, X, Key } from 'lucide-react';

interface HeaderProps {
  username: string;
  onUsernameChange: (username: string) => void;
  onRefresh: () => void;
  isLoading: boolean;
  onOpenSettings: () => void;
  hasToken: boolean;
}

export default function Header({
  username,
  onUsernameChange,
  onRefresh,
  isLoading,
  onOpenSettings,
  hasToken,
}: HeaderProps) {
  const [searchValue, setSearchValue] = useState(username);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleSearch = () => {
    if (searchValue.trim()) {
      onUsernameChange(searchValue.trim().replace('@', ''));
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-card border-b border-x-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-x-blue to-x-purple flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold gradient-text">X Analytics</h1>
              <p className="text-xs text-x-secondary">Profesyonel Analiz Paneli</p>
            </div>
          </div>

          {/* Search bar - Desktop */}
          <div className="hidden md:flex items-center gap-3 flex-1 max-w-md mx-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-x-secondary" />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Kullanıcı adı ara..."
                className="w-full pl-10 pr-4 py-2.5 bg-x-gray border border-x-border rounded-xl text-sm text-x-text placeholder:text-x-secondary focus:border-x-blue transition-colors"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-4 py-2.5 bg-x-blue hover:bg-x-blue/80 text-white rounded-xl text-sm font-medium transition-all btn-hover"
            >
              Ara
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className="p-2.5 bg-x-gray hover:bg-x-border rounded-xl transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-5 h-5 text-x-secondary ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <button 
              onClick={onOpenSettings}
              className="hidden sm:flex items-center gap-2 p-2.5 bg-x-gray hover:bg-x-border rounded-xl transition-colors relative"
            >
              <Settings className="w-5 h-5 text-x-secondary" />
              {hasToken && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-x-green rounded-full border-2 border-x-dark" />
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2.5 bg-x-gray hover:bg-x-border rounded-xl transition-colors"
            >
              {showMobileMenu ? (
                <X className="w-5 h-5 text-x-secondary" />
              ) : (
                <Menu className="w-5 h-5 text-x-secondary" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        {showMobileMenu && (
          <div className="md:hidden py-4 border-t border-x-border/50 animate-slide-up">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-x-secondary" />
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSearch();
                      setShowMobileMenu(false);
                    }
                  }}
                  placeholder="Kullanıcı adı ara..."
                  className="w-full pl-10 pr-4 py-3 bg-x-gray border border-x-border rounded-xl text-sm text-x-text placeholder:text-x-secondary focus:border-x-blue transition-colors"
                />
              </div>
              <button
                onClick={() => {
                  handleSearch();
                  setShowMobileMenu(false);
                }}
                className="px-6 py-3 bg-x-blue hover:bg-x-blue/80 text-white rounded-xl text-sm font-medium transition-all"
              >
                Ara
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
