import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandWordmark from './BrandWordmark';
import BrandLogo from './BrandLogo';

interface HeaderProps {
  currentTab: string;
  setTab: (tab: string) => void;
}

export default function Header({ currentTab, setTab }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'journey', label: 'The Journey' },
    { id: 'impact', label: 'Our Presence' },
    { id: 'leadership', label: 'Volunteer Benefits' },
    { id: 'join', label: 'Join Us' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/85 backdrop-blur-xl border-b border-primary/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-1.5 cursor-pointer select-none" onClick={() => setTab('journey')}>
            <div className="text-primary transition-transform hover:scale-105">
              <BrandLogo size={76} />
            </div>
            <BrandWordmark className="h-9 md:h-10 text-primary" />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`font-headline text-sm font-semibold tracking-wide uppercase transition-all relative py-2 ${
                    isActive 
                      ? 'text-primary' 
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setTab('join')}
              className="bg-primary hover:bg-primary-container text-white px-6 py-2.5 rounded-full font-headline text-sm font-semibold hover:scale-105 transition-all shadow-md shadow-primary/15 cursor-pointer"
            >
              Join Movement
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-on-surface-variant hover:text-primary p-2 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-surface border-b border-primary/5 px-4 pt-2 pb-6 space-y-3 shadow-lg">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`text-left font-headline font-bold text-lg p-3 rounded-2xl transition-all ${
                    isActive 
                      ? 'bg-primary-fixed text-on-primary-fixed' 
                      : 'text-on-surface-variant hover:bg-surface-container-low'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="pt-3 border-t border-primary/5">
            <button
              onClick={() => {
                setTab('join');
                setIsOpen(false);
              }}
              className="w-full bg-primary hover:bg-primary-container text-white p-3.5 rounded-2xl font-headline text-sm font-bold text-center transition-all shadow-md"
            >
              Join Movement
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
