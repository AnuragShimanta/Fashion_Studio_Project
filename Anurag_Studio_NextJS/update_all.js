const fs = require('fs');

// 1. Update studio.js to gate the PDF export button
let studio = fs.readFileSync('pages/studio.js', 'utf8');
studio = studio.replace(
    /<button id="export-pdf-btn" className="hidden">\s*↓ &nbsp;Export Techpack\s*<\/button>/,
    `{tier !== 'free' ? (
                            <button id="export-pdf-btn" className="hidden">
                                ↓ &nbsp;Export Techpack
                            </button>
                        ) : (
                            <button id="export-pdf-btn-locked" className="hidden" style={{ opacity: 0.35, cursor: 'not-allowed' }} title="PDF Export is not available on the Free tier" onClick={() => setShowLimitModal(true)}>
                                ↓ &nbsp;Export Techpack <span style={{fontSize:'7px',marginLeft:'4px',verticalAlign:'middle'}}>🔒</span>
                            </button>
                        )}`
);
fs.writeFileSync('pages/studio.js', studio);

// 2. Update app.js to unhide the correct button
let app = fs.readFileSync('public/app.js', 'utf8');
app = app.replace(
    /exportPdfBtn\.classList\.remove\('hidden'\);/,
    `if (window.__auraUser && window.__auraUser.tier === 'free') {
        const lockedBtn = document.getElementById('export-pdf-btn-locked');
        if (lockedBtn) lockedBtn.classList.remove('hidden');
    } else {
        if (exportPdfBtn) exportPdfBtn.classList.remove('hidden');
    }`
);
fs.writeFileSync('public/app.js', app);

console.log("Done gating PDF export.");
