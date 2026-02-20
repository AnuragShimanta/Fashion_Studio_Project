// ANURAG'S DESIGN STUDIO - PERSONAL ASSISTANT

const keywordInput = document.getElementById('keyword-input');
const magicBtn = document.getElementById('magic-btn');
const resultsContainer = document.getElementById('results');

// Editable fields
const themeNameInput = document.getElementById('theme-name');
const atmosphereInput = document.getElementById('atmosphere');
const protagonistInput = document.getElementById('protagonist');
const philosophyInput = document.getElementById('philosophy');

// Outfit grid
const outfitGrid = document.getElementById('outfit-grid');

// Prompt modal
const promptModal = document.getElementById('prompt-modal');
const illustrationText = document.getElementById('illustration-text');
const technicalText = document.getElementById('technical-text');
const patternText = document.getElementById('pattern-text');
const illustrationPromptSection = document.getElementById('illustration-prompt');
const technicalPromptSection = document.getElementById('technical-prompt');
const patternPromptSection = document.getElementById('pattern-prompt');
const toggleIllustrationBtn = document.getElementById('toggle-illustration');
const toggleTechnicalBtn = document.getElementById('toggle-technical');
const togglePatternBtn = document.getElementById('toggle-pattern');
const closePromptModalBtn = document.getElementById('close-prompt-modal');
const closePromptBtn = document.getElementById('close-prompt');
const copyIllustrationBtn = document.getElementById('copy-illustration');
const copyTechnicalBtn = document.getElementById('copy-technical');
const copyPatternBtn = document.getElementById('copy-pattern');
const copyBothBtn = document.getElementById('copy-both');

// Export button
const exportPdfBtn = document.getElementById('export-pdf-btn');

// AbortController — cancels in-flight generation if user clicks again
let currentAbortController = null;

// Inline error elements
const keywordError = document.getElementById('keyword-error');
const generationError = document.getElementById('generation-error');
const generationErrorText = document.getElementById('generation-error-text');
const dismissGenerationError = document.getElementById('dismiss-generation-error');

dismissGenerationError.addEventListener('click', () => {
    generationError.classList.add('hidden');
});

function showKeywordError() {
    keywordError.classList.remove('hidden');
    keywordInput.classList.add('border-red-700');
}

function hideKeywordError() {
    keywordError.classList.add('hidden');
    keywordInput.classList.remove('border-red-700');
}

function showGenerationError(msg) {
    generationErrorText.textContent = msg || 'AI generation unavailable — showing offline content.';
    generationError.classList.remove('hidden');
}

keywordInput.addEventListener('input', hideKeywordError);

// Collection data
let currentCollection = {
    themeName: '',
    narrative: { atmosphere: '', protagonist: '', philosophy: '' },
    outfits: []
};

// Listeners for editable header fields — registered once at startup
themeNameInput.addEventListener('input', (e) => {
    currentCollection.themeName = e.target.value;
});
atmosphereInput.addEventListener('input', (e) => {
    currentCollection.narrative.atmosphere = e.target.value;
});
protagonistInput.addEventListener('input', (e) => {
    currentCollection.narrative.protagonist = e.target.value;
});
philosophyInput.addEventListener('input', (e) => {
    currentCollection.narrative.philosophy = e.target.value;
});

// Detects the primary aesthetic from keywords — used by fallback generators
function detectAesthetic(keywords) {
    const w = keywords.toLowerCase();
    if (w.includes('gothic')) return 'gothic';
    if (w.includes('cyber') || w.includes('tech') || w.includes('digital')) return 'cyber';
    if (w.includes('arctic') || w.includes('ice')) return 'arctic';
    return 'default';
}

// Auto-theme name generator — keyword-resonant
function generateThemeName(keywords) {
    const words = keywords.toLowerCase().trim();

    // --- Festivals & Religious Occasions ---
    if (/\beid\b|eid[- ]?(ul|al|el)[- ]?(fitr|adha|zuha)|bakra eid|eid mubarak/i.test(words)) {
        const eidThemes = ['Eid Luminance', 'Crescent & Gold', 'Eid Radiance', 'Baaz-e-Eid', 'The Eid Collection', 'Nur-e-Eid'];
        return eidThemes[Math.floor(Math.random() * eidThemes.length)];
    }
    if (/\bramadan\b|ramzan/i.test(words)) {
        const themes = ['Ramadan Reverie', 'Moonlit Suhoor', 'Sacred Thirty', 'Ramadan Iftar Silk'];
        return themes[Math.floor(Math.random() * themes.length)];
    }
    if (/\bdiwali\b|deepawali/i.test(words)) {
        const themes = ['Festival of Lights', 'Diwali Glow', 'Lakshmi Luxe', 'Deepak Heritage'];
        return themes[Math.floor(Math.random() * themes.length)];
    }
    if (/\bholi\b/i.test(words)) {
        const themes = ['Holi Spectrum', 'Rang Mahal', 'Festival of Colour', 'Spring Riot'];
        return themes[Math.floor(Math.random() * themes.length)];
    }
    if (/\bchristmas\b|\bxmas\b|\byule\b/i.test(words)) {
        const themes = ['Winter Luxe', 'Velvet December', 'The Yule Edit', 'Midnight Christmas'];
        return themes[Math.floor(Math.random() * themes.length)];
    }
    if (/\bdurga puja\b|\bnavratri\b|\bdurga\b/i.test(words)) {
        const themes = ['Navratri Nauvari', 'Shakti Silhouette', 'Durga Canvas'];
        return themes[Math.floor(Math.random() * themes.length)];
    }
    if (/\bwedding\b|\bbridal\b|\bbride\b/i.test(words)) {
        const themes = ['Bridal Chronicle', 'Wedding Reverie', 'The Trousseau Edit', 'Nuptial Luxe'];
        return themes[Math.floor(Math.random() * themes.length)];
    }
    if (/\bhalloween\b/i.test(words)) {
        const themes = ['Devil\'s Own', 'Hallowed Darkness', 'October Ritual', 'Phantom Harvest'];
        return themes[Math.floor(Math.random() * themes.length)];
    }

    // --- Aesthetics & Style ---
    if (words.includes('gothic')) {
        if (words.includes('monsoon') || words.includes('rain')) return 'Gothic Monsoon';
        if (words.includes('cyber') || words.includes('tech')) return 'Gothic Cipher';
        return 'Gothic Renaissance';
    }
    if (words.includes('cyber') || words.includes('tech') || words.includes('digital')) {
        if (words.includes('heritage')) return 'Cyberpunk Heritage';
        if (words.includes('rain') || words.includes('monsoon')) return 'Digital Monsoon';
        return 'Digital Folklore';
    }
    if (words.includes('y2k') || words.includes('y2 k')) {
        return 'Y2K Revival';
    }
    if (words.includes('minimalist') || words.includes('minimal')) {
        return 'Minimalist Doctrine';
    }
    if (words.includes('streetwear') || words.includes('street wear')) {
        return 'Street Manifesto';
    }
    if (words.includes('solarpunk') || words.includes('solar punk')) {
        return 'Solarpunk Horizon';
    }
    if (words.includes('dark romance') || words.includes('dark romantic')) {
        return 'Dark Romance';
    }
    if (words.includes('brutalist') || words.includes('brutalism')) {
        return 'Brutalist Axiom';
    }

    // --- Nature & Season ---
    if (words.includes('arctic') || words.includes('ice') || words.includes('snow')) {
        if (words.includes('decay')) return 'Arctic Decay';
        if (words.includes('minimal')) return 'Arctic Minimalism';
        return 'Arctic Odyssey';
    }
    if (words.includes('monsoon') || words.includes('rain')) {
        return 'Monsoon Reverie';
    }
    if (words.includes('desert') || words.includes('sahara') || words.includes('dune')) {
        return 'Desert Bloom';
    }
    if (words.includes('forest') || words.includes('jungle') || words.includes('botanical')) {
        return 'Forest Codex';
    }

    // --- Culture & Era ---
    if (words.includes('vintage') || words.includes('heritage')) {
        return 'Vintage Heritage';
    }
    if (words.includes('urban') || words.includes('street') || words.includes('decay')) {
        return 'Urban Decay';
    }
    if (words.includes('victorian')) {
        return 'Victorian Reverie';
    }
    if (words.includes('mughal') || words.includes('mugal')) {
        return 'Mughal Luxe';
    }

    // --- Keyword-derived fallback (uses actual keyword words) ---
    const raw = keywords.trim();
    const capWords = raw.split(/\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
    if (capWords.length === 1) {
        const suffixes = ['Reverie', 'Manifesto', 'Chronicle', 'Doctrine', 'Horizon', 'Odyssey', 'Edit', 'Archive'];
        return `${capWords[0]} ${suffixes[Math.floor(Math.random() * suffixes.length)]}`;
    }
    if (capWords.length >= 2) {
        return capWords.slice(0, 2).join(' ');
    }
    return `${capWords[0]} Collection`;
}

// Deep story generator - AI-powered with Gemini API
async function generateNarrative(keywords, signal) {
    try {
        // Call backend API to generate narrative
        const response = await fetch('/api/generate-narrative', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ keywords }),
            signal
        });

        if (!response.ok) {
            throw new Error('API request failed');
        }

        const narrative = await response.json();
        return narrative;

    } catch (error) {
        console.error('Error calling Gemini API:', error);

        // Fallback to hardcoded narratives if API fails
        return generateFallbackNarrative(keywords);
    }
}

