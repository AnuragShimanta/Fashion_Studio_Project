import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../lib/supabase-client';

export default function Collections() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [authChecked, setAuthChecked] = useState(false);
    const [collections, setCollections] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (!session) {
                router.replace('/login');
            } else {
                setUser(session.user);
                setAuthChecked(true);
                fetchCollections(session.user.id);
            }
        });

        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            if (!session) router.replace('/login');
        });

        return () => listener.subscription.unsubscribe();
    }, [router]);

    async function fetchCollections(userId) {
        const { data, error } = await supabase
            .from('saved_collections')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (!error && data) {
            setCollections(data);
        }
        setLoading(false);
    }

    async function handleDelete(id) {
        if (!confirm('Are you sure you want to delete this collection?')) return;

        const { error } = await supabase
            .from('saved_collections')
            .delete()
            .eq('id', id);

        if (!error) {
            setCollections(prev => prev.filter(c => c.id !== id));
        } else {
            alert('Failed to delete collection.');
        }
    }

    async function handleLogout() {
        await supabase.auth.signOut();
        router.replace('/');
    }

    if (!authChecked) return null;

    return (
        <>
            <Head>
                <title>My Collections — Aura Design Studio</title>
            </Head>

            {/* header */}
            <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(4,4,10,0.85)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border-dim)' }}>
                <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <Link href="/" style={{ textDecoration: 'none' }}>
                            <h1 style={{ fontFamily: "'Inter',sans-serif", fontSize: '13px', fontWeight: 900, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#f8f8ff' }}>
                                <span className="header-logo-mark"></span>AURA DESIGN STUDIO
                            </h1>
                        </Link>
                        <div className="studio-badge">My Library</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.1em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                            {user?.user_metadata?.full_name || user?.email?.split('@')[0]}
                        </span>
                        <Link href="/studio" style={{ textDecoration: 'none', fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-white)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', padding: '8px 16px', transition: 'all 0.2s' }}>
                            + New Collection
                        </Link>
                        <button onClick={handleLogout} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', background: 'none', border: '1px solid var(--border-dim)', borderRadius: '6px', padding: '8px 14px', cursor: 'pointer', transition: 'all 0.2s' }}>
                            Log Out
                        </button>
                    </div>
                </div>
            </header>

            <main style={{ maxWidth: '1320px', margin: '0 auto', padding: '120px 32px 80px', minHeight: '100vh' }}>

                <div className="section-label" style={{ marginBottom: '40px' }}>My Collections</div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '100px 0' }}>
                        <div className="loading-ring" style={{ display: 'inline-block', position: 'relative', top: 0, left: 0, transform: 'none' }}>
                            <div className="loading-center-dot"></div>
                        </div>
                    </div>
                ) : collections.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '100px 0', background: 'rgba(255,255,255,0.02)', border: '1px dashed var(--border-dim)', borderRadius: 'var(--radius-lg)' }}>
                        <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '28px', fontStyle: 'italic', color: 'var(--text-white)', marginBottom: '16px' }}>
                            No collections yet.
                        </p>
                        <Link href="/studio" style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent-rose)', textDecoration: 'none' }}>
                            Generate your first collection in the Studio →
                        </Link>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
                        {collections.map(item => {
                            // Build gradient from outfit colors
                            const colors = item.collection.outfits.map(o => o.color.hex).slice(0, 6);
                            const gradient = `linear-gradient(90deg, ${colors.join(', ')})`;
                            const date = new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

                            return (
                                <div key={item.id} className="technical-card" style={{ display: 'flex', flexDirection: 'column' }}>
                                    <div className="color-swatch" style={{ background: gradient }}></div>
                                    <div className="card-body" style={{ flex: 1 }}>
                                        <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '24px', fontWeight: 400, fontStyle: 'italic', color: 'var(--text-white)', margin: '0 0 16px 0', lineHeight: 1.2 }}>
                                            {item.theme_name}
                                        </h3>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div>
                                                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>
                                                    Keyword
                                                </div>
                                                <div style={{ fontSize: '13px', color: 'var(--text-soft)' }}>
                                                    {item.keyword}
                                                </div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>
                                                    Saved On
                                                </div>
                                                <div style={{ fontSize: '13px', color: 'var(--text-soft)' }}>
                                                    {date}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-actions" style={{ display: 'flex', gap: '8px' }}>
                                        <button className="card-btn card-btn-primary" style={{ flex: 1, padding: '12px' }} onClick={() => router.push(`/studio?collectionId=${item.id}`)}>
                                            Open in Studio →
                                        </button>
                                        <button className="card-btn" style={{ padding: '12px', color: 'var(--accent-rose)' }} onClick={() => handleDelete(item.id)}>
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            
                {/* Ornamental Divider */}
                <div className="ornamental-divider" style={{ margin: '60px 0' }}><span>❧</span></div>
                
{/* ── LIVE DEMO ── */}
            <section className="section-block" id="demo">
                <div className="section-label">Live Demo</div>
                <h2 className="feature-heading" style={{ margin: '16px 0 12px', fontSize: 'clamp(28px,3.5vw,48px)' }}>
                    See the <em>studio in action</em>
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '500px' }}>
                    This is exactly what you get. Type a theme, hit Generate — your full collection appears in seconds.
                </p>
                <div className="demo-shell">
                    <div className="demo-bar">
                        <div className="demo-dots"><span/><span/><span/></div>
                        <div className="demo-url">auradesignstudio.vercel.app/studio</div>
                    </div>
                    <div className="demo-body">
                        <div className="demo-panel demo-panel-left">
                            <div className="demo-section-lbl">Theme or Keywords</div>
                            <div className="demo-input-mock">
                                <span className="demo-typing">Gothic Monsoon</span>
                                <span className="demo-cursor">|</span>
                            </div>
                            <div className="demo-generate-btn">✦&nbsp; Generate Collection</div>
                            <div className="demo-section-lbl" style={{marginTop:'24px'}}>Collection Title</div>
                            <div className="demo-field-mock">The Mourning Garden</div>
                            <div className="demo-section-lbl" style={{marginTop:'16px'}}>Narrative</div>
                            <div className="demo-narrative-block">
                                <div className="demo-lbl-sm">— I — The Atmosphere</div>
                                <div className="demo-line"/><div className="demo-line" style={{width:'80%'}}/><div className="demo-line" style={{width:'60%'}}/>
                            </div>
                            <div className="demo-narrative-block" style={{marginTop:'10px'}}>
                                <div className="demo-lbl-sm">— II — The Protagonist</div>
                                <div className="demo-line"/><div className="demo-line" style={{width:'70%'}}/>
                            </div>
                        </div>
                        <div className="demo-panel demo-panel-right">
                            <div className="demo-section-lbl">6 Technical Garments</div>
                            <div className="demo-outfit-grid">
                                {[
                                    {c:'#e879a0',n:'The Mourning Veil',p:'Rose Quartz 13-2010'},
                                    {c:'#a78bfa',n:'The Eclipse Mantle',p:'Violet Tulip 18-3633'},
                                    {c:'#c9a96e',n:'The Amber Relic',p:'Amber Gold 15-1062'},
                                    {c:'#6b7280',n:'The Storm Coat',p:'Quiet Shade 18-0306'},
                                ].map((o,i)=>(
                                    <div key={i} className="demo-outfit-card" style={{animationDelay:i*0.15+'s'}}>
                                        <div className="demo-swatch" style={{background:o.c}}/>
                                        <div className="demo-outfit-name">{o.n}</div>
                                        <div className="demo-outfit-meta">{o.p}</div>
                                        <div className="demo-outfit-spec"><span>Silhouette</span><div className="demo-spec-line"/></div>
                                        <div className="demo-outfit-spec"><span>Fabric</span><div className="demo-spec-line" style={{width:'70%'}}/></div>
                                    </div>
                                ))}
                            </div>
                            <div className="demo-export-bar">
                                <div className="demo-export-btn">☁&nbsp; Save to Library</div>
                                <div className="demo-export-btn demo-export-pdf">↓&nbsp; Export Techpack</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            </main>
        
            <style suppressHydrationWarning>{`
                /* ── DEMO SHELL ── */
                .demo-shell {
                    border: 1px solid var(--border-med);
                    border-radius: var(--radius-lg);
                    overflow: hidden;
                    box-shadow: var(--shadow-card), 0 0 0 1px rgba(255,255,255,0.04);
                    background: var(--bg-card);
                }
                .demo-bar {
                    height: 38px; background: var(--bg-dark);
                    border-bottom: 1px solid var(--border-dim);
                    display: flex; align-items: center; gap: 12px;
                    padding: 0 16px;
                }
                .demo-dots { display: flex; gap: 5px; }
                .demo-dots span {
                    width: 9px; height: 9px; border-radius: 50%;
                    background: var(--border-med);
                }
                .demo-dots span:nth-child(1){background:#ff5f57}
                .demo-dots span:nth-child(2){background:#febc2e}
                .demo-dots span:nth-child(3){background:#28c840}
                .demo-url {
                    flex: 1; text-align: center;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 9px; color: var(--text-dim);
                    letter-spacing: 0.05em;
                }
                .demo-body {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 0;
                }
                @media (min-width: 900px) { .demo-body { grid-template-columns: 1fr 1.4fr; } }
                .demo-panel {
                    padding: 24px;
                }
                .demo-panel-left { border-right: 1px solid var(--border-dim); }
                .demo-section-lbl {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 8px; letter-spacing: 0.2em; text-transform: uppercase;
                    color: var(--accent-rose); margin-bottom: 10px;
                }
                .demo-input-mock {
                    background: rgba(255,255,255,0.04);
                    border: 1px solid var(--border-med);
                    border-radius: var(--radius-sm);
                    padding: 10px 14px;
                    font-family: 'Inter', sans-serif;
                    font-size: 13px; color: var(--text-white);
                    margin-bottom: 10px;
                    display: flex; gap: 2px;
                }
                .demo-typing { display: inline; }
                .demo-cursor {
                    display: inline-block;
                    color: var(--accent-rose);
                    animation: pulseDot 0.8s ease-in-out infinite;
                }
                .demo-generate-btn {
                    background: var(--grad-accent);
                    color: #fff;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 9px; font-weight: 700; letter-spacing: 0.1em;
                    border-radius: var(--radius-sm);
                    padding: 10px 18px;
                    display: inline-flex; align-items: center;
                    position: relative; overflow: hidden;
                }
                .demo-generate-btn::after {
                    content: ''; position: absolute;
                    top: 0; left: -100%; width: 60%; height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
                    animation: shimmer 2s ease-in-out infinite;
                }
                .demo-field-mock {
                    background: rgba(255,255,255,0.03);
                    border: 1px solid var(--border-dim);
                    border-radius: var(--radius-sm);
                    padding: 10px 14px;
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 16px; font-style: italic; color: var(--text-white);
                }
                .demo-narrative-block {
                    background: rgba(255,255,255,0.02);
                    border: 1px solid var(--border-dim);
                    border-radius: var(--radius-sm);
                    padding: 12px 14px;
                }
                .demo-lbl-sm {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 7px; letter-spacing: 0.15em;
                    color: var(--text-muted); margin-bottom: 8px;
                }
                .demo-line {
                    height: 6px; width: 100%;
                    background: var(--border-dim);
                    border-radius: 3px; margin-bottom: 5px;
                    animation: shimmer 2s ease-in-out infinite;
                }
                .demo-outfit-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 8px; margin-bottom: 12px;
                }
                .demo-outfit-card {
                    background: var(--bg-dark);
                    border: 1px solid var(--border-dim);
                    border-radius: var(--radius-sm);
                    overflow: hidden;
                    animation: fadeUp 0.5s ease both;
                }
                .demo-swatch { height: 5px; width: 100%; }
                .demo-outfit-name {
                    padding: 8px 10px 2px;
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 13px; font-style: italic; color: var(--text-white);
                }
                .demo-outfit-meta {
                    padding: 0 10px 8px;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 7px; color: var(--text-muted);
                }
                .demo-outfit-spec {
                    padding: 0 10px 6px;
                    display: flex; flex-direction: column; gap: 3px;
                }
                .demo-outfit-spec span {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 7px; letter-spacing: 0.1em;
                    color: var(--text-dim); text-transform: uppercase;
                }
                .demo-spec-line {
                    height: 5px; width: 100%;
                    background: var(--border-dim); border-radius: 3px;
                }
                .demo-export-bar {
                    display: flex; gap: 8px;
                    border-top: 1px solid var(--border-dim);
                    padding-top: 12px;
                }
                .demo-export-btn {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 8px; font-weight: 600; letter-spacing: 0.1em;
                    color: var(--text-muted);
                    border: 1px solid var(--border-dim);
                    border-radius: var(--radius-sm);
                    padding: 7px 12px;
                }
                .demo-export-pdf {
                    background: linear-gradient(135deg, rgba(232,121,160,0.1), rgba(167,139,250,0.1));
                    border-color: rgba(232,121,160,0.3);
                    color: var(--accent-rose);
                }
            `}</style>
        </>
    );
}
