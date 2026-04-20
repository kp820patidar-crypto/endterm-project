// src/components/auth/SignupForm.jsx
import { useState }          from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth }           from '../../contexts/AuthContext';
import Button                from '../ui/Button';
import toast                 from 'react-hot-toast';

export default function SignupForm() {
  const { signup } = useAuth();
  const navigate   = useNavigate();

  const [form,    setForm]    = useState({ displayName: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [errors,  setErrors]  = useState({});

  const validate = () => {
    const e = {};
    if (!form.displayName.trim())          e.displayName = 'Name is required';
    if (!form.email)                        e.email       = 'Email is required';
    if (form.password.length < 6)          e.password    = 'Password must be at least 6 characters';
    if (form.password !== form.confirm)    e.confirm     = 'Passwords do not match';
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
      await signup(form.email, form.password, form.displayName.trim());
      toast.success('Account created! Let\'s get started 🚀');
      navigate('/roles');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <Field label="Full name" id="signup-name" name="displayName" type="text"
             value={form.displayName} onChange={handleChange} error={errors.displayName}
             placeholder="Sanskar Sharma" autoComplete="name" />
      <Field label="Email address" id="signup-email" name="email" type="email"
             value={form.email} onChange={handleChange} error={errors.email}
             placeholder="you@example.com" autoComplete="email" />
      <Field label="Password" id="signup-password" name="password" type="password"
             value={form.password} onChange={handleChange} error={errors.password}
             placeholder="At least 6 characters" autoComplete="new-password" />
      <Field label="Confirm password" id="signup-confirm" name="confirm" type="password"
             value={form.confirm} onChange={handleChange} error={errors.confirm}
             placeholder="••••••••" autoComplete="new-password" />
      <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full mt-2">
        Create Account
      </Button>
      <p className="text-center text-slate-400 text-sm">
        Already have an account?{' '}
        <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
          Sign in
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