// Fallback narrative generator (used if API fails) — also returns themeName
function generateFallbackNarrative(keywords) {
    const themeName = generateThemeName(keywords);
    const aesthetic = detectAesthetic(keywords);

    if (aesthetic === 'gothic') {
        const variations = [
            {
                atmosphere: "Think midnight cathedrals, rain-soaked cobblestones, the way shadows fall across old stone. Gothic has always lived in that sweet spot between beautiful and dark—ornate churches slowly crumbling, religious symbols turned into something personal. This collection comes from those in-between moments. Victorian mourning clothes meet modern streetwear. Corsets made with technical fabrics. Religious imagery as armor. It's all about contradiction: delicate lace next to heavy leather, flowing shapes with industrial zippers, romantic draping with actual pockets you can use.",
                protagonist: "For people caught between worlds. The lit major who DJs on weekends. The architect obsessed with Gothic ruins. The cellist who makes electronic music. They need clothes that work for both sides—nice enough for gallery openings, tough enough for 3am adventures. They get that darkness isn't negative, it's depth. They wear black to make a statement, not to hide. These are people who know the best style comes from tension, from mixing things that shouldn't work but do.",
                philosophy: "Gothic architecture is the blueprint here. Those cathedrals used arches and buttresses to reach impossible heights—we're doing the same with modern construction. Corsetry for structure, not restriction. Internal boning that shapes but lets you move. Draping that's calculated, not random. Bias cuts and seams placed exactly where they need to be. The colors go beyond black: deep burgundy like dried blood, midnight purple like bruises, silver-gray like tarnished metal, bone white like old marble. Hardware is ornate on purpose—elaborate closures that reference church details, Victorian jewelry, medieval armor. Every piece says: beauty that knows darkness, strength that's okay with vulnerability, modern design that respects history."
            },
            {
                atmosphere: "Old graveyards at twilight. Stained glass casting colored shadows. The smell of old books and candle wax. Gothic isn't just an aesthetic—it's a feeling. That pull toward the romantic and the macabre at the same time. Velvet curtains in abandoned theaters. Iron gates with intricate patterns. This collection lives in that space where history meets rebellion, where formal meets subversive. Think Victorian silhouettes cut from modern materials. Religious iconography reimagined as personal symbols. Darkness as a choice, not a phase.",
                protagonist: "For the night people. The ones who feel most alive after sunset. Museum curators who moonlight in bands. Writers who work in coffee shops but dream in Gothic novels. Artists who find inspiration in decay. They need versatility—something that works for day jobs but transforms for night life. They understand that wearing black isn't about being sad, it's about being serious. About depth over superficiality. They're drawn to complexity, to things with history and weight.",
                philosophy: "Structure is everything. Like Gothic cathedrals that seem to defy gravity, these pieces use modern engineering to create impossible shapes. Corsets that sculpt without constricting. Draping that flows but never sags. Every seam serves a purpose. Colors range from pure black to deep wine, from charcoal to ivory. Hardware tells stories—crosses, chains, elaborate clasps that could be jewelry. Fabrics mix eras: medieval brocade with technical mesh, Victorian lace with waterproof coating. The goal isn't costume, it's transformation."
            },
            {
                atmosphere: "Candlelit corridors. Rain against leaded windows. The echo of footsteps in empty halls. Gothic beauty comes from contrast—light and shadow, sacred and profane, delicate and strong. This collection draws from that tension. Imagine church architecture translated into clothing. Flying buttresses become structured shoulders. Pointed arches inspire necklines. Rose windows inform lace patterns. It's about taking something ancient and making it urgent, relevant, wearable.",
                protagonist: "For people who read poetry and code in equal measure. Who appreciate both classical music and industrial noise. Who see beauty in ruins and potential in decay. They move between worlds—corporate by day, creative by night. They need clothes that don't force them to choose. Pieces sophisticated enough for professional settings but interesting enough for underground venues. They're tired of choosing between looking serious and looking interesting.",
                philosophy: "Every detail is intentional. Silhouettes reference historical garments but use contemporary construction. Boning creates structure. Draping adds movement. Asymmetry keeps things modern. The palette is rich: blacks that range from pure to faded, burgundies from bright to dried, purples from royal to bruised. Metallics add flash—tarnished silver, aged gold. Hardware is statement-making: oversized zippers, decorative chains, elaborate closures. Fabrics layer: sheer over opaque, soft over structured, matte over shine."
            }
        ];
        return { themeName, ...variations[Math.floor(Math.random() * variations.length)] };
    } else if (aesthetic === 'cyber') {
        const variations = [
            {
                atmosphere: "The city never sleeps, and neither does the rain. Neon signs flicker on wet concrete, turning puddles into liquid mirrors. Holographic ads bleed into the mist. The air hums with data, punctuated by rain hitting metal. This is the city at 3am—no facades, just raw infrastructure. Physical and digital blur together. Street-level tech vendors next to corporate towers. Encrypted messages in plain sight. Clothes that protect from surveillance and weather.",
                protagonist: "For digital natives living in multiple realities at once. Coders who know information is the real currency. Couriers who ghost through cities on algorithm-optimized routes. Activists using tech as resistance. They need clothes that work everywhere—client meetings, all-night coding sessions, street-level protests. In the information age, what you wear is your first defense against being tracked, profiled, categorized. Pockets positioned for quick device access. Materials that shed rain but breathe. Reflective details that help you be seen when you want, disrupt facial recognition when you don't.",
                philosophy: "Function drives every decision. Oversized fits allow layering and airflow for urban navigation. Water-resistant fabrics work in any weather. Reflective elements mess with automated tracking systems. Colors pulled from night cityscapes: electric cyan from neon in puddles, deep black from unlit corners, acid green from emergency exits, chrome silver from rain-slicked metal. Technical materials borrowed from outdoor gear but styled for streets. Modular pockets that adapt. Adjustable elements for different contexts. This isn't costume—it's armor for the information age."
            },
            {
                atmosphere: "Neon bleeds into fog. Data streams visualized as light. The city is a circuit board when seen from above—glowing lines connecting nodes of activity. Down here it's different. Wet pavement reflects a thousand screens. Holographic billboards flicker and glitch. The boundary between physical and digital dissolved years ago. Now it's all just reality, layered and augmented. Clothing needs to work in both dimensions—functional in meat space, disruptive in digital.",
                protagonist: "For people who live online and offline simultaneously. Developers who code by day, explore by night. Streamers who need to look good on camera and in person. Urban explorers documenting forgotten infrastructure. They need gear that performs—waterproof but breathable, visible but not trackable, professional but not boring. They understand privacy is a feature, not a luxury. They want pockets for devices, loops for cables, materials that don't show up weird on camera.",
                philosophy: "Tech aesthetic without tech bro energy. Oversized silhouettes for movement and layering. Waterproof zippers and sealed seams. Reflective strips that photograph well but disrupt facial recognition. Colors from the digital palette: cyan, magenta, acid green, pure black, chrome. Modular design—pockets that zip off, hoods that pack away, sleeves that convert. Hardware is functional: magnetic closures, adjustable straps, reinforced stress points. This is what happens when streetwear meets tactical gear meets digital culture."
            },
            {
                atmosphere: "Rain-slicked streets reflecting neon. The hum of servers in basement data centers. Encrypted messages passing through the air invisibly. The city at night is honest—no corporate polish, just infrastructure and hustle. Tech vendors selling bootleg hardware. Couriers moving packages that don't officially exist. The digital underground made physical. Clothing here isn't fashion, it's equipment. Protection from weather, surveillance, and the gaze of authority.",
                protagonist: "For the ones who slip between the cracks. Hackers, couriers, fixers, makers. People who understand that in the information economy, anonymity is power. They need clothes that don't stand out but don't blend in either. That work in rain and shine. That have pockets in the right places for devices, tools, whatever needs carrying. They're not trying to look cool—they're trying to work efficiently. But efficiency has its own aesthetic.",
                philosophy: "Form follows function, but function can be beautiful. Water-resistant materials that breathe. Pockets positioned for actual use, not decoration. Reflective elements for visibility and disruption. Colors that work in low light: blacks, grays, with hits of electric color for accent. Adjustable everything—straps, cuffs, hems, hoods. Modular construction so pieces adapt to different needs. Hardware that works: YKK zippers, reinforced stitching, bartacked stress points. No logos, no branding, just performance."
            }
        ];
        return { themeName, ...variations[Math.floor(Math.random() * variations.length)] };
    } else if (aesthetic === 'arctic') {
        return {
            themeName,
            atmosphere: "Endless white where sky meets ice with no clear line between them. Arctic design is about reduction—what's left when you strip away everything unnecessary. In places where survival depends on efficiency, where every gram matters, where being seen can save your life, design becomes purely functional. But there's beauty in that—the beauty of perfect adaptation, of form and function becoming one. This collection pulls from that: minimalism as survival strategy, white as presence of light (not absence of color), simplicity as refinement.",
            protagonist: "For people who value clarity over complexity. Minimalists who know less really is more. Designers who spend weeks on a single detail. Travelers who fit their whole wardrobe in a carry-on because every piece does multiple jobs. They don't need loud clothes—they need pieces that perform flawlessly, work in different situations, get better with use. They get that real luxury isn't excess, it's quality so good it becomes invisible. They want clothes that disappear into their lives, become extensions of their bodies, require no thought because they just work.",
            philosophy: "Reduction to essence. Every element must justify existing through function, form, or both. Silhouettes are clean but not simple—each line is considered, each seam has a purpose. Materials chosen for performance: insulation without bulk, water resistance without stiffness, durability without weight. Colors deliberately restrained: whites that reflect light, grays for neutrality, blacks that absorb heat. But within that restriction is infinite variation—fresh snow white versus aged ice, morning fog gray versus evening shadow. Hardware is minimal but precise: hidden closures, adjustable elements that lock tight, details that reveal themselves only in use. Design that respects intelligence, trusts you to appreciate subtlety, knows the most powerful statements are often the quietest."
        };
    } else {
        return {
            themeName,
            atmosphere: `The concept comes from ${keywords}—a space where traditional boundaries dissolve and new possibilities open up. Think textures, light, and forms creating unexpected conversations. Materials speaking languages beyond conventional categories. This is considered design territory, where every element serves aesthetic and functional purposes. Intentional without being rigid, structured but allowing spontaneity, systems that create rather than constrain.`,
            protagonist: "For modern people who move between different worlds with ease. They value versatility without losing identity. They know real style isn't about trends—it's building personal aesthetics that outlast seasons. They want clothes that work as hard as they do, moving seamlessly between different environments and needs. Not interested in loud announcements—they prefer pieces that reveal quality through details, construction, and how they age.",
            philosophy: `Design philosophy uses ${keywords} as guides, not rules. Every silhouette refined through multiple iterations, balancing contemporary proportions with timeless construction. Materials chosen for performance and how they develop character over time. Color palette deliberately restrained for maximum versatility while keeping strong visual identity. Details considered but not overdone—each element earns its place through function or form, ideally both. Design that respects tradition and innovation, values heritage without being limited by it.`
        };
    }
}

