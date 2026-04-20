// src/components/auth/LoginForm.jsx
import { useState }      from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth }       from '../../contexts/AuthContext';
import Button            from '../ui/Button';
import toast             from 'react-hot-toast';

export default function LoginForm() {
  const { login } = useAuth();
  const navigate  = useNavigate();

  const [form,    setForm]    = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [errors,  setErrors]  = useState({});

  const validate = () => {
    const e = {};
    if (!form.email)    e.email    = 'Email is required';
    if (!form.password) e.password = 'Password is required';
    return e;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back! 👋');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <Field
        label="Email address" id="login-email" name="email" type="email"
        value={form.email} onChange={handleChange} error={errors.email}
        placeholder="you@example.com" autoComplete="email"
      />
      <Field
        label="Password" id="login-password" name="password" type="password"
        value={form.password} onChange={handleChange} error={errors.password}
        placeholder="••••••••" autoComplete="current-password"
      />
      <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
        Sign In
      </Button>
      <p className="text-center text-slate-400 text-sm">
        Don't have an account?{' '}
        <Link to="/signup" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
          Create one free
        </Link>
      </p>
    </form>
  );
}

function Field({ label, id, error, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
      <input
        id={id}
        className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm
          focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all
          ${error ? 'border-rose-500' : 'border-white/10 hover:border-white/20'}`}
        {...props}
      />
      {error && <p className="text-rose-400 text-xs mt-1">{error}</p>}
    </div>
  );
}
