import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';

const navItems = [
  { path: '/practice', label: 'Practice logic' },
  { path: '/algo-practice', label: 'Algo Practice' },
  { path: '/neetcode-algo-practice', label: 'NeetCode Algo Practice' },
  { path: '/problems', label: 'All Problems' },
  { path: '/daily', label: 'Daily Questions' },
  { path: '/dsa', label: 'DSA Reference' },
  { path: '/blind75', label: 'NeetCode Blind 75' },
  { path: '/neetcode150', label: 'NeetCode 150' },
  { path: '/neetcode', label: 'NeetCode 250' },
  { path: '/hackerrank-react', label: 'React questions' },
  { path: '/system-design', label: 'System Design' },
  { path: '/sdi-book', label: 'SDI Book Notes' },
];

export default function Sidebar() {
  const location = useLocation();
  const inCourse = new URLSearchParams(location.search).has('algo') &&
    (location.pathname.startsWith('/problem/') || location.pathname.startsWith('/practice/'));
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {/* Hamburger button - static, scrolls with page */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="absolute top-3 left-3 z-50 p-2 bg-gray-900 border border-gray-700 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-colors light:bg-white light:border-gray-200 light:text-gray-700 light:hover:text-gray-900 light:hover:bg-gray-100"
          aria-label="Open menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      )}

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 light:bg-black/30"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar drawer */}
      <aside
        className={`fixed top-0 left-0 z-50 w-72 bg-gray-900 border-r border-gray-800 h-screen flex flex-col overflow-hidden transition-transform duration-200 light:bg-white light:border-gray-200 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header with close button */}
        <div className="flex shrink-0 items-center justify-between p-4 border-b border-gray-800 light:border-gray-200">
          <Link to="/neetcode" onClick={() => setOpen(false)}>
            <h1 className="text-lg font-bold text-white light:text-gray-900">DSA</h1>
            <p className="text-xs text-gray-500 mt-1 light:text-gray-500">Master algorithms with spaced repetition</p>
          </Link>
          <div className="flex items-center gap-1">
            <button
              onClick={toggleTheme}
              className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-md transition-colors light:text-gray-500 light:hover:text-gray-900 light:hover:bg-gray-100"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-md transition-colors light:text-gray-500 light:hover:text-gray-900 light:hover:bg-gray-100"
              aria-label="Close menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav aria-label="Main navigation" className="min-h-0 flex-1 overflow-y-auto p-2 space-y-0.5">
          {navItems.map(item => {
            const isActive = location.pathname === item.path || (
              item.path === '/daily' && location.pathname.startsWith('/problem/') && new URLSearchParams(location.search).has('daily')
            ) || (
              item.path === '/algo-practice' && location.pathname.startsWith('/algo-practice/')
            ) || (
              item.path === '/neetcode-algo-practice' && (location.pathname.startsWith('/neetcode-algo-practice/') || location.pathname.startsWith('/dp-practice') || inCourse)
            ) || (
              item.path === '/practice' && !inCourse && location.pathname.startsWith('/practice/')
            ) || (
              item.path === '/hackerrank-react' && location.pathname.startsWith('/hackerrank-react/')
            ) || (
              item.path === '/system-design' && location.pathname.startsWith('/system-design/')
            );

            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className={`w-full block px-3 py-2 rounded-md text-sm flex items-center justify-between transition-colors ${
                  isActive
                    ? 'bg-blue-600/20 text-blue-400 light:bg-blue-100 light:text-blue-700'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white light:text-gray-700 light:hover:bg-gray-100 light:hover:text-gray-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

      </aside>
    </>
  );
}