// Dress name generator
function generateDressName(index, theme) {
    const names = {
        'gothic monsoon': ['The Mourning Veil', 'The Cathedral Shroud', 'The Requiem Dress', 'The Vesper Gown', 'The Nocturne Tunic', 'The Eclipse Mantle'],
        'gothic cipher': ['The Cipher Vestment', 'The Crypt Dress', 'The Raven Gown', 'The Shadow Tunic', 'The Obsidian Mantle', 'The Void Shroud'],
        'digital monsoon': ['The Pixel Rain Dress', 'The Data Stream Gown', 'The Neon Veil', 'The Circuit Tunic', 'The Hologram Mantle', 'The Glitch Shroud'],
        'cyberpunk heritage': ['The Cyber Relic', 'The Tech Archive', 'The Digital Legacy', 'The Code Heritage', 'The Matrix Chronicle', 'The Byte Epoch'],
        'arctic decay': ['The Frost Ruin', 'The Ice Fragment', 'The Snow Erosion', 'The Glacier Decay', 'The Tundra Remnant', 'The Winter Vestige'],
        'arctic minimalism': ['The Pure Form', 'The Essential Line', 'The Minimal Silhouette', 'The Reduced Structure', 'The Clean Geometry', 'The Simple Truth'],
        'vintage heritage': ['The Archive Dress', 'The Chronicle Gown', 'The Heritage Tunic', 'The Legacy Mantle', 'The Epoch Vestment', 'The Relic Shroud'],
        'urban decay': ['The Ruin Dress', 'The Fragment Gown', 'The Erosion Tunic', 'The Patina Mantle', 'The Oxide Vestment', 'The Decay Shroud']
    };

    const themeLower = theme.toLowerCase();
    const dressNames = names[themeLower] || [
        'The Signature Dress', 'The Essential Gown', 'The Core Tunic', 'The Foundation Mantle', 'The Primary Vestment', 'The Central Shroud'
    ];

    return dressNames[index] || `Dress ${index + 1}`;
}

// Generate 6 outfits - AI-powered with Gemini API
async function generateOutfits(keywords, themeName, signal) {
    try {
        // Call backend API to generate outfits
        const response = await fetch('/api/generate-outfits', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ keywords, themeName, count: 6 }),
            signal
        });

        if (!response.ok) {
            throw new Error('API request failed');
        }

        const outfits = await response.json();

        // Transform API response to match expected format
        return outfits.map(outfit => {
            return {
                name: outfit.name,
                silhouette: outfit.silhouette,
                color: {
                    name: outfit.color.name,
                    hex: outfit.color.hex || '#0a0a0a',
                    tcx: outfit.color.tcx || '19-0303 TCX'
                },
                fabric: outfit.fabric,
                gsm: outfit.weight || outfit.gsm || '350 GSM',
                hardware: outfit.hardware
            };
        });

    } catch (error) {
        console.error('Error calling outfit generation API:', error);

        // Fallback to hardcoded outfits if API fails
        return generateFallbackOutfits(keywords, themeName);
    }
}


