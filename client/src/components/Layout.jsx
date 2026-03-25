// ===========================
// Layout Component
// Wraps pages with Sidebar + main content area
// ===========================

import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main
        className="flex-1 lg:ml-[260px] p-6 lg:p-8 pt-16 lg:pt-8 transition-all duration-300"
        style={{ minHeight: '100vh' }}
      >
        <div className="max-w-7xl mx-auto animate-fadeIn">
          {children}
        </div>
      </main>
    </div>
  );
}
