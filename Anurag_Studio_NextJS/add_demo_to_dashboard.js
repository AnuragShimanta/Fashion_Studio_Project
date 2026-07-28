const fs = require('fs');

let indexHtml = fs.readFileSync('pages/index.js', 'utf8');

// Extract demo section
const demoSectionMatch = indexHtml.match(/\{\/\* ── LIVE DEMO ── \*\/\}([\s\S]*?)<\/section>/);
let demoSection = '';
if (demoSectionMatch) {
    demoSection = demoSectionMatch[0];
}

// Extract demo CSS
const demoCssMatch = indexHtml.match(/\/\* ── DEMO SHELL ── \*\/([\s\S]*?)(?=\<\/style\>)/);
let demoCss = '';
if (demoCssMatch) {
    demoCss = demoCssMatch[0];
}

let collections = fs.readFileSync('pages/collections.js', 'utf8');

// Fix the logo brand that was missed
collections = collections.replace(/ANURAG&apos;S STUDIO/g, 'AURA DESIGN STUDIO');

// Insert demo section at the end of <main>
if (demoSection && !collections.includes('id="demo"')) {
    // Let's add it before </main>
    collections = collections.replace('</main>', `
                {/* Ornamental Divider */}
                <div className="ornamental-divider" style={{ margin: '60px 0' }}><span>❧</span></div>
                
${demoSection}
            </main>`);
}

// Insert CSS at the end, right before </>
if (demoCss && !collections.includes('/* ── DEMO SHELL ── */')) {
    collections = collections.replace('</>', `
            <style suppressHydrationWarning>{\`
                ${demoCss}
            \`}</style>
        </>`);
}

fs.writeFileSync('pages/collections.js', collections);
console.log("Demo added to collections.js and logo fixed.");