// Fallback outfit generator (used if API fails)
function generateFallbackOutfits(keywords, themeName) {
    const aesthetic = detectAesthetic(keywords);
    const outfits = [];

    const silhouettes = [
        'Oversized A-line with ventilation mesh panels and adjustable drawcords at waist',
        'Tapered fit with articulated construction and reinforced stress points throughout',
        'Boxy silhouette with dropped shoulders, extended back hem, and side slits',
        'Fluid drape with asymmetrical hem, hidden side closures, and bias-cut panels',
        'Structured fit with reinforced shoulder panels, modular pocket system, and internal boning',
        'Relaxed cut with adjustable cuff elements, convertible collar, and removable belt'
    ];

    let colors, fabrics, gsms, hardware;

    if (aesthetic === 'gothic') {
        colors = [
            { name: 'Midnight Black', hex: '#0a0a0a', tcx: '19-0303 TCX' },
            { name: 'Blood Burgundy', hex: '#7f1d1d', tcx: '19-1525 TCX' },
            { name: 'Bruise Purple', hex: '#581c87', tcx: '19-3540 TCX' },
            { name: 'Tarnished Silver', hex: '#71717a', tcx: '17-4405 TCX' },
            { name: 'Bone White', hex: '#e7e5e4', tcx: '11-0602 TCX' },
            { name: 'Shadow Gray', hex: '#27272a', tcx: '19-0201 TCX' }
        ];
        fabrics = ['Heavy Velvet', 'Silk Taffeta', 'Brocade Jacquard', 'Lace Overlay', 'Leather with Suede Backing', 'Structured Organza'];
        gsms = ['420 GSM', '280 GSM', '380 GSM', '180 GSM', '650 GSM', '220 GSM'];
        hardware = ['Ornate Silver Closures', 'Victorian-style Buttons', 'Corset Boning', 'Decorative Chains', 'Gothic Cross Details', 'Filigree Clasps'];
    } else if (aesthetic === 'cyber') {
        colors = [
            { name: 'Neon Cyan', hex: '#00ffff', tcx: '16-4535 TCX' },
            { name: 'Deep Black', hex: '#0a0a0a', tcx: '19-0303 TCX' },
            { name: 'Electric Purple', hex: '#a855f7', tcx: '18-3838 TCX' },
            { name: 'Chrome Silver', hex: '#c0c0c0', tcx: '14-4102 TCX' },
            { name: 'Acid Green', hex: '#10b981', tcx: '15-5534 TCX' },
            { name: 'Storm Gray', hex: '#4a5568', tcx: '17-3914 TCX' }
        ];
        fabrics = ['Gore-Tex Nylon', 'Ripstop Polyester', 'Technical Mesh', 'Iridescent Coating', 'Waterproof Membrane', 'Reflective Fabric'];
        gsms = ['320 GSM', '280 GSM', '200 GSM', '350 GSM', '300 GSM', '290 GSM'];
        hardware = ['YKK AquaGuard Zippers', '3M Reflective Tape', 'LED Strip Integration', 'Waterproof Snaps', 'Adjustable Tech Straps', 'RFID Blocking Pockets'];
    } else if (aesthetic === 'arctic') {
        colors = [
            { name: 'Pure White', hex: '#ffffff', tcx: '11-0601 TCX' },
            { name: 'Ice Blue', hex: '#dbeafe', tcx: '12-4306 TCX' },
            { name: 'Fog Gray', hex: '#d1d5db', tcx: '14-4102 TCX' },
            { name: 'Snow White', hex: '#f8fafc', tcx: '11-0602 TCX' },
            { name: 'Frost Silver', hex: '#e5e7eb', tcx: '12-4306 TCX' },
            { name: 'Glacier Blue', hex: '#bfdbfe', tcx: '13-4308 TCX' }
        ];
        fabrics = ['Merino Wool', 'Down-filled Nylon', 'Cashmere Blend', 'Technical Fleece', 'Insulated Membrane', 'Windproof Cotton'];
        gsms = ['380 GSM', '420 GSM', '350 GSM', '320 GSM', '400 GSM', '360 GSM'];
        hardware = ['Minimal YKK Zippers', 'Hidden Snaps', 'Adjustable Drawcords', 'Concealed Closures', 'Tonal Buttons', 'Invisible Pockets'];
    } else {
        colors = [
            { name: 'Midnight Black', hex: '#0a0a0a', tcx: '19-0303 TCX' },
            { name: 'Pearl White', hex: '#f5f5f5', tcx: '11-0601 TCX' },
            { name: 'Stone Gray', hex: '#52525b', tcx: '17-3914 TCX' },
            { name: 'Deep Navy', hex: '#1e3a8a', tcx: '19-4028 TCX' },
            { name: 'Earth Brown', hex: '#78350f', tcx: '18-1048 TCX' },
            { name: 'Slate Blue', hex: '#475569', tcx: '18-4215 TCX' }
        ];
        fabrics = ['Premium Cotton', 'Wool Blend', 'Technical Nylon', 'Brushed Twill', 'Structured Canvas', 'Merino Wool'];
        gsms = ['320 GSM', '380 GSM', '350 GSM', '340 GSM', '370 GSM', '330 GSM'];
        hardware = ['Metal Buttons', 'YKK Zippers', 'Adjustable Straps', 'Hidden Snaps', 'Concealed Closures', 'Minimal Hardware'];
    }

    for (let i = 0; i < 6; i++) {
        outfits.push({
            name: generateDressName(i, themeName),
            silhouette: silhouettes[i],
            color: colors[i],
            fabric: fabrics[i],
            gsm: gsms[i],
            hardware: hardware[i]
        });
    }

    return outfits;
}


// Show results and export button
function showResults() {
    resultsContainer.classList.remove('hidden');
    exportPdfBtn.classList.remove('hidden');
}

// Render outfit cards
function renderOutfits() {
    outfitGrid.innerHTML = '';

    currentCollection.outfits.forEach((outfit, index) => {
        const card = document.createElement('div');
        card.className = 'technical-card p-4 sm:p-6';
        card.innerHTML = `
            <!-- Dress Name (Editable) -->
            <div class="mb-4">
                <div class="flex justify-between items-center mb-2">
                    <span class="text-[10px] text-zinc-500 mono tracking-widest uppercase">Dress Name</span>
                    <button class="regen-name-btn text-[9px] text-zinc-500 hover:text-yellow-400 mono" data-index="${index}">↻</button>
                </div>
                <input 
                    type="text" 
                    class="dress-name w-full bg-black border border-zinc-700 px-3 py-2 text-sm font-bold focus:outline-none focus:border-zinc-600" 
                    value="${outfit.name}"
                    data-index="${index}"
                >
            </div>
            
            <!-- Color Swatch (Editable) -->
            <div class="mb-4">
                <div class="flex justify-between items-center mb-2">
                    <span class="text-[10px] text-zinc-500 mono tracking-widest uppercase">Pantone TCX</span>
                    <button class="regen-color-btn text-[9px] text-zinc-500 hover:text-yellow-400 mono" data-index="${index}">↻</button>
                </div>
                <div class="color-swatch h-24 border border-zinc-800 mb-2" style="background-color: ${outfit.color.hex};"></div>
                <input 
                    type="text" 
                    class="color-name w-full bg-black border border-zinc-700 px-3 py-2 text-xs mb-1 focus:outline-none focus:border-zinc-600" 
                    value="${outfit.color.name}"
                    data-index="${index}"
                >
                <div class="grid grid-cols-2 gap-2">
                    <input 
                        type="text" 
                        class="color-hex bg-black border border-zinc-700 px-3 py-2 text-[10px] mono focus:outline-none focus:border-zinc-600" 
                        value="${outfit.color.hex}"
                        data-index="${index}"
                    >
                    <input 
                        type="text" 
                        class="color-tcx bg-black border border-zinc-700 px-3 py-2 text-[10px] mono focus:outline-none focus:border-zinc-600" 
                        value="${outfit.color.tcx}"
                        data-index="${index}"
                    >
                </div>
            </div>
            
            <!-- Silhouette (Editable) -->
            <div class="mb-6 pb-6 border-b border-zinc-800">
                <div class="flex justify-between items-center mb-2">
                    <span class="text-[10px] text-zinc-500 mono tracking-widest uppercase">Silhouette</span>
                    <button class="regen-silhouette-btn text-[9px] text-zinc-500 hover:text-yellow-400 mono" data-index="${index}">↻</button>
                </div>
                <textarea 
                    class="silhouette w-full bg-black border border-zinc-700 px-3 py-2 text-xs text-zinc-400 leading-relaxed focus:outline-none focus:border-zinc-600 resize-none" 
                    rows="3"
                    data-index="${index}"
                >${outfit.silhouette}</textarea>
            </div>
            
            <!-- Technical Specs (Editable) -->
            <div class="space-y-4 mb-8">
                <div>
                    <div class="flex justify-between items-center mb-1">
                        <span class="text-[10px] text-zinc-500 mono tracking-widest uppercase">Fabric & GSM</span>
                        <button class="regen-fabric-btn text-[9px] text-zinc-500 hover:text-yellow-400 mono" data-index="${index}">↻</button>
                    </div>
                    <div class="grid grid-cols-2 gap-2">
                        <input 
                            type="text" 
                            class="fabric w-full bg-black border border-zinc-700 px-3 py-2 text-xs focus:outline-none focus:border-zinc-600" 
                            value="${outfit.fabric}"
                            data-index="${index}"
                        >
                        <input 
                            type="text" 
                            class="gsm w-full bg-black border border-zinc-700 px-3 py-2 text-xs mono focus:outline-none focus:border-zinc-600" 
                            value="${outfit.gsm}"
                            data-index="${index}"
                        >
                    </div>
                </div>
                <div>
                    <div class="flex justify-between items-center mb-1">
                        <span class="text-[10px] text-zinc-500 mono tracking-widest uppercase">Hardware & Closures</span>
                        <button class="regen-hardware-btn text-[9px] text-zinc-500 hover:text-yellow-400 mono" data-index="${index}">↻</button>
                    </div>
                    <input 
                        type="text" 
                        class="hardware w-full bg-black border border-zinc-700 px-3 py-2 text-xs focus:outline-none focus:border-zinc-600" 
                        value="${outfit.hardware}"
                        data-index="${index}"
                    >
                </div>
            </div>
            
            <!-- View Design Prompt Button -->
            <button class="generate-prompt-btn w-full bg-yellow-400 text-black hover:bg-yellow-300 px-4 py-4 text-xs font-bold tracking-widest transition uppercase" data-index="${index}">
                Sketch Prompts
            </button>
        `;

        outfitGrid.appendChild(card);
    });

    // Add input listeners to update collection data
    addInputListeners();

    // Add generate prompt button listeners
    document.querySelectorAll('.generate-prompt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            generateSketchPrompt(index);
        });
    });

    // Add regeneration button listeners
    document.querySelectorAll('.regen-name-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            regenerateDressName(index);
        });
    });

    document.querySelectorAll('.regen-color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            regenerateColor(index);
        });
    });

    document.querySelectorAll('.regen-silhouette-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            regenerateSilhouette(index);
        });
    });

    document.querySelectorAll('.regen-fabric-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            regenerateFabric(index);
        });
    });

    document.querySelectorAll('.regen-hardware-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            regenerateHardware(index);
        });
    });
}

