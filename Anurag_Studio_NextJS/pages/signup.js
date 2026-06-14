import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../lib/supabase-client';

export default function Signup() {
    const router = useRouter();
    const [showPass, setShowPass] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [successMsg, setSuccessMsg] = useState('');
    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });

    function validate() {
        const e = {};
        if (!form.name.trim()) e.name = 'Full name is required.';
        if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'A valid email is required.';
        if (form.password.length < 8) e.password = 'Password must be at least 8 characters.';
        if (form.password !== form.confirm) e.confirm = 'Passwords do not match.';
        return e;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setSuccessMsg('');
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setLoading(true);
        try {
            const { data, error } = await supabase.auth.signUp({
                email: form.email,
                password: form.password,
                options: { data: { full_name: form.name } }
            });
            if (error) {
                // "User already registered" means account exists — prompt them to log in
                if (error.message.toLowerCase().includes('already registered') || error.message.toLowerCase().includes('already exists')) {
                    setErrors({ global: 'An account with this email already exists. Please log in instead.' });
                } else {
                    setErrors({ global: error.message });
                }
            } else if (!data.session) {
                // Email confirmation is required — show as a success/info message, not an error
                setSuccessMsg('✓  Account created! Check your inbox and click the confirmation link, then log in.');
            } else {
                router.push('/studio');
            }
        } catch (err) {
            setErrors({ global: 'Something went wrong. Please try again.' });
        } finally {
            setLoading(false);
        }
    }

    function handleChange(field) {
        return (e) => {
            setForm(f => ({ ...f, [field]: e.target.value }));
            if (errors[field]) setErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
        };
    }

    return (
        <>
            <Head>
                <title>Create Account — Anurag&apos;s Design Studio</title>
                <meta name="description" content="Create your free account and start generating AI-powered fashion collections." />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>✨</text></svg>" />
            </Head>

            {/* ── MINIMAL HEADER ── */}
            <header className="auth-header">
                <div className="auth-header-inner">
                    <Link href="/" className="auth-logo">
                        <span className="header-logo-mark"></span>
                        ANURAG&apos;S STUDIO
                    </Link>
                    <Link href="/login" className="auth-switch-link">
                        Already have an account? <span>Log in →</span>
                    </Link>
                </div>
            </header>

            {/* ── MAIN ── */}
            <main className="auth-main">
                <div className="auth-card">

                    {/* Card Header */}
                    <div className="auth-card-header">
                        <p className="auth-eyebrow">New Account</p>
                        <h1 className="auth-title"><em>Join the Studio</em></h1>
                    </div>

                    {/* Form */}
                    <form className="auth-form" onSubmit={handleSubmit} noValidate>

                        {/* Success message (e.g. email confirmation sent) */}
                        {successMsg && (
                            <div className="auth-global-success">
                                <span className="auth-global-error-dot">●</span>
                                {successMsg}
                            </div>
                        )}

                        {/* Error message */}
                        {errors.global && (
                            <div className="auth-global-error">
                                <span className="auth-global-error-dot">●</span>
                                {errors.global}
                            </div>
                        )}

                        {/* Full Name */}
                        <div className="auth-field">
                            <label className="auth-label" htmlFor="signup-name">Full Name</label>
                            <input
                                id="signup-name"
                                type="text"
                                className={`auth-input${errors.name ? ' auth-input-error' : ''}`}
                                placeholder="Your full name"
                                autoComplete="name"
                                value={form.name}
                                onChange={handleChange('name')}
                            />
                            {errors.name && <p className="auth-error-msg">{errors.name}</p>}
                        </div>

                        {/* Email */}
                        <div className="auth-field">
                            <label className="auth-label" htmlFor="signup-email">Email Address</label>
                            <input
                                id="signup-email"
                                type="email"
                                className={`auth-input${errors.email ? ' auth-input-error' : ''}`}
                                placeholder="you@example.com"
                                autoComplete="email"
                                value={form.email}
                                onChange={handleChange('email')}
                            />
                            {errors.email && <p className="auth-error-msg">{errors.email}</p>}
                        </div>

                        {/* Password */}
                        <div className="auth-field">
                            <label className="auth-label" htmlFor="signup-password">Password</label>
                            <div className="auth-input-wrap">
                                <input
                                    id="signup-password"
                                    type={showPass ? 'text' : 'password'}
                                    className={`auth-input auth-input-padded${errors.password ? ' auth-input-error' : ''}`}
                                    placeholder="Min. 8 characters"
                                    autoComplete="new-password"
                                    value={form.password}
                                    onChange={handleChange('password')}
                                />
                                <button type="button" className="auth-eye-btn" onClick={() => setShowPass(s => !s)} aria-label="Toggle password visibility">
                                    {showPass ? '○' : '●'}
                                </button>
                            </div>
                            {errors.password && <p className="auth-error-msg">{errors.password}</p>}
                        </div>

                        {/* Confirm Password */}
                        <div className="auth-field">
                            <label className="auth-label" htmlFor="signup-confirm">Confirm Password</label>
                            <div className="auth-input-wrap">
                                <input
                                    id="signup-confirm"
                                    type={showConfirm ? 'text' : 'password'}
                                    className={`auth-input auth-input-padded${errors.confirm ? ' auth-input-error' : ''}`}
                                    placeholder="Repeat your password"
                                    autoComplete="new-password"
                                    value={form.confirm}
                                    onChange={handleChange('confirm')}
                                />
                                <button type="button" className="auth-eye-btn" onClick={() => setShowConfirm(s => !s)} aria-label="Toggle confirm password visibility">
                                    {showConfirm ? '○' : '●'}
                                </button>
                            </div>
                            {errors.confirm && <p className="auth-error-msg">{errors.confirm}</p>}
                        </div>

                        {/* Submit */}
                        <button
                            id="signup-submit"
                            type="submit"
                            className="auth-btn-primary"
                            disabled={loading}
                        >
                            {loading ? <span className="auth-loading-dots">Creating account</span> : '✦ \u00A0Create Account'}
                        </button>

                        <p className="auth-terms">
                            By signing up you agree to our{' '}
                            <a href="#" className="auth-link">Terms of Service</a>{' '}
                            and{' '}
                            <a href="#" className="auth-link">Privacy Policy</a>.
                        </p>
                    </form>

                    {/* Divider */}
                    <div className="auth-divider"><span>or</span></div>

                    {/* Footer link */}
                    <p className="auth-footer-link">
                        Already have an account?{' '}
                        <Link href="/login" className="auth-link">Log in →</Link>
                    </p>
                </div>
            </main>

            <style suppressHydrationWarning>{`
                /* ── AUTH HEADER ── */
                .auth-header {
                    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
                    background: rgba(4,4,10,0.85);
                    backdrop-filter: blur(20px);
                    -webkit-backdrop-filter: blur(20px);
                    border-bottom: 1px solid var(--border-dim);
                }
                .auth-header-inner {
                    max-width: 1320px; margin: 0 auto;
                    padding: 0 32px; height: 64px;
                    display: flex; align-items: center; justify-content: space-between;
                }
                .auth-logo {
                    display: flex; align-items: center; gap: 10px;
                    font-family: 'Inter', sans-serif;
                    font-size: 13px; font-weight: 900;
                    letter-spacing: 0.12em; text-transform: uppercase;
                    color: var(--text-white); text-decoration: none;
                    transition: opacity 0.2s;
                }
                .auth-logo:hover { opacity: 0.75; }
                .auth-switch-link {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 10px; letter-spacing: 0.1em;
                    color: var(--text-muted); text-decoration: none;
                    transition: color 0.2s;
                }
                .auth-switch-link span { color: var(--accent-rose); }
                .auth-switch-link:hover { color: var(--text-soft); }

                /* ── AUTH MAIN ── */
                .auth-main {
                    min-height: 100vh;
                    display: flex; align-items: center; justify-content: center;
                    padding: 100px 20px 60px;
                    position: relative; z-index: 1;
                }

                /* ── AUTH CARD ── */
                .auth-card {
                    background: var(--bg-dark);
                    border: 1px solid var(--border-med);
                    border-radius: var(--radius-lg);
                    width: 100%; max-width: 460px;
                    box-shadow: 0 40px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.04);
                    animation: slideModal 0.35s cubic-bezier(0.4,0,0.2,1);
                    overflow: hidden;
                }

                /* ── CARD HEADER ── */
                .auth-card-header {
                    padding: 32px 36px 24px;
                    border-bottom: 1px solid var(--border-dim);
                    background: linear-gradient(180deg, rgba(232,121,160,0.05) 0%, transparent 100%);
                }
                .auth-eyebrow {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 9px; letter-spacing: 0.25em; text-transform: uppercase;
                    color: var(--accent-rose); margin-bottom: 10px;
                }
                .auth-title {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 34px; font-weight: 300;
                    color: var(--text-white); line-height: 1.1; margin: 0;
                }
                .auth-title em {
                    font-style: italic;
                    background: var(--grad-accent);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                /* ── FORM ── */
                .auth-form {
                    padding: 28px 36px 0;
                    display: flex; flex-direction: column; gap: 20px;
                }
                .auth-field { display: flex; flex-direction: column; gap: 7px; }
                .auth-label {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase;
                    color: var(--text-muted);
                }

                /* Input */
                .auth-input {
                    width: 100%;
                    background: rgba(255,255,255,0.04);
                    border: 1px solid var(--border-med);
                    border-radius: var(--radius-md);
                    padding: 14px 18px;
                    font-family: 'Inter', sans-serif;
                    font-size: 14px; color: var(--text-white);
                    outline: none; transition: var(--transition);
                    backdrop-filter: blur(8px);
                }
                .auth-input::placeholder { color: var(--text-dim); }
                .auth-input:focus {
                    border-color: rgba(232,121,160,0.5);
                    background: rgba(255,255,255,0.06);
                    box-shadow: 0 0 0 3px rgba(232,121,160,0.08), 0 4px 16px rgba(0,0,0,0.3);
                }
                .auth-input-error {
                    border-color: rgba(232,121,160,0.6) !important;
                    box-shadow: 0 0 0 3px rgba(232,121,160,0.1) !important;
                }
                .auth-input-padded { padding-right: 48px; }

                /* Password eye toggle */
                .auth-input-wrap { position: relative; }
                .auth-eye-btn {
                    position: absolute; right: 14px; top: 50%;
                    transform: translateY(-50%);
                    background: none; border: none;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 11px; color: var(--text-muted);
                    cursor: pointer; padding: 4px;
                    transition: color 0.2s; line-height: 1;
                }
                .auth-eye-btn:hover { color: var(--text-soft); }

                /* Error messages */
                .auth-error-msg {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 9px; letter-spacing: 0.1em;
                    color: var(--accent-rose);
                    animation: fadeUp 0.2s ease;
                }

                /* Global error banner */
                .auth-global-error {
                    background: rgba(232,121,160,0.08);
                    border: 1px solid rgba(232,121,160,0.25);
                    border-radius: var(--radius-md);
                    padding: 12px 16px;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 10px; letter-spacing: 0.08em;
                    color: var(--accent-rose);
                    display: flex; align-items: center; gap: 10px;
                    animation: fadeUp 0.25s ease;
                }
                /* Global success banner */
                .auth-global-success {
                    background: rgba(52,211,153,0.08);
                    border: 1px solid rgba(52,211,153,0.3);
                    border-radius: var(--radius-md);
                    padding: 12px 16px;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 10px; letter-spacing: 0.08em;
                    color: #34d399;
                    display: flex; align-items: center; gap: 10px;
                    animation: fadeUp 0.25s ease;
                    line-height: 1.6;
                }
                .auth-global-error-dot {
                    font-size: 6px; flex-shrink: 0;
                    animation: pulseDot 1.5s ease-in-out infinite;
                }


                /* Submit button */
                .auth-btn-primary {
                    width: 100%; padding: 16px 20px;
                    background: var(--grad-accent); border: none;
                    border-radius: var(--radius-md);
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 11px; font-weight: 700;
                    letter-spacing: 0.15em; text-transform: uppercase;
                    color: #fff; cursor: pointer;
                    position: relative; overflow: hidden;
                    transition: var(--transition);
                    margin-top: 4px;
                }
                .auth-btn-primary::after {
                    content: ''; position: absolute;
                    top: 0; left: -100%; width: 60%; height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
                    animation: shimmer 3s ease-in-out infinite;
                }
                .auth-btn-primary:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 12px 32px rgba(232,121,160,0.4);
                }
                .auth-btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }

                /* Loading dots */
                .auth-loading-dots::after {
                    content: '';
                    animation: dots 1.2s steps(4,end) infinite;
                }
                @keyframes dots {
                    0%   { content: ''; }
                    25%  { content: '.'; }
                    50%  { content: '..'; }
                    75%  { content: '...'; }
                    100% { content: ''; }
                }

                /* Terms */
                .auth-terms {
                    font-size: 11px; color: var(--text-muted);
                    text-align: center; line-height: 1.6;
                    padding-bottom: 4px;
                }

                /* Divider */
                .auth-divider {
                    display: flex; align-items: center; gap: 12px;
                    margin: 24px 36px 0;
                    color: var(--text-dim);
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 9px; letter-spacing: 0.2em;
                }
                .auth-divider::before,
                .auth-divider::after {
                    content: ''; flex: 1;
                    height: 1px; background: var(--border-dim);
                }

                /* Footer link */
                .auth-footer-link {
                    text-align: center;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 10px; letter-spacing: 0.1em;
                    color: var(--text-muted);
                    padding: 20px 36px 32px;
                }

                /* Shared link style */
                .auth-link {
                    color: var(--accent-rose); text-decoration: none;
                    transition: opacity 0.2s;
                }
                .auth-link:hover { opacity: 0.75; }
            `}</style>
        </>
    );
}
