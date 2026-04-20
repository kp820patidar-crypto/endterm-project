// src/pages/NotFound.jsx
import { useNavigate } from 'react-router-dom';
import Button          from '../components/ui/Button';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center text-center px-6"
         style={{ background: '#0f0f1a' }}>
      <div className="animate-fade-in-up">
        <div className="text-8xl mb-6 animate-float">🔭</div>
        <h1 className="text-white text-5xl font-black mb-3">404</h1>
        <h2 className="text-slate-300 text-xl font-semibold mb-2">Page Not Found</h2>
        <p className="text-slate-500 mb-8 max-w-sm">This page doesn't exist. You might have taken a wrong turn on your career path!</p>
        <Button variant="primary" size="lg" onClick={() => navigate('/')}>← Go Home</Button>
      </div>
    </div>
  );
}