// Add input listeners
function addInputListeners() {
    // Dress names
    document.querySelectorAll('.dress-name').forEach(input => {
        input.addEventListener('input', (e) => {
            const index = parseInt(e.target.dataset.index);
            currentCollection.outfits[index].name = e.target.value;
        });
    });

    // Color names
    document.querySelectorAll('.color-name').forEach(input => {
        input.addEventListener('input', (e) => {
            const index = parseInt(e.target.dataset.index);
            currentCollection.outfits[index].color.name = e.target.value;
        });
    });

    // Color hex
    document.querySelectorAll('.color-hex').forEach(input => {
        input.addEventListener('input', (e) => {
            const index = parseInt(e.target.dataset.index);
            currentCollection.outfits[index].color.hex = e.target.value;
            // Update swatch color
            const card = e.target.closest('.technical-card');
            const swatch = card.querySelector('.color-swatch');
            swatch.style.backgroundColor = e.target.value;
        });
    });

    // Color TCX
    document.querySelectorAll('.color-tcx').forEach(input => {
        input.addEventListener('input', (e) => {
            const index = parseInt(e.target.dataset.index);
            currentCollection.outfits[index].color.tcx = e.target.value;
        });
    });

    // Silhouettes
    document.querySelectorAll('.silhouette').forEach(input => {
        input.addEventListener('input', (e) => {
            const index = parseInt(e.target.dataset.index);
            currentCollection.outfits[index].silhouette = e.target.value;
        });
    });

    // GSM
    document.querySelectorAll('.gsm').forEach(input => {
        input.addEventListener('input', (e) => {
            const index = parseInt(e.target.dataset.index);
            currentCollection.outfits[index].gsm = e.target.value;
        });
    });

    // Fabric
    document.querySelectorAll('.fabric').forEach(input => {
        input.addEventListener('input', (e) => {
            const index = parseInt(e.target.dataset.index);
            currentCollection.outfits[index].fabric = e.target.value;
        });
    });

    // Hardware
    document.querySelectorAll('.hardware').forEach(input => {
        input.addEventListener('input', (e) => {
            const index = parseInt(e.target.dataset.index);
            currentCollection.outfits[index].hardware = e.target.value;
        });
    });
}

// Shared helper — calls /api/regenerate-field and handles loading state on the button
async function callRegenAPI(field, index, btn) {
    const original = btn.textContent;
    btn.textContent = '—';
    btn.disabled = true;

    try {
        const response = await fetch('/api/regenerate-field', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                field,
                keywords: keywordInput.value.trim(),
                themeName: currentCollection.themeName,
                currentOutfit: currentCollection.outfits[index]
            })
        });

        if (!response.ok) throw new Error('API error');
        return await response.json();

    } catch {
        return null; // caller falls back to local logic
    } finally {
        btn.textContent = original;
        btn.disabled = false;
    }
}

// Individual regeneration functions
async function regenerateDressName(index) {
    const card = document.querySelectorAll('.technical-card')[index];
    const btn = card.querySelector('.regen-name-btn');
    const nameInput = card.querySelector('.dress-name');

    const data = await callRegenAPI('name', index, btn);

    const newName = data?.name || generateDressName(index, currentCollection.themeName);
    currentCollection.outfits[index].name = newName;
    nameInput.value = newName;
}

async function regenerateColor(index) {
    const card = document.querySelectorAll('.technical-card')[index];
    const btn = card.querySelector('.regen-color-btn');

    const data = await callRegenAPI('color', index, btn);

    let newColor;
    if (data?.name && data?.hex && data?.tcx) {
        newColor = { name: data.name, hex: data.hex, tcx: data.tcx };
    } else {
        // local fallback
        const fallbackColors = [
            { name: 'Midnight Black', hex: '#0a0a0a', tcx: '19-0303 TCX' },
            { name: 'Deep Charcoal', hex: '#27272a', tcx: '19-0201 TCX' },
            { name: 'Stone Gray', hex: '#52525b', tcx: '17-3914 TCX' },
            { name: 'Pearl White', hex: '#f5f5f5', tcx: '11-0601 TCX' },
            { name: 'Deep Navy', hex: '#1e3a8a', tcx: '19-4028 TCX' },
            { name: 'Earth Brown', hex: '#78350f', tcx: '18-1048 TCX' }
        ];
        newColor = fallbackColors[Math.floor(Math.random() * fallbackColors.length)];
    }

    currentCollection.outfits[index].color = newColor;
    const swatch = card.querySelector('.color-swatch');
    const colorNameInput = card.querySelector('.color-name');
    const colorHexInput = card.querySelector('.color-hex');
    const colorTcxInput = card.querySelector('.color-tcx');

    swatch.style.backgroundColor = newColor.hex;
    colorNameInput.value = newColor.name;
    colorHexInput.value = newColor.hex;
    colorTcxInput.value = newColor.tcx;
}

async function regenerateSilhouette(index) {
    const card = document.querySelectorAll('.technical-card')[index];
    const btn = card.querySelector('.regen-silhouette-btn');
    const silhouetteInput = card.querySelector('.silhouette');

    const data = await callRegenAPI('silhouette', index, btn);

    const newSilhouette = data?.silhouette || 'Deconstructed layered design with raw edges and exposed seams';
    currentCollection.outfits[index].silhouette = newSilhouette;
    silhouetteInput.value = newSilhouette;
}

async function regenerateFabric(index) {
    const card = document.querySelectorAll('.technical-card')[index];
    const btn = card.querySelector('.regen-fabric-btn');
    const fabricInput = card.querySelector('.fabric');
    const gsmInput = card.querySelector('.gsm');

    const data = await callRegenAPI('fabric', index, btn);

    const newFabric = data?.fabric || 'Premium Wool Blend';
    const newWeight = data?.weight || '350 GSM';

    currentCollection.outfits[index].fabric = newFabric;
    currentCollection.outfits[index].gsm = newWeight;
    fabricInput.value = newFabric;
    gsmInput.value = newWeight;
}

async function regenerateHardware(index) {
    const card = document.querySelectorAll('.technical-card')[index];
    const btn = card.querySelector('.regen-hardware-btn');
    const hardwareInput = card.querySelector('.hardware');

    const data = await callRegenAPI('hardware', index, btn);

    const newHardware = data?.hardware || 'Concealed hook-and-bar closures with tonal stitching';
    currentCollection.outfits[index].hardware = newHardware;
    hardwareInput.value = newHardware;
}


