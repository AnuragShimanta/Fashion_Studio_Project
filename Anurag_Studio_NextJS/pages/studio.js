import Head from 'next/head';
import Script from 'next/script';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../lib/supabase-client';

export default function Studio() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [authChecked, setAuthChecked] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [tier, setTier] = useState('free'); // 'free' | 'studio'
    const [usage, setUsage] = useState({ used: 0, remaining: 1, limit: 1 });
    const [showLimitModal, setShowLimitModal] = useState(false);

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (!session) {
                router.replace('/login');
            } else {
                setUser(session.user);
                setAuthChecked(true);
                checkUsage(session.user);
            }
        });

        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            if (!session) router.replace('/login');
        });

        return () => listener.subscription.unsubscribe();
    }, [router]);

    async function checkUsage(u) {
        try {
            const res = await fetch('/api/check-usage', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user_id: u.id, user_email: u.email, action: 'check' })
            });
            const data = await res.json();
            setTier(data.tier || 'free');
            if (data.tier !== 'studio') {
                setUsage({ used: data.used || 0, remaining: data.remaining ?? 1, limit: data.limit || 1 });
            }
        } catch (e) { /* fail open */ }
    }

    async function incrementUsage(u) {
        try {
            const res = await fetch('/api/check-usage', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user_id: u.id, user_email: u.email, action: 'increment' })
            });
            const data = await res.json();
            if (data.tier !== 'studio') {
                setUsage({ used: data.used || 0, remaining: data.remaining ?? 0, limit: data.limit || 1 });
            }
        } catch (e) { /* fail open */ }
    }

    // Expose generation gate to app.js via window
    useEffect(() => {
        if (!authChecked || !user) return;
        window.__auraUser = { id: user.id, email: user.email, tier };
        window.__auraCheckGenerate = async () => {
            if (tier === 'studio') return true;
            try {
                const res = await fetch('/api/check-usage', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ user_id: user.id, user_email: user.email, action: 'check' })
                });
                if (!res.ok) {
                    console.warn('check-usage responded with status', res.status);
                    return true; // Fail open so generation is not blocked by server errors
                }
                const data = await res.json();
                if (data.allowed === false) {
                    setShowLimitModal(true);
                    return false;
                }
                // Increment on successful check
                await incrementUsage(user);
                return true;
            } catch (e) {
                console.warn('check-usage failed:', e);
                return true; // Fail open
            }
        };
    }, [authChecked, user, tier]);

    // Restore collection if collectionId is in the URL
    useEffect(() => {
        if (!authChecked || !router.isReady) return;
        const { collectionId } = router.query;
        if (collectionId) {
            async function loadSavedCollection() {
                const { data, error } = await supabase
                    .from('saved_collections')
                    .select('*')
                    .eq('id', collectionId)
                    .single();

                if (data && data.collection && window.restoreCollection) {
                    setTimeout(() => {
                        window.restoreCollection(data.collection, data.keyword);
                    }, 500);
                }
            }
            loadSavedCollection();
        }
    }, [authChecked, router.isReady, router.query]);

    async function handleLogout() {
        await supabase.auth.signOut();
        router.replace('/');
    }

    async function handleSaveCollection() {
        if (!window.currentCollection) return;
        setIsSaving(true);
        const keyword = document.getElementById('keyword-input')?.value || 'Unknown';
        
        const { error } = await supabase.from('saved_collections').insert({
            user_id: user.id,
            keyword: keyword,
            theme_name: window.currentCollection.themeName || 'Untitled Collection',
            collection: window.currentCollection
        });

        setIsSaving(false);
        if (error) {
            alert('Failed to save collection: ' + error.message);
        } else {
            alert('Collection saved to your library!');
        }
    }

    if (!authChecked) return null;

    return (
        <>
            <Head>
                <title>Aura Design Studio — Personal Assistant</title>
                <meta name="description" content="Aura Design Studio — generate fashion collection narratives, outfit specs, and export professional techpacks." />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>✨</text></svg>" />
            </Head>

            {/* loading-overlay */}
            <div id="loading-overlay" className="hidden">
                <div className="loading-ring">
                    <div className="loading-center-dot"></div>
                </div>
                <div className="loading-steps">
                    <div className="loading-step" id="step-theme">Building Theme<span className="loading-dots"></span></div>
                    <div className="loading-step" id="step-narrative">Writing Narrative<span className="loading-dots"></span></div>
                    <div className="loading-step" id="step-outfits">Designing Outfits<span className="loading-dots"></span></div>
                    <div className="loading-step" id="step-render">Rendering Collection<span className="loading-dots"></span></div>
                </div>
                <p className="mono" style={{ fontSize: '9px', letterSpacing: '0.2em', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                    AI is crafting your collection…
                </p>
            </div>

            {/* header */}
            <header>
                <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div>
                            <h1 style={{ fontFamily: "'Inter',sans-serif", fontSize: '13px', fontWeight: 900, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#f8f8ff' }}>
                                <span className="header-logo-mark"></span>AURA DESIGN STUDIO
                            </h1>
                        </div>
                        {tier === 'studio' ? (
                            <div className="studio-badge" style={{ background: 'linear-gradient(135deg,rgba(232,121,160,0.15),rgba(167,139,250,0.15))', borderColor: 'rgba(232,121,160,0.4)', color: 'var(--accent-rose)' }}>✦ Studio</div>
                        ) : (
                            <div className="studio-badge" style={{ background: 'rgba(255,255,255,0.03)', color: 'var(--text-muted)' }}>
                                Free · {usage.remaining}/{usage.limit} left
                            </div>
                        )}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.1em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                            {user?.user_metadata?.full_name || user?.email?.split('@')[0]}
                        </span>
                        <button onClick={() => router.push('/collections')} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-white)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', padding: '8px 16px', cursor: 'pointer', transition: 'all 0.2s' }}>
                            My Library
                        </button>
                        <button id="save-library-btn" className="hidden" onClick={handleSaveCollection} disabled={isSaving} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-white)', background: 'rgba(167,139,250,0.12)', border: '1px solid rgba(167,139,250,0.3)', borderRadius: '6px', padding: '8px 16px', cursor: isSaving ? 'not-allowed' : 'pointer', transition: 'all 0.2s', opacity: isSaving ? 0.6 : 1 }}>
                            {isSaving ? 'Saving...' : '☁ \u00A0Save to Library'}
                        </button>
                        {tier !== 'free' ? (
                            <button id="export-pdf-btn" className="hidden">
                                ↓ &nbsp;Export Techpack
                            </button>
                        ) : (
                            <button id="export-pdf-btn-locked" className="hidden" style={{ opacity: 0.35, cursor: 'not-allowed' }} title="PDF Export is not available on the Free tier" onClick={() => setShowLimitModal(true)}>
                                ↓ &nbsp;Export Techpack <span style={{fontSize:'7px',marginLeft:'4px',verticalAlign:'middle'}}>🔒</span>
                            </button>
                        )}
                        <button onClick={handleLogout} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', background: 'none', border: '1px solid var(--border-dim)', borderRadius: '6px', padding: '8px 14px', cursor: 'pointer', transition: 'all 0.2s' }}>
                            Log Out
                        </button>
                    </div>
                </div>
            </header>

            {/* ── FREE TIER LIMIT MODAL ── */}
            {showLimitModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                    <div style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-med)', borderRadius: 'var(--radius-lg)', maxWidth: '440px', width: '100%', padding: '40px 36px', boxShadow: '0 40px 80px rgba(0,0,0,0.8)', animation: 'slideModal 0.3s ease' }}>
                        <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--accent-rose)', marginBottom: '14px' }}>Free Tier Limit</p>
                        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '30px', fontWeight: 300, fontStyle: 'italic', color: 'var(--text-white)', marginBottom: '16px', lineHeight: 1.2 }}>You’ve used your free generation this month</h2>
                        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '28px' }}>
                            Free accounts get <strong style={{ color: 'var(--text-soft)' }}>1 collection per month</strong>. Your limit resets on the 1st of next month.
                            Want unlimited generations? Contact us to upgrade to <strong style={{ color: 'var(--accent-rose)' }}>Studio tier</strong>.
                        </p>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button onClick={() => setShowLimitModal(false)} style={{ flex: 1, padding: '13px', fontFamily: "'JetBrains Mono',monospace", fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', background: 'none', border: '1px solid var(--border-dim)', borderRadius: 'var(--radius-sm)', cursor: 'pointer', transition: 'all 0.2s' }}>Dismiss</button>
                        </div>
                    </div>
                </div>
            )}

            {/* main */}
            <main style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px 80px', position: 'relative', zIndex: 1 }}>
                {/* Hero Section */}
                <section className="hero-section">
                    <div className="hero-eyebrow">AI Fashion Studio</div>
                    <h2 className="hero-title">Create Your <em>Fashion</em><br />Collection</h2>
                    <p className="hero-sub">Enter a theme or mood and your assistant will craft a complete collection — narrative, color story, and full outfit specs.</p>
                </section>

                {/* Keyword Input */}
                <section style={{ marginBottom: '80px' }}>
                    <div className="input-wrapper">
                        <div className="input-label">
                            Enter Your Theme or Keywords
                            <button className="keyword-info-btn" id="keyword-info" tabIndex={-1} type="button" aria-label="Keyword help">
                                i
                                <div className="keyword-tooltip">
                                    <div className="keyword-tooltip-title">Theme Ideas</div>
                                    <div className="keyword-tooltip-item"><strong>Festival / Occasion</strong> — Eid, Diwali, Holi, Christmas</div>
                                    <div className="keyword-tooltip-item"><strong>Aesthetic / Style</strong> — Gothic, Cyberpunk, Minimalist, Y2K</div>
                                    <div className="keyword-tooltip-item"><strong>Season / Nature</strong> — Monsoon, Arctic, Desert Bloom</div>
                                    <div className="keyword-tooltip-item"><strong>Culture / Era</strong> — Heritage, Victorian, Urban Decay</div>
                                    <div className="keyword-tooltip-item"><strong>Mood / Theme</strong> — Dark Romance, Solarpunk, Brutalist</div>
                                </div>
                            </button>
                        </div>

                        <input type="text" id="keyword-input" placeholder="e.g., Gothic Monsoon, Cyberpunk Heritage, Arctic Bloom…" autoComplete="off" />

                        <button id="magic-btn" style={{ marginTop: '12px' }}>
                            ✦ &nbsp; Generate Collection
                        </button>
                    </div>
                    {/* Error container for keywords (from app.js) */}
                    <p id="keyword-error" className="hidden" style={{ color: 'var(--accent-rose)', fontSize: '10px', marginTop: '10px', textAlign: 'center', fontFamily: 'JetBrains Mono' }}>
                        Please enter a theme or keywords to proceed.
                    </p>
                </section>

                {/* RESULTS */}
                <div id="results" className="hidden">
                    {/* Collection Title */}
                    <section style={{ marginBottom: '48px' }}>
                        <div className="section-label">Collection Title</div>
                        <input type="text" id="theme-name" placeholder="Collection Name…" />
                    </section>

                    {/* Ornamental Divider */}
                    <div className="ornamental-divider"><span>❧</span></div>

                    {/* Collection Narrative */}
                    <section style={{ marginBottom: '64px' }}>
                        <div className="section-label" style={{ marginBottom: '24px' }}>Collection Narrative</div>
                        <div className="narrative-container">
                            <div className="narrative-section">
                                <span className="narrative-number">— I —</span>
                                <div className="narrative-section-title">The Atmosphere</div>
                                <textarea id="atmosphere" rows={5}></textarea>
                            </div>

                            <div className="narrative-section">
                                <span className="narrative-number">— II —</span>
                                <div className="narrative-section-title">The Protagonist</div>
                                <textarea id="protagonist" rows={5}></textarea>
                            </div>

                            <div className="narrative-section">
                                <span className="narrative-number">— III —</span>
                                <div className="narrative-section-title">The Design Philosophy</div>
                                <textarea id="philosophy" rows={5}></textarea>
                            </div>
                        </div>
                    </section>

                    {/* Ornamental Divider */}
                    <div className="ornamental-divider"><span>❧</span></div>

                    {/* MOODBOARD DECK */}
                    <section id="moodboard-section" style={{ marginBottom: '64px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
                            <div className="section-label" style={{ marginBottom: 0 }}>Moodboard</div>
                            <button id="view-moodboard-prompt-btn" className="card-btn card-btn-primary" style={{ padding: '9px 20px', fontSize: '9px' }}>
                                ✦ View Moodboard Prompt
                            </button>
                        </div>
                        <div id="moodboard-grid"></div>
                    </section>

                    {/* Ornamental Divider */}
                    <div className="ornamental-divider"><span>❧</span></div>

                    {/* Outfit Cards */}
                    <section>
                        <div className="section-label" style={{ marginBottom: '28px' }}>6 Technical Garments</div>
                        <div id="outfit-grid">
                            {/* Cards injected by app.js */}
                        </div>
                    </section>
                </div>
            </main>

            {/* PROMPT MODAL */}
            <div id="prompt-modal" className="modal-overlay hidden">
                <div className="modal-box">
                    <div className="modal-header">
                        <div>
                            <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-rose)', marginBottom: '6px' }}>
                                Sketch Prompts
                            </p>
                            <h3 className="modal-title" id="prompt-modal-garment-name">Garment Name</h3>
                        </div>
                        <button className="modal-close" id="close-prompt-modal">✕</button>
                    </div>

                    <div className="modal-body">
                        <div className="view-toggle-row">
                            <button id="toggle-illustration" className="view-toggle active">Color Flat</button>
                            <button id="toggle-technical" className="view-toggle">B&W Flat</button>
                            {tier !== 'free' ? (
                                <button id="toggle-pattern" className="view-toggle">Pattern Map</button>
                            ) : (
                                <button
                                    className="view-toggle"
                                    style={{opacity:0.35,cursor:'not-allowed',position:'relative'}}
                                    title="Pattern Map is not available on the Free tier"
                                    onClick={()=>setShowLimitModal(true)}
                                >Pattern Map <span style={{fontSize:'7px',marginLeft:'4px',verticalAlign:'middle'}}>🔒</span></button>
                            )}
                        </div>

                        <div id="illustration-prompt" className="prompt-section">
                            <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
                                Prompt A — Color Flat (Croquis)
                            </p>
                            <div className="prompt-box">
                                <p id="illustration-text"></p>
                            </div>
                            <button id="copy-illustration" className="copy-btn">Copy Color Prompt</button>
                        </div>

                        <div id="technical-prompt" className="prompt-section hidden">
                            <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
                                Prompt B — Technical B&W Flat
                            </p>
                            <div className="prompt-box">
                                <p id="technical-text"></p>
                            </div>
                            <button id="copy-technical" className="copy-btn">Copy B&W Prompt</button>
                        </div>

                        <div id="pattern-prompt" className="prompt-section hidden">
                            <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
                                Prompt C — 2D Pattern Map
                            </p>
                            <div className="prompt-box">
                                <p id="pattern-text"></p>
                            </div>
                            <button id="copy-pattern" className="copy-btn">Copy Pattern Prompt</button>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button id="copy-both" className="btn-primary">✦ Copy All 3 Prompts</button>
                        <button id="close-prompt" className="btn-ghost">Dismiss</button>
                    </div>
                </div>
            </div>

            {/* EXPORT GATE MODAL */}
            <div id="export-modal" className="modal-overlay hidden">
                <div className="modal-box" style={{ maxWidth: '480px' }}>
                    <div className="modal-header">
                        <div>
                            <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>
                                Almost There
                            </p>
                            <h3 className="modal-title">Download Your<br />Techpack</h3>
                        </div>
                    </div>

                    <div className="modal-body">
                        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '28px' }}>
                            Enter your details to generate and save your PDF. Your information is stored securely and never shared.
                        </p>

                        <div id="export-form">
                            <div className="export-form-field">
                                <label className="field-label" htmlFor="export-name">Full Name</label>
                                <input type="text" id="export-name" className="field-input" placeholder="Your full name" autoComplete="name" />
                                <p className="field-error hidden" id="export-name-error"></p>
                            </div>

                            <div className="export-form-field">
                                <label className="field-label" htmlFor="export-email">Email Address</label>
                                <input type="email" id="export-email" className="field-input" placeholder="you@example.com" autoComplete="email" />
                                <p className="field-error hidden" id="export-email-error"></p>
                            </div>

                            <div className="export-form-field">
                                <label className="field-label" htmlFor="export-phone">Phone Number</label>
                                <input type="tel" id="export-phone" className="field-input" placeholder="+880 1700 000000" autoComplete="tel" />
                                <p className="field-error hidden" id="export-phone-error"></p>
                            </div>

                            <div id="export-global-error" className="global-error-box hidden">
                                <p className="global-error-text" id="export-global-error-text"></p>
                            </div>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button id="export-submit-btn" className="btn-primary">Generate PDF</button>
                        <button id="export-cancel-btn" className="btn-ghost">Cancel</button>
                    </div>
                </div>
            </div>

            {/* MOODBOARD PROMPT MODAL */}
            <div id="moodboard-modal" className="modal-overlay hidden">
                <div className="modal-box" style={{ maxWidth: '720px' }}>
                    <div className="modal-header">
                        <div>
                            <p className="mono" style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-rose)', marginBottom: '6px' }}>
                                Moodboard Generation
                            </p>
                            <h3 className="modal-title">Moodboard Prompt</h3>
                        </div>
                        <button className="modal-close" id="close-moodboard-modal">✕</button>
                    </div>

                    <div className="modal-body">
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '20px' }}>
                            Copy this prompt into <strong style={{ color: 'var(--text-soft)' }}>Midjourney</strong> or <strong style={{ color: 'var(--text-soft)' }}>DALL-E</strong> to generate a visual moodboard for your collection.
                        </p>

                        <div className="section-label" style={{ fontSize: '8px', marginBottom: '12px' }}>Midjourney Prompt</div>
                        <div className="prompt-box" style={{ marginBottom: '12px', maxHeight: '220px', overflowY: 'auto' }}>
                            <p id="moodboard-prompt-text" className="mono" style={{ fontSize: '11px', lineHeight: 1.8, color: 'var(--text-soft)', whiteSpace: 'pre-wrap' }}></p>
                        </div>
                        <button id="copy-moodboard-prompt" className="copy-btn" style={{ marginBottom: '28px' }}>Copy Midjourney Prompt</button>

                        <div className="section-label" style={{ fontSize: '8px', marginBottom: '12px' }}>Collection Snapshot</div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
                            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-dim)', borderRadius: '8px', padding: '12px 16px' }}>
                                <div className="mono" style={{ fontSize: '8px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>
                                    Mood
                                </div>
                                <div style={{ fontSize: '13px', color: 'var(--text-soft)' }} id="mb-modal-mood">—</div>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-dim)', borderRadius: '8px', padding: '12px 16px' }}>
                                <div className="mono" style={{ fontSize: '8px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>
                                    Season
                                </div>
                                <div style={{ fontSize: '13px', color: 'var(--text-soft)' }} id="mb-modal-season">—</div>
                            </div>
                        </div>
                        <div id="mb-modal-colors" style={{ display: 'flex', gap: '6px', borderRadius: '8px', overflow: 'hidden', height: '28px', marginTop: '8px' }}></div>
                    </div>

                    <div className="modal-footer">
                        <button id="copy-moodboard-all" className="btn-primary">✦ Copy Full Prompt</button>
                        <button id="close-moodboard-btn" className="btn-ghost">Dismiss</button>
                    </div>
                </div>
            </div>

            <Script src="/app.js" strategy="afterInteractive" />
        </>
    );
}
