
import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCustomer } from '../context/CustomerContext.jsx';

export default function LoginForm() {
  const navigate = useNavigate();
  const { actions } = useCustomer();

  // Form state
  const [authMode, setAuthMode] = useState('password'); // 'password' | 'otp'
  const [role, setRole] = useState('user');             // 'user' | 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Optional OTP input if you later switch from auto-verify to manual input
  const [otp, setOtp] = useState('');

  // UI state
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);

  /** ---------- Validators ---------- */

  const isValidEmail = (val) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const validate = () => {
    const e = {};

    // Role validation
    if (!role || !['user', 'admin'].includes(role)) {
      e.role = 'Please select a valid role.';
    }

    // Email validation
    if (!email.trim()) {
      e.email = 'Email is required.';
    } else if (!isValidEmail(email)) {
      e.email = 'Please enter a valid email address.';
    }

    // Mode-specific validation
    if (authMode === 'password') {
      if (!password) {
        e.password = 'Password is required.';
      } else if (password.length < 8) {
        e.password = 'Password must be at least 8 characters.';
      }
      // You can add more checks: at least one number/special char, etc.
      // else if (!/[0-9]/.test(password)) e.password = 'Include at least one number.';
      // else if (!/[A-Z]/.test(password)) e.password = 'Include at least one uppercase letter.';
    } else if (authMode === 'otp') {
      // If you switch to manual OTP entry, enforce format/length:
      // if (!otp) e.otp = 'OTP is required.';
      // else if (!/^\d{6}$/.test(otp)) e.otp = 'OTP must be a 6-digit number.';
      // For now, since you auto-request and auto-verify, just ensure email is valid.
    } else {
      e.authMode = 'Please choose a valid authentication mode.';
    }

    return e;
  };

  const formErrors = useMemo(validate, [email, password, otp, role, authMode]);
  const formValid = useMemo(() => Object.keys(formErrors).length === 0, [formErrors]);

  /** ---------- Handlers ---------- */

  const markTouched = (field) => setTouched((t) => ({ ...t, [field]: true }));

  const doLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    // Show all errors if user tries to submit without touching
    setTouched({
      role: true,
      email: true,
      password: true,
      otp: true,
      authMode: true,
    });

    if (!formValid) {
      setErrors(formErrors);
      return;
    }

    setSubmitting(true);
    try {
      if (authMode === 'password') {
        const res = await actions.login({ email: email.trim(), password, role });
        if (res?.ok) {
          setMessage('Logged in');
          navigate(res.role === 'admin' ? '/admin' : '/dashboard');
        } else {
          setMessage(res?.error || 'Login failed');
        }
      } else {
        // OTP flow (auto request + auto verify from your original code)
        const req = await actions.requestOtp({ email: email.trim() });
        if (req?.ok) {
          const v = await actions.verifyOtp({ email: email.trim(), otp: req.otp, role });
          if (v?.ok) {
            setMessage('OTP login successful');
            navigate(v.role === 'admin' ? '/admin' : '/dashboard');
          } else {
            setMessage(v?.error || 'OTP verification failed');
          }
        } else {
          setMessage(req?.error || 'OTP request failed');
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  /** ---------- UI ---------- */

  const errorText = (field) =>
    touched[field] && formErrors[field] ? (
      <p className="mt-1 text-xs text-red-600">{formErrors[field]}</p>
    ) : null;

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6 space-y-6 border border-gray-200">
      {/* Role & Auth Mode */}
      <div className="flex flex-col gap-4">
        {/* Role */}
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-sm text-gray-700">Login as:</span>
          {['user', 'admin'].map((r) => (
            <label key={r} className="inline-flex items-center gap-1 text-sm">
              <input
                type="radio"
                name="role"
                checked={role === r}
                onChange={() => {
                  setRole(r);
                  markTouched('role');
                }}
                className="text-emerald-600 focus:ring-emerald-500"
                aria-invalid={!!(touched.role && formErrors.role)}
                aria-describedby={touched.role && formErrors.role ? 'role-error' : undefined}
              />{' '}
              {r.toUpperCase()}
            </label>
          ))}
        </div>
        {touched.role && formErrors.role && (
          <p id="role-error" className="text-xs text-red-600">
            {formErrors.role}
          </p>
        )}

        {/* Auth Mode */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-700">Auth Mode:</span>
          <div className="flex gap-2 bg-emerald-50 rounded px-2 py-1">
            <button
              type="button"
              className={`px-3 py-1 rounded text-sm ${
                authMode === 'password' ? 'bg-emerald-600 text-white' : 'text-emerald-700'
              }`}
              onClick={() => {
                setAuthMode('password');
                markTouched('authMode');
              }}
              aria-pressed={authMode === 'password'}
            >
              Password
            </button>
            <button
              type="button"
              className={`px-3 py-1 rounded text-sm ${
                authMode === 'otp' ? 'bg-emerald-600 text-white' : 'text-emerald-700'
              }`}
              onClick={() => {
                setAuthMode('otp');
                markTouched('authMode');
              }}
              aria-pressed={authMode === 'otp'}
            >
              OTP
            </button>
          </div>
        </div>
        {touched.authMode && formErrors.authMode && (
          <p className="text-xs text-red-600">{formErrors.authMode}</p>
        )}
      </div>

      {/* Form */}
      <form onSubmit={doLogin} className="space-y-4" aria-label="Login" noValidate>
        {/* Email */}
        <div>
          <label htmlFor="lemail" className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="lemail"
            type="email"
            className={`mt-1 w-full border rounded-lg px-3 py-2 focus:ring-emerald-500 focus:border-emerald-500 ${
              touched.email && formErrors.email ? 'border-red-500' : 'border-gray-300'
            }`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => markTouched('email')}
            placeholder="you@example.com"
            aria-invalid={!!(touched.email && formErrors.email)}
            aria-describedby={touched.email && formErrors.email ? 'email-error' : undefined}
            autoComplete="email"
          />
          {errorText('email')}
        </div>

        {/* Password (only in password mode) */}
        {authMode === 'password' && (
          <div>
            <label htmlFor="lpass" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="lpass"
              type="password"
              className={`mt-1 w-full border rounded-lg px-3 py-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                touched.password && formErrors.password ? 'border-red-500' : 'border-gray-300'
              }`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => markTouched('password')}
              placeholder="••••••••"
              aria-invalid={!!(touched.password && formErrors.password)}
              aria-describedby={touched.password && formErrors.password ? 'password-error' : undefined}
              autoComplete="current-password"
            />
            {errorText('password')}
          </div>
        )}

        {/* Optional: OTP field (if you plan manual entry later) */}
        {authMode === 'otp' && false && (
          <div>
            <label htmlFor="lotp" className="block text-sm font-medium text-gray-700">
              OTP
            </label>
            <input
              id="lotp"
              type="text"
              inputMode="numeric"
              pattern="\d{6}"
              className={`mt-1 w-full border rounded-lg px-3 py-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                touched.otp && formErrors.otp ? 'border-red-500' : 'border-gray-300'
              }`}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              onBlur={() => markTouched('otp')}
              placeholder="6-digit OTP"
              aria-invalid={!!(touched.otp && formErrors.otp)}
              aria-describedby={touched.otp && formErrors.otp ? 'otp-error' : undefined}
              autoComplete="one-time-code"
            />
            {errorText('otp')}
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-end gap-4">
          <button
            className={`px-4 py-2 rounded-lg text-white focus:ring-2 focus:ring-emerald-500 ${
              formValid && !submitting
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-emerald-300 cursor-not-allowed'
            }`}
            type="submit"
            disabled={!formValid || submitting}
          >
            {submitting ? 'Please wait…' : 'Login'}
          </button>

          <button
            type="button"
            className="text-sm text-emerald-700 hover:underline"
            onClick={() => navigate('/forgot-password')}
          >
            Forgot Password?
          </button>
        </div>
      </form>

      {/* Message */}
      <div aria-live="polite" className="text-sm text-indigo-700">{message}</div>
    </div>
  );
}
