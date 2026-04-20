// src/components/layout/AppLayout.jsx
import Sidebar   from './Sidebar';
import BottomNav from './BottomNav';
import Header    from './Header';

export default function AppLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen" style={{ background: '#0f0f1a' }}>
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main content — offset by sidebar width on desktop */}
      <div className="lg:ml-64 flex flex-col min-h-screen pb-20 lg:pb-0">
        <Header title={title} subtitle={subtitle} />
        <main className="flex-1 p-4 lg:p-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <BottomNav />
    </div>
  );
}