// Generate sketch prompts (sectioned)
function generateSketchPrompt(index) {
    const outfit = currentCollection.outfits[index];
    const theme = themeNameInput.value;
    const atmosphere = atmosphereInput.value;

    // PROMPT A: Technical Color Flat with Croquis
    const illustrationPrompt = `PROMPT A: COLOR FLAT WITH CROQUIS

COLLECTION: ${theme}
GARMENT: ${outfit.name}

DESIGN BRIEF:
${atmosphere}

SILHOUETTE:
${outfit.silhouette}

COLOR PALETTE:
Primary: ${outfit.color.name} (${outfit.color.hex}, Pantone ${outfit.color.tcx})

MATERIALS:
- Fabric: ${outfit.fabric} (${outfit.gsm} GSM)
- Hardware: ${outfit.hardware}

RENDERING STYLE:
Create a professional color fashion illustration for techpack documentation. The garment should be rendered on a stylish fashion figure (croquis) to show fit and drape.

REQUIREMENTS:
- Clean 2D technical layout with full color according to palette
- Garment shown ON A CROQUIS (fashion figure) to illustrate drape and fit
- Full body rendering, head to toe
- Professional fashion illustration style
- Accurate fabric texture and color representation
- Hardware (${outfit.hardware}) rendered with material precision
- PURE WHITE BACKGROUND, clean vector-style rendering
- Industry standard fashion illustration format`;

    // PROMPT B: B&W Technical Flat (Technical Mode)
    const technicalPrompt = `PROMPT B: TECHNICAL B&W FLAT

COLLECTION: ${theme}
GARMENT: ${outfit.name}

TECHNICAL SPECIFICATIONS:
Silhouette: ${outfit.silhouette}
Fabric: ${outfit.fabric}
Weight: ${outfit.gsm}
Hardware: ${outfit.hardware}

RENDERING STYLE:
Create clean, professional technical B&W flats for techpack documentation. NO COLOR, NO BODY.

REQUIREMENTS:
- Clean black and white line drawing
- No croquis or body form; garment shown flat
- COMPLETE GARMENT: Full length from top to bottom
- All construction details visible (seams, topstitching, hardware)
- Hardware placement marked and labeled
- Proportions accurate to final garment
- Front and back views side-by-side
- PURE WHITE BACKGROUND, clean line work`;

    // PROMPT C: Pattern Piece Layout
    const patternPrompt = `PROMPT C: PATTERN PIECE LAYOUT

COLLECTION: ${theme}
GARMENT: ${outfit.name}
SILHOUETTE: ${outfit.silhouette}
FABRIC: ${outfit.fabric}

Draw all the flat pattern pieces required to construct this garment. Each piece must be drawn as a clean outlined shape on a PURE WHITE BACKGROUND — no fills, black outlines only. Every piece must be immediately recognizable by its characteristic shape. Pieces must be clearly separated with generous white space between them.

EACH PIECE AND ITS REQUIRED SHAPE:

FRONT BODICE
Shape: Tall panel. Top edge has a smooth inward curve for the neckline. Left edge has a concave armhole curve. Right edge is the straight or slightly curved side seam. Bottom edge is the waist hem — straight or curved depending on silhouette. May include bust dart drawn as a wedge on the side seam or waist.
Label inside piece: FRONT BODICE — CUT 1 ON FOLD

BACK BODICE
Shape: Similar tall panel to the front but the neckline curve is shallower and wider. Armhole curve is slightly different from front. Center back is straight (fold or seam). May include back shoulder dart drawn as a wedge near the shoulder.
Label inside piece: BACK BODICE — CUT 1 ON FOLD

SLEEVE
Shape: This is the most distinctive piece. The top edge is a tall, smooth convex dome curve — this is the sleeve cap. The two side edges angle downward and inward from the cap, tapering slightly toward the hem. The bottom edge is straight (hem). The sleeve cap height and curve must be clearly visible so any dressmaker recognises it immediately.
Label inside piece: SLEEVE — CUT 2

ADDITIONAL PIECES based on silhouette (include only if relevant):
- COLLAR: small curved strip, outer edge longer than inner edge
- CUFF: small rectangle with one rounded or shaped edge
- POCKET: rectangle or shaped panel
- WAISTBAND: long narrow rectangle
- FACING: thin curved strip mirroring neckline or hem shape
Label each with its name and CUT quantity

REQUIRED MARKINGS ON EVERY PIECE:
- Grain line: a long straight double-headed arrow running through the center of the piece, parallel to the lengthwise grain
- Notches: small triangular cuts on the seam edge at key matching points (armhole notch on sleeve cap and bodice, waist notch, etc.)
- Fold line: dashed line along any edge that is placed on the fabric fold
- All labels in bold uppercase inside the piece

LAYOUT:
- Arrange pieces in a clean flat grid — bodice panels top row, sleeve center, small pieces bottom row
- No overlapping, generous spacing between every piece
- Pure white background, clean black outlines only, no shading or color
- A trained dressmaker must be able to look at this image and immediately name each piece by its shape alone`;

    illustrationText.textContent = illustrationPrompt;
    technicalText.textContent = technicalPrompt;
    patternText.textContent = patternPrompt;

    showIllustrationMode();
    promptModal.classList.remove('hidden');
}

// View mode toggle functions
function showIllustrationMode() {
    illustrationPromptSection.classList.remove('hidden');
    technicalPromptSection.classList.add('hidden');
    patternPromptSection.classList.add('hidden');
    toggleIllustrationBtn.classList.add('active');
    toggleTechnicalBtn.classList.remove('active');
    togglePatternBtn.classList.remove('active');
}

function showTechnicalMode() {
    illustrationPromptSection.classList.add('hidden');
    technicalPromptSection.classList.remove('hidden');
    patternPromptSection.classList.add('hidden');
    toggleIllustrationBtn.classList.remove('active');
    toggleTechnicalBtn.classList.add('active');
    togglePatternBtn.classList.remove('active');
}

function showPatternMode() {
    illustrationPromptSection.classList.add('hidden');
    technicalPromptSection.classList.add('hidden');
    patternPromptSection.classList.remove('hidden');
    toggleIllustrationBtn.classList.remove('active');
    toggleTechnicalBtn.classList.remove('active');
    togglePatternBtn.classList.add('active');
}

toggleIllustrationBtn.addEventListener('click', showIllustrationMode);
toggleTechnicalBtn.addEventListener('click', showTechnicalMode);
togglePatternBtn.addEventListener('click', showPatternMode);

// Copy prompts to clipboard
copyIllustrationBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(illustrationText.textContent).then(() => {
        const originalText = copyIllustrationBtn.textContent;
        copyIllustrationBtn.textContent = '✓ Copied!';
        setTimeout(() => {
            copyIllustrationBtn.textContent = originalText;
        }, 2000);
    });
});

copyTechnicalBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(technicalText.textContent).then(() => {
        const originalText = copyTechnicalBtn.textContent;
        copyTechnicalBtn.textContent = '✓ Copied!';
        setTimeout(() => {
            copyTechnicalBtn.textContent = originalText;
        }, 2000);
    });
});

copyPatternBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(patternText.textContent).then(() => {
        const originalText = copyPatternBtn.textContent;
        copyPatternBtn.textContent = '✓ Copied!';
        setTimeout(() => {
            copyPatternBtn.textContent = originalText;
        }, 2000);
    });
});

copyBothBtn.addEventListener('click', () => {
    const allPrompts = `${illustrationText.textContent}\n\n${'='.repeat(80)}\n\n${technicalText.textContent}\n\n${'='.repeat(80)}\n\n${patternText.textContent}`;
    navigator.clipboard.writeText(allPrompts).then(() => {
        const originalText = copyBothBtn.textContent;
        copyBothBtn.textContent = '✓ All 3 Copied!';
        setTimeout(() => {
            copyBothBtn.textContent = originalText;
        }, 2000);
    });
});

// Close prompt modal
function closePromptModal() {
    promptModal.classList.add('hidden');
}

closePromptModalBtn.addEventListener('click', closePromptModal);
closePromptBtn.addEventListener('click', closePromptModal);

promptModal.addEventListener('click', (e) => {
    if (e.target === promptModal) {
        closePromptModal();
    }
});

// Loading overlay helpers
const loadingOverlay = document.getElementById('loading-overlay');
const loadingSteps = [
    document.getElementById('step-theme'),
    document.getElementById('step-narrative'),
    document.getElementById('step-outfits'),
    document.getElementById('step-render')
];

function showLoading() {
    loadingOverlay.classList.remove('hidden');
    loadingSteps.forEach(s => s.classList.remove('active', 'done'));
}

function setLoadingStep(index) {
    loadingSteps.forEach((s, i) => {
        s.classList.remove('active', 'done');
        if (i < index) s.classList.add('done');
        if (i === index) s.classList.add('active');
    });
}

function hideLoading() {
    loadingSteps.forEach(s => { s.classList.remove('active'); s.classList.add('done'); });
    setTimeout(() => loadingOverlay.classList.add('hidden'), 400);
}

