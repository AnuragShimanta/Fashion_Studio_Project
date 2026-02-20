import Head from 'next/head';
import Script from 'next/script';

export default function Home() {
    return (
        <>
            <Head>
                <title>{"Anurag's Design Studio — Master Auto-Generate"}</title>
                <meta name="description" content="AI-powered fashion collection generator. Generate full techpacks with narratives, outfit cards, and design prompts." />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            </Head>

            {/* Loading Overlay */}
            <div id="loading-overlay" className="hidden">
                <div className="loading-ring"></div>
                <div className="loading-steps">
                    <div className="loading-step" id="step-theme">Defining Theme<span className="loading-dots"></span></div>
                    <div className="loading-step" id="step-narrative">Drafting Narrative<span className="loading-dots"></span></div>
                    <div className="loading-step" id="step-outfits">Designing Outfits<span className="loading-dots"></span></div>
                    <div className="loading-step" id="step-render">Composing Cards<span className="loading-dots"></span></div>
                </div>
                <p className="text-[10px] text-zinc-600 mono tracking-widest uppercase mt-2">Processing collection brief</p>
            </div>

            {/* Header */}
            <header className="border-b border-zinc-900 bg-zinc-950">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-4 sm:py-6 flex justify-between items-center flex-wrap gap-3">
                    <div>
                        <h1 className="text-xl font-black tracking-tight">{"ANURAG'S DESIGN STUDIO"}</h1>
                        <p className="text-[10px] text-zinc-600 mono tracking-widest mt-1">PERSONAL ASSISTANT</p>
                    </div>
                    <button
                        id="export-pdf-btn"
                        className="hidden bg-white text-black px-6 sm:px-8 py-3 text-sm font-bold tracking-wide hover:bg-yellow-400 transition uppercase"
                    >
                        Export to PDF
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 sm:py-12">

                {/* Keyword Input */}
                <section className="mb-10 sm:mb-16">
                    <label className="block mb-3">
                        <span className="flex items-center gap-0">
                            <span className="text-[10px] text-zinc-500 mono tracking-widest uppercase">Enter Keywords</span>
                            <button className="keyword-info-btn" id="keyword-info" tabIndex={-1} type="button" aria-label="Keyword help">
                                i
                                <div className="keyword-tooltip">
                                    <div className="keyword-tooltip-title">What to enter</div>
                                    <div className="keyword-tooltip-item"><strong>Festival / Occasion</strong> — Eid, Diwali, Holi, Christmas</div>
                                    <div className="keyword-tooltip-item"><strong>Aesthetic / Style</strong> — Gothic, Cyberpunk, Minimalist, Y2K</div>
                                    <div className="keyword-tooltip-item"><strong>Season / Nature</strong> — Monsoon, Arctic, Desert Bloom</div>
                                    <div className="keyword-tooltip-item"><strong>Culture / Era</strong> — Heritage, Victorian, Urban Decay</div>
                                    <div className="keyword-tooltip-item"><strong>Mood / Theme</strong> — Dark Romance, Solarpunk, Brutalist</div>
                                </div>
                            </button>
                        </span>
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <input
                            type="text"
                            id="keyword-input"
                            placeholder="e.g., Gothic Monsoon, Cyberpunk Heritage, Arctic Decay..."
                            className="flex-1 bg-zinc-900 border border-zinc-800 px-5 py-4 text-sm focus:outline-none focus:border-zinc-700 transition"
                        />
                        <button
                            id="magic-btn"
                            className="w-full sm:w-auto bg-white text-black px-8 sm:px-16 py-4 text-sm font-bold tracking-wide hover:bg-yellow-400 transition uppercase"
                        >
                            Generate Collection
                        </button>
                    </div>
                    <p id="keyword-error" className="hidden text-[10px] text-red-400 mono tracking-wide mt-3">
                        Please enter a keyword or mood to generate a collection.
                    </p>
                </section>

                {/* Generation error banner */}
                <div id="generation-error" className="hidden mb-8 border border-amber-800 bg-amber-950 px-4 sm:px-5 py-3 flex items-center justify-between">
                    <p className="text-[11px] text-amber-400 mono tracking-wide" id="generation-error-text">
                        AI generation unavailable — showing offline content.
                    </p>
                    <button id="dismiss-generation-error" className="text-amber-600 hover:text-amber-300 text-lg leading-none ml-4">&times;</button>
                </div>

                {/* Results Container */}
                <div id="results" className="hidden">

                    {/* Theme Name */}
                    <section className="mb-8">
                        <label className="block mb-2">
                            <span className="text-[10px] text-zinc-500 mono tracking-widest uppercase">Theme Name</span>
                        </label>
                        <input
                            type="text"
                            id="theme-name"
                            className="w-full bg-zinc-900 border border-zinc-800 px-4 sm:px-5 py-4 text-2xl sm:text-3xl font-black tracking-tight focus:outline-none focus:border-zinc-700 transition"
                        />
                    </section>

                    {/* Deep Story */}
                    <section className="mb-10 sm:mb-16">
                        <h3 className="text-[10px] text-zinc-500 mono tracking-widest uppercase mb-4">Deep Story (400 Words)</h3>
                        <div className="bg-zinc-900 border border-zinc-800 p-4 sm:p-6 space-y-4 sm:space-y-6">
                            <div>
                                <label className="block mb-2">
                                    <span className="text-xs font-bold text-zinc-400">I. The Atmosphere</span>
                                </label>
                                <textarea
                                    id="atmosphere"
                                    rows={4}
                                    className="w-full bg-black border border-zinc-700 px-4 py-3 text-sm text-zinc-300 leading-relaxed focus:outline-none focus:border-zinc-600 resize-none"
                                />
                            </div>
                            <div>
                                <label className="block mb-2">
                                    <span className="text-xs font-bold text-zinc-400">II. The Protagonist</span>
                                </label>
                                <textarea
                                    id="protagonist"
                                    rows={4}
                                    className="w-full bg-black border border-zinc-700 px-4 py-3 text-sm text-zinc-300 leading-relaxed focus:outline-none focus:border-zinc-600 resize-none"
                                />
                            </div>
                            <div>
                                <label className="block mb-2">
                                    <span className="text-xs font-bold text-zinc-400">III. The Design Philosophy</span>
                                </label>
                                <textarea
                                    id="philosophy"
                                    rows={4}
                                    className="w-full bg-black border border-zinc-700 px-4 py-3 text-sm text-zinc-300 leading-relaxed focus:outline-none focus:border-zinc-600 resize-none"
                                />
                            </div>
                        </div>
                    </section>

                    {/* 6 Technical Cards */}
                    <section>
                        <h3 className="text-[10px] text-zinc-500 mono tracking-widest uppercase mb-6 sm:mb-8">6 Technical Cards</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6" id="outfit-grid">
                            {/* Cards generated by app.js */}
                        </div>
                    </section>

                </div>
            </main>

            {/* Prompt Modal */}
            <div id="prompt-modal" className="hidden fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
                <div className="bg-zinc-900 border border-zinc-800 p-5 sm:p-8 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                    <div className="flex justify-between items-center mb-5 sm:mb-6">
                        <h3 className="text-base sm:text-lg font-bold">Sketch Prompts</h3>
                        <button id="close-prompt-modal" className="text-zinc-500 hover:text-white text-2xl">&times;</button>
                    </div>

                    {/* View Mode Toggle */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-6 pb-6 border-b border-zinc-800">
                        <span className="text-xs text-zinc-500 mono tracking-widest uppercase">View Mode:</span>
                        <div className="flex flex-wrap justify-center gap-2">
                            <button id="toggle-illustration" className="view-toggle active px-4 sm:px-6 py-2 text-xs font-bold tracking-wide transition uppercase">
                                Color Flat (Croquis)
                            </button>
                            <button id="toggle-technical" className="view-toggle px-4 sm:px-6 py-2 text-xs font-bold tracking-wide transition uppercase">
                                BW Flat
                            </button>
                            <button id="toggle-pattern" className="view-toggle px-4 sm:px-6 py-2 text-xs font-bold tracking-wide transition uppercase">
                                Pattern Map
                            </button>
                        </div>
                    </div>

                    {/* Illustration Prompt */}
                    <div id="illustration-prompt" className="prompt-section">
                        <h4 className="text-xs text-zinc-500 mono tracking-widest uppercase mb-3 text-center">Prompt A: Color Flat (Croquis)</h4>
                        <div className="bg-black border border-zinc-700 p-4 sm:p-6 mb-4">
                            <p id="illustration-text" className="text-sm text-zinc-300 leading-relaxed mono whitespace-pre-wrap"></p>
                        </div>
                        <button id="copy-illustration" className="w-full bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-3 text-xs font-bold tracking-wide transition uppercase mb-6">
                            Copy Color (Croquis) Prompt
                        </button>
                    </div>

                    {/* Technical Prompt */}
                    <div id="technical-prompt" className="prompt-section hidden">
                        <h4 className="text-xs text-zinc-500 mono tracking-widest uppercase mb-3 text-center">Prompt B: Technical B&amp;W Flat</h4>
                        <div className="bg-black border border-zinc-700 p-4 sm:p-6 mb-4">
                            <p id="technical-text" className="text-sm text-zinc-300 leading-relaxed mono whitespace-pre-wrap"></p>
                        </div>
                        <button id="copy-technical" className="w-full bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-3 text-xs font-bold tracking-wide transition uppercase mb-6">
                            Copy B&amp;W Flat Prompt
                        </button>
                    </div>

                    {/* Pattern Map Prompt */}
                    <div id="pattern-prompt" className="prompt-section hidden">
                        <h4 className="text-xs text-zinc-500 mono tracking-widest uppercase mb-3 text-center">Prompt C: 2D Pattern Map</h4>
                        <div className="bg-black border border-zinc-700 p-4 sm:p-6 mb-4">
                            <p id="pattern-text" className="text-sm text-zinc-300 leading-relaxed mono whitespace-pre-wrap"></p>
                        </div>
                        <button id="copy-pattern" className="w-full bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-3 text-xs font-bold tracking-wide transition uppercase mb-6">
                            Copy Pattern Prompt
                        </button>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-4 border-t border-zinc-800">
                        <button id="copy-both" className="flex-1 bg-white text-black px-6 py-3 text-sm font-bold tracking-wide hover:bg-yellow-400 transition uppercase">
                            Copy All 3 Prompts
                        </button>
                        <button id="close-prompt" className="px-6 py-3 text-sm text-zinc-400 hover:text-white transition uppercase">
                            Dismiss
                        </button>
                    </div>
                </div>
            </div>

            {/* Export Gate Modal */}
            <div
                id="export-modal"
                className="hidden fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
                style={{ backdropFilter: 'blur(8px)' }}
            >
                <div className="bg-zinc-950 border border-zinc-800 p-6 sm:p-10 max-w-md w-full">
                    <div className="mb-6 sm:mb-8">
                        <p className="text-[10px] text-zinc-600 mono tracking-widest uppercase mb-2">Step 1 of 1</p>
                        <h2 className="text-xl font-black tracking-tight">Download Your Techpack</h2>
                        <p className="text-xs text-zinc-500 mt-2 leading-relaxed">Enter your details to generate and save your PDF. Your information is stored securely.</p>
                    </div>

                    <div className="space-y-4" id="export-form">
                        {/* Name */}
                        <div>
                            <label className="block mb-1">
                                <span className="text-[10px] text-zinc-500 mono tracking-widest uppercase">Full Name</span>
                            </label>
                            <input
                                type="text"
                                id="export-name"
                                placeholder="Your full name"
                                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm focus:outline-none focus:border-zinc-600 transition"
                                autoComplete="name"
                            />
                            <p className="export-field-error text-[10px] text-red-400 mt-1 hidden" id="export-name-error"></p>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block mb-1">
                                <span className="text-[10px] text-zinc-500 mono tracking-widest uppercase">Email Address</span>
                            </label>
                            <input
                                type="email"
                                id="export-email"
                                placeholder="you@example.com"
                                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm focus:outline-none focus:border-zinc-600 transition"
                                autoComplete="email"
                            />
                            <p className="export-field-error text-[10px] text-red-400 mt-1 hidden" id="export-email-error"></p>
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block mb-1">
                                <span className="text-[10px] text-zinc-500 mono tracking-widest uppercase">Phone Number</span>
                            </label>
                            <input
                                type="tel"
                                id="export-phone"
                                placeholder="+880 1700 000000"
                                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm focus:outline-none focus:border-zinc-600 transition"
                                autoComplete="tel"
                            />
                            <p className="export-field-error text-[10px] text-red-400 mt-1 hidden" id="export-phone-error"></p>
                        </div>

                        {/* Global error */}
                        <div id="export-global-error" className="hidden bg-red-950 border border-red-800 px-4 py-3">
                            <p className="text-xs text-red-400" id="export-global-error-text"></p>
                        </div>
                    </div>

                    <div className="flex gap-3 mt-6 sm:mt-8">
                        <button
                            id="export-submit-btn"
                            className="flex-1 bg-white text-black px-6 py-4 text-xs font-bold tracking-widest uppercase hover:bg-yellow-400 transition"
                        >
                            Generate PDF
                        </button>
                        <button
                            id="export-cancel-btn"
                            className="px-6 py-4 text-xs text-zinc-500 hover:text-white transition uppercase tracking-wide"
                        >
                            Cancel
                        </button>
                    </div>

                    <p className="text-[10px] text-zinc-700 mt-4 text-center mono">Your data is stored securely and never shared.</p>
                </div>
            </div>

            {/* Load app.js AFTER the DOM is ready */}
            <Script src="/app.js" strategy="afterInteractive" />
        </>
    );
}
