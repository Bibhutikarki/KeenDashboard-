import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import { Bars3Icon } from './components/Icons';

export type Theme = 'light' | 'dark' | 'system';
export type ActiveView = 'dashboard';

const App: React.FC = () => {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(window.innerWidth < 984);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
      return savedTheme as Theme;
    }
    return 'system';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    const isDark =
      theme === 'dark' ||
      (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    root.classList.remove(isDark ? 'light' : 'dark');
    root.classList.add(isDark ? 'dark' : 'light');
    
    localStorage.setItem('theme', theme);

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = () => {
      if (theme === 'system') {
        const isSystemDark = mediaQuery.matches;
        root.classList.remove(isSystemDark ? 'light' : 'dark');
        root.classList.add(isSystemDark ? 'dark' : 'light');
      }
    };
    
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);


  const mainContentClass = isSidebarCollapsed 
    ? "lg:ml-[60px] lg:w-[calc(100%-60px)]" 
    : "lg:ml-[280px] lg:w-[calc(100%-280px)]";

  return (
    <div className="bg-keen-light-gray dark:bg-keen-dark-blue min-h-screen font-sans text-keen-text-primary">
      <Sidebar 
        isCollapsed={isSidebarCollapsed} 
        setCollapsed={setSidebarCollapsed} 
        isMobileMenuOpen={isMobileMenuOpen} 
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        activeView={activeView}
        setActiveView={setActiveView} 
      />
      
      <div className={`fixed top-0 left-0 lg:left-auto right-0 z-40 flex items-center justify-between h-[70px] bg-white dark:bg-keen-dark-blue shadow-md lg:hidden px-4`}>
          <div className="flex items-center">
            <svg width="24" height="24" viewBox="0 0 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.9246 3.64938L5.35338 7.94938C4.54538 8.39538 4.00038 9.29938 4.00038 10.2874V18.2874C4.00038 19.2754 4.54538 20.1794 5.35338 20.6254L12.9246 24.9254C13.6826 25.3404 14.5916 25.3404 15.3496 24.9254L22.9206 20.6254C23.7286 20.1794 24.2736 19.2754 24.2736 18.2874V10.2874C24.2736 9.29938 23.7286 8.39538 22.9206 7.94938L15.3496 3.64938C14.5916 3.23438 13.6826 3.23438 12.9246 3.64938Z" fill="#3E97FF"/>
              <path opacity="0.75" d="M15.3496 3.64938L22.9206 7.94938C23.7286 8.39538 24.2736 9.29938 24.2736 10.2874V18.2874C24.2736 19.2754 23.7286 20.1794 22.9206 20.6254L15.3496 24.9254C14.5916 25.3404 13.6826 25.3404 12.9246 24.9254L15.3496 23.5704V4.99938L15.3496 3.64938Z" fill="#202B46"/>
            </svg>
             <span className="text-xl font-bold text-keen-text-primary dark:text-white ml-2">Keen</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-2">
            <Bars3Icon className="h-6 w-6 text-keen-text-secondary" />
          </button>
      </div>

      <div className={`relative transition-all duration-300 ease-in-out w-full ${mainContentClass}`}>
        <Header isSidebarCollapsed={isSidebarCollapsed} theme={theme} setTheme={setTheme} />
        <main className="pt-[70px] lg:pt-0">
          {activeView === 'dashboard' && <Dashboard />}
        </main>
      </div>

      <div className="fixed top-1/2 -translate-y-1/2 right-0 flex flex-col gap-2 z-50">
          <div className="bg-white dark:bg-keen-dark-blue shadow-lg rounded-l-md p-2 cursor-pointer">
              <p className="[writing-mode:vertical-rl] transform rotate-180 text-sm font-semibold text-keen-text-tertiary dark:text-gray-300">Demos</p>
          </div>
          <div className="bg-white dark:bg-keen-dark-blue shadow-lg rounded-l-md p-2 cursor-pointer">
              <p className="[writing-mode:vertical-rl] transform rotate-180 text-sm font-semibold text-keen-text-tertiary dark:text-gray-300">Help</p>
          </div>
      </div>
    </div>
  );
};

export default App;