// Magic Generate
magicBtn.addEventListener('click', async function () {
    const keywords = keywordInput.value.trim();

    if (!keywords) {
        showKeywordError();
        keywordInput.focus();
        return;
    }
    hideKeywordError();

    if (currentAbortController) currentAbortController.abort();
    currentAbortController = new AbortController();
    const { signal } = currentAbortController;

    magicBtn.textContent = 'Generating...';
    magicBtn.disabled = true;
    showLoading();

    try {
        // Step 1 + 2: Theme name and narrative come from one API call
        setLoadingStep(0);
        const narrativeResult = await generateNarrative(keywords, signal);
        const themeName = narrativeResult.themeName || generateThemeName(keywords);
        const narrative = {
            atmosphere: narrativeResult.atmosphere,
            protagonist: narrativeResult.protagonist,
            philosophy: narrativeResult.philosophy
        };

        // Step 3: Outfits
        setLoadingStep(2);
        const outfits = await generateOutfits(keywords, themeName, signal);

        // Step 4: Render
        setLoadingStep(3);

        currentCollection = {
            themeName: themeName,
            narrative: narrative,
            outfits: outfits
        };

        // Populate editable fields
        themeNameInput.value = themeName;
        atmosphereInput.value = narrative.atmosphere;
        protagonistInput.value = narrative.protagonist;
        philosophyInput.value = narrative.philosophy;

        // Render outfits
        renderOutfits();

        resultsContainer.classList.remove('hidden');
        exportPdfBtn.classList.remove('hidden');
        magicBtn.textContent = 'Generate Collection';
        magicBtn.disabled = false;
        hideLoading();

        resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
        if (error.name === 'AbortError') {
            hideLoading();
            magicBtn.textContent = 'Generate Collection';
            magicBtn.disabled = false;
            return;
        }
        console.error('Generation error:', error);
        hideLoading();
        showGenerationError('AI generation unavailable — showing offline content. Try again shortly.');

        // Use fallback if API fails
        const fallbackResult = generateFallbackNarrative(keywords);
        const themeName = fallbackResult.themeName;
        const narrative = {
            atmosphere: fallbackResult.atmosphere,
            protagonist: fallbackResult.protagonist,
            philosophy: fallbackResult.philosophy
        };
        const outfits = generateFallbackOutfits(keywords, themeName);

        currentCollection = {
            themeName,
            narrative,
            outfits
        };

        themeNameInput.value = themeName;
        atmosphereInput.value = narrative.atmosphere;
        protagonistInput.value = narrative.protagonist;
        philosophyInput.value = narrative.philosophy;

        renderOutfits();
        resultsContainer.classList.remove('hidden');
        exportPdfBtn.classList.remove('hidden');

        magicBtn.textContent = 'Generate Collection';
        magicBtn.disabled = false;
    }
});

// Enter key support
keywordInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        magicBtn.click();
    }
});

// ============================================================
// Export Gate Modal Logic
// ============================================================
const exportModal = document.getElementById('export-modal');
const exportSubmitBtn = document.getElementById('export-submit-btn');
const exportCancelBtn = document.getElementById('export-cancel-btn');
const exportNameInput = document.getElementById('export-name');
const exportEmailInput = document.getElementById('export-email');
const exportPhoneInput = document.getElementById('export-phone');
const exportNameError = document.getElementById('export-name-error');
const exportEmailError = document.getElementById('export-email-error');
const exportPhoneError = document.getElementById('export-phone-error');
const exportGlobalError = document.getElementById('export-global-error');
const exportGlobalErrorText = document.getElementById('export-global-error-text');

function openExportModal() {
    // Reset form state
    exportNameInput.value = '';
    exportEmailInput.value = '';
    exportPhoneInput.value = '';
    hideExportError(exportNameError);
    hideExportError(exportEmailError);
    hideExportError(exportPhoneError);
    exportGlobalError.classList.add('hidden');
    exportSubmitBtn.textContent = 'Generate PDF';
    exportSubmitBtn.disabled = false;
    exportModal.classList.remove('hidden');
    exportNameInput.focus();
}

function closeExportModal() {
    exportModal.classList.add('hidden');
}

function showExportError(el, msg) {
    el.textContent = msg;
    el.classList.remove('hidden');
    el.previousElementSibling.classList.add('border-red-700');
}

function hideExportError(el) {
    el.textContent = '';
    el.classList.add('hidden');
    if (el.previousElementSibling) {
        el.previousElementSibling.classList.remove('border-red-700');
    }
}

function validateExportForm() {
    let valid = true;
    hideExportError(exportNameError);
    hideExportError(exportEmailError);
    hideExportError(exportPhoneError);
    exportGlobalError.classList.add('hidden');

    const name = exportNameInput.value.trim();
    const email = exportEmailInput.value.trim();
    const phone = exportPhoneInput.value.trim();

    if (name.length < 2) {
        showExportError(exportNameError, 'Please enter your full name (min 2 characters).');
        valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showExportError(exportEmailError, 'Please enter a valid email address.');
        valid = false;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
        showExportError(exportPhoneError, 'Please enter a valid phone number.');
        valid = false;
    }

    return valid;
}

// Intercept Export PDF button — open modal instead of direct download
exportPdfBtn.addEventListener('click', () => {
    openExportModal();
});

exportCancelBtn.addEventListener('click', closeExportModal);

exportModal.addEventListener('click', (e) => {
    if (e.target === exportModal) closeExportModal();
});

exportSubmitBtn.addEventListener('click', async () => {
    if (!validateExportForm()) return;

    const name = exportNameInput.value.trim();
    const email = exportEmailInput.value.trim();
    const phone = exportPhoneInput.value.trim();

    // Show loading state
    exportSubmitBtn.textContent = 'Saving...';
    exportSubmitBtn.disabled = true;
    exportGlobalError.classList.add('hidden');

    try {
        // Call backend to save session + rate limit check
        const response = await fetch('/api/save-session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name,
                email,
                phone,
                keywords: keywordInput.value.trim(),
                themeName: currentCollection.themeName,
                collection: currentCollection
            })
        });

        const result = await response.json();

        if (!response.ok) {
            // Rate limit or validation error
            exportGlobalErrorText.textContent = result.message || result.messages?.join(' ') || 'An error occurred. Please try again.';
            exportGlobalError.classList.remove('hidden');
            exportSubmitBtn.textContent = 'Generate PDF';
            exportSubmitBtn.disabled = false;
            return;
        }

        // All good — generate and download the PDF
        exportSubmitBtn.textContent = 'Generating PDF...';
        closeExportModal();
        generateAndDownloadPDF(name);

    } catch (err) {
        console.error('Export session error:', err);
        // If server is unreachable, still allow the download
        closeExportModal();
        generateAndDownloadPDF(name);
    }
});

