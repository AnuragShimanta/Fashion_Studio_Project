import Head from 'next/head';
import Link from 'next/link';

export default function Landing() {
    return (
        <>
            <Head>
                <title>Aura Design Studio — AI Fashion Collection Tool</title>
                <meta name="description" content="Generate complete fashion collection briefs in seconds. Narrative, Pantone color specs, 6 technical garment cards, and exportable techpacks — powered by AI." />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>✨</text></svg>" />
            </Head>

            {/* ── HEADER ── */}
            <header id="site-header">
                <div className="header-inner">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <h1 style={{ fontFamily: "'Inter',sans-serif", fontSize: '13px', fontWeight: 900, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#f8f8ff', margin: 0 }}>
                            <span className="header-logo-mark"></span>AURA DESIGN STUDIO
                        </h1>
                        <div className="studio-badge">AI Fashion Studio</div>
                    </div>
                    <nav className="header-nav">
                        <Link href="/login" className="btn-ghost-sm">Log In</Link>
                        <Link href="/signup" className="btn-cta-sm">✦ &nbsp;Start for Free</Link>
                    </nav>
                </div>
            </header>

            {/* ── HERO ── */}
            <section className="hero-section">
                <div className="hero-eyebrow">AI Fashion Studio</div>
                <h2 className="hero-title">
                    Your <em>Fashion</em> Studio,<br />Always Ready
                </h2>
                <p className="hero-sub">
                    Type a theme. In seconds, get a full collection brief — deep narrative, six Pantone-coded garments, and AI sketch prompts. Export as a PDF techpack.
                </p>
                <div className="hero-ctas">
                    <Link href="/signup" className="btn-hero-primary">✦ &nbsp;Get Started — It&apos;s Free</Link>
                    <a href="#how-it-works" className="btn-hero-ghost">See It Work →</a>
                </div>
            </section>

            {/* ── HOW IT WORKS ── */}
            <section id="how-it-works" className="section-block">
                <div className="section-label">How It Works</div>
                <div className="features-grid">
                    {[
                        { num: '01', title: 'Enter a Theme', desc: 'Type any mood, aesthetic, occasion, or culture — Gothic Monsoon, Mughal Cyberpunk, Arctic Bloom, Eid Luminance.' },
                        { num: '02', title: 'Generate a Collection', desc: 'AI writes a three-chapter editorial narrative and six fully-specified outfit cards with Pantone TCX codes and fabric specs.' },
                        { num: '03', title: 'Export a Techpack', desc: 'Every field is editable. When ready, download a formatted PDF techpack with one click.' },
                    ].map(f => (
                        <div key={f.num} className="feature-card">
                            <div className="feature-num">{f.num}</div>
                            <div className="feature-title">{f.title}</div>
                            <p className="feature-desc">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── FEATURE ROW 1: Narrative ── */}
            <section className="section-block feature-row">
                <div className="feature-row-text">
                    <div className="section-label">The Narrative Engine</div>
                    <h3 className="feature-heading">
                        A <em>complete story</em><br />for every collection
                    </h3>
                    <p className="feature-body">
                        Three editorial chapters — <strong>The Atmosphere</strong>, <strong>The Protagonist</strong>, and <strong>The Design Philosophy</strong> — give your collection a voice before a single sketch is made. Every section is editable and exports into your techpack.
                    </p>
                </div>
                <div className="feature-row-preview">
                    <div className="preview-card">
                        <div className="preview-eyebrow">— I —</div>
                        <div className="preview-label">The Atmosphere</div>
                        <div className="preview-lines">
                            <div className="preview-line w-full"></div>
                            <div className="preview-line w-5/6"></div>
                            <div className="preview-line w-4/5"></div>
                            <div className="preview-line w-full"></div>
                            <div className="preview-line w-3/4"></div>
                        </div>
                    </div>
                    <div className="preview-card" style={{ marginTop: '12px' }}>
                        <div className="preview-eyebrow">— II —</div>
                        <div className="preview-label">The Protagonist</div>
                        <div className="preview-lines">
                            <div className="preview-line w-full"></div>
                            <div className="preview-line w-2/3"></div>
                            <div className="preview-line w-5/6"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FEATURE ROW 2: Outfit Cards ── */}
            <section className="section-block feature-row feature-row-reverse">
                <div className="feature-row-preview">
                    <div className="outfit-preview-card">
                        <div className="outfit-swatch" style={{ background: 'linear-gradient(90deg, #e879a0, #a78bfa, #c9a96e)' }}></div>
                        <div style={{ padding: '20px 22px' }}>
                            <div className="preview-label" style={{ marginBottom: '6px' }}>Garment 01</div>
                            <div className="outfit-name">The Mourning Veil</div>
                            <div className="outfit-specs">
                                <div className="outfit-spec">
                                    <span className="outfit-spec-key">Pantone TCX</span>
                                    <span className="outfit-spec-val">Rose Quartz 13-2010</span>
                                </div>
                                <div className="outfit-spec">
                                    <span className="outfit-spec-key">Silhouette</span>
                                    <span className="outfit-spec-val">Draped asymmetric column</span>
                                </div>
                                <div className="outfit-spec">
                                    <span className="outfit-spec-key">Fabric</span>
                                    <span className="outfit-spec-val">Silk georgette, 35 GSM</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="feature-row-text">
                    <div className="section-label">Technical Garment Cards</div>
                    <h3 className="feature-heading">
                        Six outfits,<br /><em>fully specified</em>
                    </h3>
                    <p className="feature-body">
                        Each garment card includes a Pantone TCX code, silhouette, fabric and weight in industry-standard units, hardware details, and three AI sketch prompts — Color Flat, B&W Technical Flat, and 2D Pattern Map.
                    </p>
                </div>
            </section>

            {/* ── FEATURE ROW 3: Save Collections ── */}
            <section className="section-block feature-row">
                <div className="feature-row-text">
                    <div className="section-label">Your Library</div>
                    <h3 className="feature-heading">
                        Save every<br /><em>collection</em>
                    </h3>
                    <p className="feature-body">
                        Every collection you generate is saved to your account. Return, edit, and re-export any time. Your creative archive, always available.
                    </p>
                    <Link href="/signup" className="btn-hero-primary" style={{ display: 'inline-flex', marginTop: '28px', width: 'auto', padding: '14px 32px' }}>
                        ✦ &nbsp;Create Free Account
                    </Link>
                </div>
                <div className="feature-row-preview">
                    <div className="collections-preview">
                        {['Gothic Monsoon', 'Mughal Solarpunk', 'Arctic Bloom'].map((name, i) => (
                            <div key={name} className="collection-tile">
                                <div className="collection-tile-swatch" style={{ background: ['linear-gradient(90deg,#6b21a8,#1d4ed8)', 'linear-gradient(90deg,#c9a96e,#a78bfa)', 'linear-gradient(90deg,#a8d8ea,#e879a0)'][i] }}></div>
                                <div className="collection-tile-body">
                                    <div className="collection-tile-name">{['The Mourning Garden', 'Amber & Circuit', 'Frozen Reverie'][i]}</div>
                                    <div className="collection-tile-meta">{name} · {['3 days ago', '1 week ago', '2 weeks ago'][i]}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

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

            {/* ── PRICING ── */}
            <section className="section-block" id="pricing">
                <div className="section-label">Pricing</div>
                <h2 className="pricing-heading">
                    Choose Your <em>Plan</em>
                </h2>
                <p className="pricing-sub">Start free. Upgrade when you need more.</p>

                <div className="pricing-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px,1fr))' }}>

                    {/* Tier 0 — Free */}
                    <div className="pricing-card">
                        <div className="pricing-tier-label">Free</div>
                        <div className="pricing-price">
                            <span className="pricing-currency">৳</span>
                            <span className="pricing-amount">0</span>
                            <span className="pricing-period">/mo</span>
                        </div>
                        <p className="pricing-desc">Try the studio. No card needed.</p>
                        <ul className="pricing-features">
                            <li><span className="pricing-check">✓</span> 1 collection / month</li>
                            <li><span className="pricing-check">✓</span> Full narrative &amp; outfit cards</li>
                            <li><span className="pricing-check">✓</span> Color Flat &amp; B&amp;W sketch prompts</li>
                            <li><span className="pricing-check">✓</span> Save your collection</li>
                            <li><span className="pricing-x">✕</span> 2D Pattern Map prompt</li>
                            <li><span className="pricing-x">✕</span> PDF techpack export</li>
                        </ul>
                        <Link href="/signup" className="pricing-btn-ghost">Start Free</Link>
                    </div>

                    {/* Tier 1 — Starter */}
                    <div className="pricing-card">
                        <div className="pricing-tier-label">Starter</div>
                        <div className="pricing-price">
                            <span className="pricing-currency">৳</span>
                            <span className="pricing-amount">299</span>
                            <span className="pricing-period">/mo</span>
                        </div>
                        <p className="pricing-desc">For designers exploring regularly.</p>
                        <ul className="pricing-features">
                            <li><span className="pricing-check">✓</span> 3 collections / month</li>
                            <li><span className="pricing-check">✓</span> Full narrative &amp; outfit cards</li>
                            <li><span className="pricing-check">✓</span> Color Flat &amp; B&amp;W sketch prompts</li>
                            <li><span className="pricing-check">✓</span> <strong>2D Pattern Map prompt</strong></li>
                            <li><span className="pricing-check">✓</span> <strong>PDF techpack export</strong></li>
                            <li><span className="pricing-check">✓</span> Save all 3 collections</li>
                        </ul>
                        <Link href="/signup" className="pricing-btn-ghost">Get Started</Link>
                    </div>

                    {/* Tier 2 — Pro */}
                    <div className="pricing-card">
                        <div className="pricing-tier-label">Pro</div>
                        <div className="pricing-price">
                            <span className="pricing-currency">৳</span>
                            <span className="pricing-amount">599</span>
                            <span className="pricing-period">/mo</span>
                        </div>
                        <p className="pricing-desc">For active designers with real output.</p>
                        <ul className="pricing-features">
                            <li><span className="pricing-check">✓</span> 20 collections / month</li>
                            <li><span className="pricing-check">✓</span> Full narrative &amp; outfit cards</li>
                            <li><span className="pricing-check">✓</span> All 3 sketch prompts</li>
                            <li><span className="pricing-check">✓</span> PDF techpack export</li>
                            <li><span className="pricing-check">✓</span> 20 saved collections</li>
                            <li><span className="pricing-check">✓</span> Field regeneration (60/mo)</li>
                        </ul>
                        <Link href="/signup" className="pricing-btn-ghost">Get Started</Link>
                    </div>

                    {/* Tier 3 — Studio (FEATURED) */}
                    <div className="pricing-card pricing-card-featured">
                        <div className="pricing-featured-badge">Most Popular</div>
                        <div className="pricing-tier-label" style={{ color: 'var(--accent-rose)' }}>Studio</div>
                        <div className="pricing-price">
                            <span className="pricing-currency" style={{ color: 'var(--text-white)' }}>৳</span>
                            <span className="pricing-amount" style={{ color: 'var(--text-white)' }}>999</span>
                            <span className="pricing-period">/mo</span>
                        </div>
                        <p className="pricing-desc">The full studio experience. No limits.</p>
                        <ul className="pricing-features">
                            <li><span className="pricing-check">✓</span> Unlimited collections</li>
                            <li><span className="pricing-check">✓</span> Full narrative &amp; outfit cards</li>
                            <li><span className="pricing-check">✓</span> All 3 sketch prompts</li>
                            <li><span className="pricing-check">✓</span> PDF techpack export</li>
                            <li><span className="pricing-check">✓</span> Unlimited saved collections</li>
                            <li><span className="pricing-check">✓</span> Unlimited field regeneration</li>
                        </ul>
                        <Link href="/signup" className="pricing-btn-primary">✦ &nbsp;Start Studio</Link>
                    </div>

                </div>

                <p className="pricing-note">All prices in Bangladeshi Taka (BDT). Plans billed monthly.</p>
            </section>

            {/* ── PULL QUOTE ── */}
            <section className="quote-section">
                <div className="ornamental-divider"><span>❧</span></div>
                <blockquote className="pull-quote">
                    &ldquo;The first tool that thinks in fashion terms, not tech terms.&rdquo;
                </blockquote>
                <cite className="pull-cite">— Designer, Dhaka</cite>
            </section>

            {/* ── FINAL CTA ── */}
            <section className="cta-section">
                <h2 className="cta-heading">Start Designing <em>Today</em></h2>
                <p className="cta-sub">Your studio is waiting. No credit card required.</p>
                <Link href="/signup" className="btn-hero-primary" style={{ display: 'inline-flex', width: 'auto', padding: '18px 56px', fontSize: '13px' }}>
                    ✦ &nbsp;Get Started for Free
                </Link>
            </section>

            {/* ── FOOTER ── */}
            <footer className="site-footer">
                <div className="footer-inner">
                    <div className="footer-brand">
                        <span className="header-logo-mark" style={{ width: '7px', height: '7px' }}></span>
                        <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '12px', fontWeight: 900, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                            Aura Design Studio
                        </span>
                    </div>
                    <div className="footer-links">
                        <span>Privacy</span>
                        <span className="footer-dot">·</span>
                        <span>Terms</span>
                        <span className="footer-dot">·</span>
                        <Link href="/studio">Studio</Link>
                    </div>
                </div>
            </footer>

            <style suppressHydrationWarning>{`
                /* ── HEADER ── */
                #site-header {
                    position: sticky; top: 0; z-index: 100;
                    background: rgba(4,4,10,0.85);
                    backdrop-filter: blur(20px);
                    -webkit-backdrop-filter: blur(20px);
                    border-bottom: 1px solid var(--border-dim);
                }
                .header-inner {
                    max-width: 1320px; margin: 0 auto;
                    padding: 0 32px; height: 64px;
                    display: flex; align-items: center; justify-content: space-between;
                }
                .header-nav { display: flex; align-items: center; gap: 10px; }

                /* ── NAV BUTTONS ── */
                .btn-ghost-sm {
                    padding: 8px 18px;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 10px; font-weight: 600;
                    letter-spacing: 0.12em; text-transform: uppercase;
                    color: var(--text-muted);
                    border: 1px solid var(--border-dim);
                    border-radius: var(--radius-sm);
                    background: transparent;
                    cursor: pointer; text-decoration: none;
                    transition: var(--transition);
                }
                .btn-ghost-sm:hover {
                    color: var(--text-white);
                    border-color: var(--border-bright);
                    background: var(--bg-glass);
                }
                .btn-cta-sm {
                    padding: 8px 18px;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 10px; font-weight: 700;
                    letter-spacing: 0.12em; text-transform: uppercase;
                    color: #fff; background: var(--grad-accent);
                    border: none; border-radius: var(--radius-sm);
                    cursor: pointer; text-decoration: none;
                    position: relative; overflow: hidden;
                    transition: var(--transition);
                }
                .btn-cta-sm:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(232,121,160,0.35); }

                /* ── HERO ── */
                .hero-section {
                    max-width: 1320px; margin: 0 auto;
                    padding: 100px 32px 80px;
                    text-align: center; position: relative; z-index: 1;
                }
                .hero-ctas {
                    display: flex; align-items: center; justify-content: center;
                    gap: 14px; flex-wrap: wrap; margin-top: 40px;
                }
                .btn-hero-primary {
                    display: inline-flex; align-items: center; justify-content: center;
                    width: 100%; max-width: 360px;
                    padding: 18px 40px;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 12px; font-weight: 700;
                    letter-spacing: 0.12em; text-transform: uppercase;
                    color: #fff; background: var(--grad-accent);
                    border: none; border-radius: var(--radius-md);
                    cursor: pointer; text-decoration: none;
                    position: relative; overflow: hidden;
                    transition: var(--transition);
                }
                .btn-hero-primary::after {
                    content: ''; position: absolute;
                    top: 0; left: -100%; width: 60%; height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
                    animation: shimmer 3s ease-in-out infinite;
                }
                .btn-hero-primary:hover { transform: translateY(-3px); box-shadow: 0 16px 48px rgba(232,121,160,0.4); }
                .btn-hero-ghost {
                    padding: 18px 32px;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 11px; font-weight: 600;
                    letter-spacing: 0.1em; text-transform: uppercase;
                    color: var(--text-muted);
                    border: 1px solid var(--border-med);
                    border-radius: var(--radius-md);
                    background: transparent; text-decoration: none;
                    transition: var(--transition);
                }
                .btn-hero-ghost:hover { color: var(--text-white); border-color: var(--border-bright); background: var(--bg-glass); }

                /* ── SECTIONS ── */
                .section-block {
                    max-width: 1320px; margin: 0 auto;
                    padding: 80px 32px; position: relative; z-index: 1;
                }

                /* ── FEATURE CARDS GRID ── */
                .features-grid {
                    display: grid;
                    grid-template-columns: repeat(1, 1fr);
                    gap: 20px; margin-top: 40px;
                }
                @media (min-width: 768px) { .features-grid { grid-template-columns: repeat(3, 1fr); } }
                .feature-card {
                    background: var(--bg-card);
                    border: 1px solid var(--border-dim);
                    border-radius: var(--radius-lg);
                    padding: 32px 28px;
                    transition: var(--transition);
                    position: relative; overflow: hidden;
                    box-shadow: var(--shadow-card);
                }
                .feature-card::before {
                    content: ''; position: absolute; inset: 0;
                    background: var(--grad-subtle); opacity: 0;
                    border-radius: var(--radius-lg);
                    transition: opacity 0.3s ease;
                }
                .feature-card:hover { transform: translateY(-6px); border-color: var(--border-med); box-shadow: 0 24px 60px rgba(0,0,0,0.7), var(--shadow-glow); }
                .feature-card:hover::before { opacity: 1; }
                .feature-num { font-family: 'JetBrains Mono', monospace; font-size: 9px; letter-spacing: 0.25em; color: var(--accent-rose); text-transform: uppercase; margin-bottom: 16px; }
                .feature-title { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 300; color: var(--text-white); margin-bottom: 14px; }
                .feature-desc { font-size: 13px; color: var(--text-muted); line-height: 1.75; }

                /* ── FEATURE ROWS ── */
                .feature-row {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 60px; align-items: center;
                }
                @media (min-width: 900px) {
                    .feature-row { grid-template-columns: 1fr 1fr; }
                    .feature-row-reverse { direction: rtl; }
                    .feature-row-reverse > * { direction: ltr; }
                }
                .feature-heading {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: clamp(32px, 4vw, 52px);
                    font-weight: 300; line-height: 1.1;
                    color: var(--text-white); margin: 16px 0 20px;
                }
                .feature-heading em {
                    font-style: italic;
                    background: var(--grad-accent);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .feature-body { font-size: 14px; color: var(--text-muted); line-height: 1.8; }
                .feature-body strong { color: var(--text-soft); font-weight: 500; }

                /* ── PREVIEW PANELS ── */
                .preview-card {
                    background: var(--bg-card); border: 1px solid var(--border-dim);
                    border-radius: var(--radius-md); padding: 22px 24px;
                    box-shadow: var(--shadow-card);
                }
                .preview-eyebrow { font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 11px; color: var(--accent-rose); margin-bottom: 6px; }
                .preview-label { font-family: 'JetBrains Mono', monospace; font-size: 8px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 14px; }
                .preview-lines { display: flex; flex-direction: column; gap: 8px; }
                .preview-line { height: 8px; background: var(--border-dim); border-radius: 4px; }
                .w-full { width: 100%; } .w-5\/6 { width: 83%; } .w-4\/5 { width: 80%; } .w-3\/4 { width: 75%; } .w-2\/3 { width: 66%; }

                /* ── OUTFIT PREVIEW ── */
                .outfit-preview-card { background: var(--bg-card); border: 1px solid var(--border-dim); border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-card); }
                .outfit-swatch { height: 6px; width: 100%; }
                .outfit-name { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 400; color: var(--text-white); margin-bottom: 18px; }
                .outfit-specs { display: flex; flex-direction: column; gap: 12px; }
                .outfit-spec { display: flex; flex-direction: column; gap: 2px; }
                .outfit-spec-key { font-family: 'JetBrains Mono', monospace; font-size: 8px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text-muted); }
                .outfit-spec-val { font-size: 12px; color: var(--text-soft); }

                /* ── COLLECTIONS PREVIEW ── */
                .collections-preview { display: flex; flex-direction: column; gap: 10px; }
                .collection-tile { background: var(--bg-card); border: 1px solid var(--border-dim); border-radius: var(--radius-md); overflow: hidden; display: flex; align-items: center; transition: var(--transition); }
                .collection-tile:hover { border-color: var(--border-med); transform: translateX(4px); }
                .collection-tile-swatch { width: 5px; height: 64px; flex-shrink: 0; }
                .collection-tile-body { padding: 12px 18px; }
                .collection-tile-name { font-family: 'Cormorant Garamond', serif; font-size: 16px; font-weight: 400; font-style: italic; color: var(--text-white); margin-bottom: 4px; }
                .collection-tile-meta { font-family: 'JetBrains Mono', monospace; font-size: 9px; letter-spacing: 0.1em; color: var(--text-muted); }

                /* ── PRICING ── */
                .pricing-heading { font-family: 'Cormorant Garamond', serif; font-size: clamp(32px, 4vw, 56px); font-weight: 300; color: var(--text-white); margin: 16px 0 12px; line-height: 1.1; }
                .pricing-heading em { font-style: italic; background: var(--grad-accent); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
                .pricing-sub { font-size: 14px; color: var(--text-muted); margin-bottom: 48px; }
                .pricing-note { font-family: 'JetBrains Mono', monospace; font-size: 9px; letter-spacing: 0.15em; color: var(--text-muted); text-align: center; margin-top: 32px; text-transform: uppercase; }

                .pricing-grid {
                    display: grid;
                    grid-template-columns: repeat(1, 1fr);
                    gap: 16px;
                }
                @media (min-width: 640px) { .pricing-grid { grid-template-columns: repeat(2, 1fr); } }
                @media (min-width: 1100px) { .pricing-grid { grid-template-columns: repeat(4, 1fr); } }

                .pricing-card {
                    background: var(--bg-card);
                    border: 1px solid var(--border-dim);
                    border-radius: var(--radius-lg);
                    padding: 32px 28px;
                    display: flex; flex-direction: column;
                    gap: 0;
                    transition: var(--transition);
                    position: relative;
                    box-shadow: var(--shadow-card);
                }
                .pricing-card:hover { border-color: var(--border-med); transform: translateY(-4px); box-shadow: 0 24px 60px rgba(0,0,0,0.6), var(--shadow-glow); }

                .pricing-card-featured {
                    background: linear-gradient(160deg, rgba(232,121,160,0.08) 0%, rgba(167,139,250,0.06) 50%, rgba(201,169,110,0.05) 100%);
                    border-color: rgba(232,121,160,0.3);
                    box-shadow: 0 0 0 1px rgba(232,121,160,0.12), var(--shadow-card);
                }
                .pricing-card-featured:hover { border-color: rgba(232,121,160,0.5); box-shadow: 0 24px 60px rgba(0,0,0,0.6), 0 0 40px rgba(232,121,160,0.15); }

                .pricing-card-ppu {
                    background: rgba(167,139,250,0.03);
                    border-color: rgba(167,139,250,0.12);
                }
                .pricing-card-ppu:hover { border-color: rgba(167,139,250,0.3); }

                .pricing-featured-badge {
                    position: absolute; top: -1px; right: 24px;
                    background: var(--grad-accent);
                    color: #fff;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 8px; font-weight: 700;
                    letter-spacing: 0.18em; text-transform: uppercase;
                    padding: 5px 14px;
                    border-radius: 0 0 var(--radius-sm) var(--radius-sm);
                }

                .pricing-tier-label {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 9px; letter-spacing: 0.25em; text-transform: uppercase;
                    color: var(--text-muted); margin-bottom: 20px;
                }

                .pricing-price {
                    display: flex; align-items: baseline; gap: 4px;
                    margin-bottom: 12px;
                }
                .pricing-currency { font-family: 'Inter', sans-serif; font-size: 20px; font-weight: 500; color: var(--text-soft); line-height: 1; }
                .pricing-amount { font-family: 'Cormorant Garamond', serif; font-size: 48px; font-weight: 300; color: var(--text-soft); line-height: 1; letter-spacing: -0.02em; }
                .pricing-period { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--text-muted); }

                .pricing-desc { font-size: 12px; color: var(--text-muted); line-height: 1.6; margin-bottom: 24px; }

                .pricing-features {
                    list-style: none; padding: 0; margin: 0 0 28px;
                    display: flex; flex-direction: column; gap: 10px;
                    flex: 1;
                }
                .pricing-features li { font-size: 12px; color: var(--text-soft); display: flex; align-items: center; gap: 10px; line-height: 1.4; }
                .pricing-check { color: var(--accent-rose); font-size: 11px; flex-shrink: 0; }
                .pricing-x { color: var(--text-dim); font-size: 11px; flex-shrink: 0; }

                .pricing-btn-primary {
                    display: flex; align-items: center; justify-content: center;
                    padding: 13px 20px;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 10px; font-weight: 700;
                    letter-spacing: 0.12em; text-transform: uppercase;
                    color: #fff; background: var(--grad-accent);
                    border: none; border-radius: var(--radius-sm);
                    cursor: pointer; text-decoration: none;
                    position: relative; overflow: hidden;
                    transition: var(--transition);
                }
                .pricing-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(232,121,160,0.4); }
                .pricing-btn-primary::after { content: ''; position: absolute; top:0; left:-100%; width:60%; height:100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent); animation: shimmer 3s ease-in-out infinite; }

                .pricing-btn-ghost {
                    display: flex; align-items: center; justify-content: center;
                    padding: 13px 20px;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 10px; font-weight: 600;
                    letter-spacing: 0.12em; text-transform: uppercase;
                    color: var(--text-muted);
                    border: 1px solid var(--border-dim);
                    border-radius: var(--radius-sm);
                    background: transparent; text-decoration: none;
                    transition: var(--transition);
                }
                .pricing-btn-ghost:hover { color: var(--text-white); border-color: var(--border-bright); background: var(--bg-glass); }

                /* ── QUOTE ── */
                .quote-section { text-align: center; padding: 60px 32px; position: relative; z-index: 1; }
                .pull-quote { font-family: 'Cormorant Garamond', serif; font-size: clamp(20px, 3vw, 32px); font-weight: 300; font-style: italic; color: var(--text-soft); max-width: 640px; margin: 28px auto 16px; line-height: 1.5; }
                .pull-cite { font-family: 'JetBrains Mono', monospace; font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text-muted); }

                /* ── CTA SECTION ── */
                .cta-section { text-align: center; padding: 100px 32px 120px; position: relative; z-index: 1; }
                .cta-heading { font-family: 'Cormorant Garamond', serif; font-size: clamp(40px, 6vw, 80px); font-weight: 300; color: var(--text-white); margin-bottom: 16px; line-height: 1.05; }
                .cta-heading em { font-style: italic; background: var(--grad-accent); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
                .cta-sub { font-size: 14px; color: var(--text-muted); margin-bottom: 40px; }

                /* ── FOOTER ── */
                .site-footer { border-top: 1px solid var(--border-dim); position: relative; z-index: 1; }
                .footer-inner { max-width: 1320px; margin: 0 auto; padding: 28px 32px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; }
                .footer-brand { display: flex; align-items: center; gap: 10px; }
                .footer-links { display: flex; align-items: center; gap: 8px; font-family: 'JetBrains Mono', monospace; font-size: 9px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--text-muted); }
                .footer-links a { color: var(--text-muted); text-decoration: none; transition: color 0.2s; }
                .footer-links a:hover { color: var(--text-soft); }
                .footer-dot { color: var(--border-med); }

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
