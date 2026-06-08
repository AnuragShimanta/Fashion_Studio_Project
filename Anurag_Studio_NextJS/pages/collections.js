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
                <title>My Collections — Anurag&apos;s Studio</title>
            </Head>

            {/* header */}
            <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(4,4,10,0.85)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border-dim)' }}>
                <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <Link href="/" style={{ textDecoration: 'none' }}>
                            <h1 style={{ fontFamily: "'Inter',sans-serif", fontSize: '13px', fontWeight: 900, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#f8f8ff' }}>
                                <span className="header-logo-mark"></span>ANURAG&apos;S STUDIO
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
            </main>
        </>
    );
}