// ============================================================
// PDF Generator — Stylized, no emojis
// ============================================================
function generateAndDownloadPDF(exporterName) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let yPos = 20;
    const pageWidth = 210;
    const margin = 20;
    const contentWidth = pageWidth - (margin * 2);

    // ---- Color Palette for PDF ----
    const C = {
        black: [0, 0, 0],
        darkGray: [50, 50, 50],
        midGray: [100, 100, 100],
        lightGray: [160, 160, 160],
        accent: [60, 60, 60],   // section header bg
        white: [255, 255, 255],
        outfitBar: [30, 30, 30],   // outfit number bar
        promptA: [40, 70, 90],   // Color flat header strip
        promptB: [50, 50, 50],   // BW flat header strip
        promptC: [55, 45, 30],   // Pattern map header strip
        red: [180, 50, 50]
    };

    function setColor(rgb) { doc.setTextColor(...rgb); }
    function setFill(rgb) { doc.setFillColor(...rgb); }
    function setDraw(rgb) { doc.setDrawColor(...rgb); }

    function checkPage(needed = 20) {
        if (yPos + needed > 278) {
            doc.addPage();
            yPos = 20;
        }
    }

    function hRule(rgb = C.lightGray) {
        setDraw(rgb);
        doc.setLineWidth(0.3);
        doc.line(margin, yPos, pageWidth - margin, yPos);
        yPos += 5;
    }

    function sectionBanner(label, rgb) {
        checkPage(14);
        setFill(rgb || C.accent);
        doc.rect(margin, yPos - 4, contentWidth, 10, 'F');
        doc.setFontSize(8);
        doc.setFont('helvetica', 'bold');
        setColor(C.white);
        doc.text(label.toUpperCase(), margin + 3, yPos + 3);
        setColor(C.black);
        yPos += 10;
    }

    // ============================================================
    // COVER HEADER
    // ============================================================
    setFill(C.black);
    doc.rect(0, 0, pageWidth, 38, 'F');

    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    setColor(C.white);
    doc.text("ANURAG'S DESIGN STUDIO", margin, 18);

    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    setColor(C.lightGray);
    doc.text('PERSONAL ASSISTANT  /  TECHPACK DOCUMENT', margin, 27);

    // Exporter info — right aligned
    doc.setFontSize(7);
    setColor(C.midGray);
    const dateStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    doc.text(`Prepared for: ${exporterName || 'Designer'}   |   ${dateStr}`, pageWidth - margin, 27, { align: 'right' });

    yPos = 50;

    // ============================================================
    // THEME NAME
    // ============================================================
    doc.setFontSize(26);
    doc.setFont('helvetica', 'bold');
    setColor(C.black);
    doc.text(currentCollection.themeName, margin, yPos);
    yPos += 4;

    doc.setFontSize(8);
    doc.setFont('helvetica', 'italic');
    setColor(C.midGray);
    doc.text(`Keywords: ${keywordInput.value.trim()}`, margin, yPos + 5);
    yPos += 12;

    hRule(C.black);

    // ============================================================
    // COLLECTION NARRATIVE
    // ============================================================
    sectionBanner('Collection Narrative', C.black);

    function narrativeSection(numeral, title, text) {
        checkPage(20);
        doc.setFontSize(8);
        doc.setFont('helvetica', 'bold');
        setColor(C.darkGray);
        doc.text(`${numeral}.  ${title.toUpperCase()}`, margin, yPos);
        yPos += 5;

        doc.setFont('helvetica', 'italic');
        doc.setFontSize(8.5);
        setColor(C.midGray);
        const lines = doc.splitTextToSize(text, contentWidth - 4);
        lines.forEach(line => {
            checkPage(5);
            doc.text(line, margin + 4, yPos);
            yPos += 4;
        });
        yPos += 4;
    }

    narrativeSection('I', 'The Atmosphere', currentCollection.narrative.atmosphere);
    narrativeSection('II', 'The Protagonist', currentCollection.narrative.protagonist);
    narrativeSection('III', 'The Design Philosophy', currentCollection.narrative.philosophy);

    // ============================================================
    // OUTFITS
    // ============================================================
    currentCollection.outfits.forEach((outfit, index) => {
        checkPage(60);

        // Outfit number bar
        setFill(C.outfitBar);
        doc.rect(margin, yPos - 4, contentWidth, 12, 'F');
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        setColor(C.white);
        doc.text(`OUTFIT ${String(index + 1).padStart(2, '0')}  —  ${outfit.name.toUpperCase()}`, margin + 3, yPos + 4);
        setColor(C.black);
        yPos += 16;

        // Color swatch + info
        setFill([...hexToRgb(outfit.color.hex)]);
        doc.rect(margin, yPos, 28, 14, 'F');
        setDraw(C.lightGray);
        doc.setLineWidth(0.2);
        doc.rect(margin, yPos, 28, 14);

        doc.setFontSize(9);
        doc.setFont('helvetica', 'bold');
        setColor(C.darkGray);
        doc.text(outfit.color.name, margin + 32, yPos + 5);
        doc.setFontSize(7.5);
        doc.setFont('helvetica', 'normal');
        setColor(C.midGray);
        doc.text(`Pantone ${outfit.color.tcx}   ${outfit.color.hex}`, margin + 32, yPos + 10);
        yPos += 20;

        // Silhouette
        doc.setFontSize(7.5);
        doc.setFont('helvetica', 'bold');
        setColor(C.darkGray);
        doc.text('SILHOUETTE', margin, yPos);
        yPos += 4;
        doc.setFont('helvetica', 'italic');
        setColor(C.midGray);
        const silLines = doc.splitTextToSize(outfit.silhouette, contentWidth - 4);
        silLines.forEach(l => { checkPage(5); doc.text(l, margin + 3, yPos); yPos += 3.8; });
        yPos += 4;

        // Tech specs — two columns
        checkPage(16);
        doc.setFont('helvetica', 'bold');
        setColor(C.darkGray);
        doc.text('FABRIC', margin, yPos);
        doc.text('WEIGHT', margin + contentWidth / 2, yPos);
        yPos += 4;
        doc.setFont('helvetica', 'normal');
        setColor(C.midGray);
        doc.text(outfit.fabric, margin + 3, yPos);
        doc.text(outfit.gsm, margin + contentWidth / 2 + 3, yPos);
        yPos += 7;

        doc.setFont('helvetica', 'bold');
        setColor(C.darkGray);
        doc.text('HARDWARE & CLOSURES', margin, yPos);
        yPos += 4;
        doc.setFont('helvetica', 'normal');
        setColor(C.midGray);
        doc.text(outfit.hardware, margin + 3, yPos);
        yPos += 10;

        // --- Design Prompts ---
        const theme = currentCollection.themeName;

        const illPrompt = `Collection: ${theme}  |  Garment: ${outfit.name}  |  Silhouette: ${outfit.silhouette}  |  Color: ${outfit.color.name} (${outfit.color.hex}, Pantone ${outfit.color.tcx})  |  Fabric: ${outfit.fabric} (${outfit.gsm})  |  Hardware: ${outfit.hardware}  |  Rendering: Professional color fashion illustration on a croquis figure. Full body, head-to-toe. Accurate fabric texture and color representation. Pure white background. Industry-standard fashion illustration format.`;

        const techPrompt = `Collection: ${theme}  |  Garment: ${outfit.name}  |  Silhouette: ${outfit.silhouette}  |  Fabric: ${outfit.fabric}  |  Weight: ${outfit.gsm}  |  Hardware: ${outfit.hardware}  |  Rendering: Clean black and white technical flat drawing. No croquis or body form. Garment shown flat. Front and back views side-by-side. All seams, topstitching and hardware placement visible. Pure white background.`;

        const patPrompt = `Garment: ${outfit.name}  |  Silhouette: ${outfit.silhouette}  |  Fabric: ${outfit.fabric}  |  Draw all flat pattern pieces on pure white background, black outlines only, no fills. FRONT BODICE: tall panel, inward neckline curve at top, concave armhole curve on side, straight side seam, waist hem at bottom, label FRONT BODICE — CUT 1 ON FOLD. BACK BODICE: similar panel, shallower neckline, back armhole, straight center back, label BACK BODICE — CUT 1 ON FOLD. SLEEVE: tall convex dome at top (sleeve cap), sides taper down to straight hem, label SLEEVE — CUT 2. Additional pieces (collar, cuff, pocket, waistband) only if silhouette requires them. Every piece: double-headed grain line arrow through center, triangular notches on seam edges at matching points, dashed fold lines. Bold uppercase labels inside each piece. Clean grid layout, no overlapping. A dressmaker must recognize each piece by shape alone.`;

        function promptBlock(label, text, fillRgb) {
            checkPage(18);
            setFill(fillRgb);
            doc.rect(margin, yPos - 3, contentWidth, 8, 'F');
            doc.setFontSize(7.5);
            doc.setFont('helvetica', 'bold');
            setColor(C.white);
            doc.text(label, margin + 3, yPos + 2);
            setColor(C.black);
            yPos += 9;

            doc.setFont('helvetica', 'italic');
            doc.setFontSize(7);
            setColor([80, 80, 80]);
            const lines = doc.splitTextToSize(text, contentWidth - 6);
            lines.forEach(l => { checkPage(4); doc.text(l, margin + 3, yPos); yPos += 3.5; });
            yPos += 3;
        }

        promptBlock('PROMPT A  —  COLOR FLAT / CROQUIS', illPrompt, C.promptA);
        promptBlock('PROMPT B  —  B&W TECHNICAL FLAT', techPrompt, C.promptB);
        promptBlock('PROMPT C  —  2D PATTERN MAP', patPrompt, C.promptC);

        // Outfit separator
        checkPage(6);
        setDraw([220, 220, 220]);
        doc.setLineWidth(0.5);
        doc.line(margin, yPos, pageWidth - margin, yPos);
        yPos += 10;
    });

    // ============================================================
    // FOOTER on every page
    // ============================================================
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        setFill(C.black);
        doc.rect(0, 283, pageWidth, 14, 'F');
        doc.setFontSize(7);
        doc.setFont('helvetica', 'normal');
        setColor(C.midGray);
        doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin, 289, { align: 'right' });
        doc.text("Anurag's Design Studio  |  Personal Techpack", margin, 289);
    }

    // Save
    const fileName = `${currentCollection.themeName.replace(/\s+/g, '_')}_Techpack.pdf`;
    doc.save(fileName);
}

// Helper: convert hex string to [r, g, b]
function hexToRgb(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const n = parseInt(hex, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
