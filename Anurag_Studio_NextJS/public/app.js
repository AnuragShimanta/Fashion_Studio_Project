// AURA DESIGN STUDIO - PERSONAL ASSISTANT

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

// Collection data
window.currentCollection = {
    themeName: '',
    narrative: { atmosphere: '', protagonist: '', philosophy: '' },
    outfits: []
};
const currentCollection = window.currentCollection;

// Wire up narrative field listeners once (so edits are always tracked)
themeNameInput?.addEventListener('input', (e) => { currentCollection.themeName = e.target.value; });
atmosphereInput?.addEventListener('input', (e) => { currentCollection.narrative.atmosphere = e.target.value; });
protagonistInput?.addEventListener('input', (e) => { currentCollection.narrative.protagonist = e.target.value; });
philosophyInput?.addEventListener('input', (e) => { currentCollection.narrative.philosophy = e.target.value; });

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

// Headers for API calls. studio.js supplies the signed-in user's access token;
// the server rejects AI requests without it.
async function apiHeaders() {
    const auth = typeof window.__auraAuthHeaders === 'function' ? await window.__auraAuthHeaders() : {};
    return { 'Content-Type': 'application/json', ...auth };
}

// Deep story generator - AI-powered with Gemini API
async function generateNarrative(keywords) {
    try {
        // Call backend API to generate narrative
        const response = await fetch('/api/generate-narrative', {
            method: 'POST',
            headers: await apiHeaders(),
            body: JSON.stringify({ keywords })
        });

        if (response.status === 403) {
            const limitError = new Error('Free generation limit reached');
            limitError.limitReached = true;
            throw limitError;
        }

        if (!response.ok) {
            throw new Error('API request failed');
        }

        const narrative = await response.json();
        return narrative;

    } catch (error) {
        if (error.limitReached) throw error;
        console.error('Error calling Gemini API:', error);

        // Fallback to hardcoded narratives if API fails
        return generateFallbackNarrative(keywords);
    }
}

// Fallback narrative generator (used if API fails)
function generateFallbackNarrative(keywords) {
    const words = keywords.toLowerCase();

    if (words.includes('gothic')) {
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
        return variations[Math.floor(Math.random() * variations.length)];
    } else if (words.includes('cyber') || words.includes('tech') || words.includes('digital')) {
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
        return variations[Math.floor(Math.random() * variations.length)];
    } else if (words.includes('arctic') || words.includes('ice')) {
        return {
            atmosphere: "Endless white where sky meets ice with no clear line between them. Arctic design is about reduction—what's left when you strip away everything unnecessary. In places where survival depends on efficiency, where every gram matters, where being seen can save your life, design becomes purely functional. But there's beauty in that—the beauty of perfect adaptation, of form and function becoming one. This collection pulls from that: minimalism as survival strategy, white as presence of light (not absence of color), simplicity as refinement.",
            protagonist: "For people who value clarity over complexity. Minimalists who know less really is more. Designers who spend weeks on a single detail. Travelers who fit their whole wardrobe in a carry-on because every piece does multiple jobs. They don't need loud clothes—they need pieces that perform flawlessly, work in different situations, get better with use. They get that real luxury isn't excess, it's quality so good it becomes invisible. They want clothes that disappear into their lives, become extensions of their bodies, require no thought because they just work.",
            philosophy: "Reduction to essence. Every element must justify existing through function, form, or both. Silhouettes are clean but not simple—each line is considered, each seam has a purpose. Materials chosen for performance: insulation without bulk, water resistance without stiffness, durability without weight. Colors deliberately restrained: whites that reflect light, grays for neutrality, blacks that absorb heat. But within that restriction is infinite variation—fresh snow white versus aged ice, morning fog gray versus evening shadow. Hardware is minimal but precise: hidden closures, adjustable elements that lock tight, details that reveal themselves only in use. Design that respects intelligence, trusts you to appreciate subtlety, knows the most powerful statements are often the quietest."
        };
    } else {
        return {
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
async function generateOutfits(keywords, themeName) {
    try {
        // Call backend API to generate outfits
        const response = await fetch('/api/generate-outfits', {
            method: 'POST',
            headers: await apiHeaders(),
            body: JSON.stringify({ keywords, themeName, count: 6 })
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
    const words = keywords.toLowerCase();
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

    if (words.includes('gothic')) {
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
    } else if (words.includes('cyber') || words.includes('tech') || words.includes('digital')) {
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
    } else if (words.includes('arctic') || words.includes('ice')) {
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
    if (window.__auraUser && window.__auraUser.tier === 'free') {
        const lockedBtn = document.getElementById('export-pdf-btn-locked');
        if (lockedBtn) lockedBtn.classList.remove('hidden');
    } else {
        if (exportPdfBtn) exportPdfBtn.classList.remove('hidden');
    }
    const saveBtn = document.getElementById('save-library-btn');
    if (saveBtn) saveBtn.classList.remove('hidden');
}

// Render outfit cards
function renderOutfits() {
    outfitGrid.innerHTML = '';

    currentCollection.outfits.forEach((outfit, index) => {
        const swatchHex = safeHex(outfit.color.hex);
        const card = document.createElement('div');
        card.className = 'technical-card';
        card.innerHTML = `
            <!-- Color Strip -->
            <div class="color-swatch" style="background:linear-gradient(90deg,${swatchHex},${swatchHex}99);"></div>

            <!-- Card Body -->
            <div class="card-body">
                <div class="card-number">No. ${String(index + 1).padStart(2, '0')} / 06</div>

                <!-- Dress Name -->
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
                    <input type="text" class="dress-name" value="${escapeHtml(outfit.name)}" data-index="${index}"
                        style="font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:400;font-style:italic;color:var(--text-white);background:none;border:none;outline:none;flex:1;line-height:1.2;">
                    <button class="regen-name-btn" data-index="${index}" title="Regenerate name"
                        style="font-size:13px;color:var(--text-dim);background:none;border:none;padding:2px 4px;flex-shrink:0;transition:color 0.2s;">↺</button>
                </div>

                <!-- Color -->
                <div style="margin-bottom:16px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                        <span class="mono" style="font-size:8px;letter-spacing:0.2em;text-transform:uppercase;color:var(--text-muted);">Pantone TCX</span>
                        <button class="regen-color-btn" data-index="${index}" style="font-size:13px;color:var(--text-dim);background:none;border:none;padding:2px 4px;">↺</button>
                    </div>
                    <div class="color-pill">
                        <span class="color-dot" style="background-color:${swatchHex};box-shadow:0 0 8px ${swatchHex}66;"></span>
                        <input type="text" class="color-name" value="${escapeHtml(outfit.color.name)}" data-index="${index}"
                            style="background:none;border:none;outline:none;font-size:11px;color:var(--text-soft);width:130px;">
                    </div>
                    <div style="display:flex;gap:6px;margin-top:8px;">
                        <input type="text" class="color-hex mono" value="${escapeHtml(outfit.color.hex)}" data-index="${index}"
                            style="background:rgba(255,255,255,0.03);border:1px solid var(--border-dim);border-radius:4px;padding:4px 8px;font-size:9px;color:var(--text-muted);width:80px;outline:none;">
                        <input type="text" class="color-tcx mono" value="${escapeHtml(outfit.color.tcx)}" data-index="${index}"
                            style="background:rgba(255,255,255,0.03);border:1px solid var(--border-dim);border-radius:4px;padding:4px 8px;font-size:9px;color:var(--text-muted);flex:1;outline:none;">
                    </div>
                </div>

                <!-- Specs -->
                <div class="card-spec-row">
                    <div class="card-spec">
                        <div style="display:flex;justify-content:space-between;">
                            <span class="card-spec-key">Silhouette</span>
                            <button class="regen-silhouette-btn" data-index="${index}" style="font-size:13px;color:var(--text-dim);background:none;border:none;padding:2px 4px;">↺</button>
                        </div>
                        <textarea class="silhouette" rows="2" data-index="${index}"
                            style="width:100%;background:none;border:none;outline:none;font-size:12px;color:var(--text-soft);resize:none;line-height:1.6;">${escapeHtml(outfit.silhouette)}</textarea>
                    </div>
                    <div class="card-spec">
                        <div style="display:flex;justify-content:space-between;">
                            <span class="card-spec-key">Fabric & Weight</span>
                            <button class="regen-fabric-btn" data-index="${index}" style="font-size:13px;color:var(--text-dim);background:none;border:none;padding:2px 4px;">↺</button>
                        </div>
                        <div style="display:flex;gap:8px;">
                            <input type="text" class="fabric" value="${escapeHtml(outfit.fabric)}" data-index="${index}"
                                style="background:none;border:none;outline:none;font-size:12px;color:var(--text-soft);flex:1;">
                            <input type="text" class="gsm mono" value="${escapeHtml(outfit.gsm)}" data-index="${index}"
                                style="background:none;border:none;outline:none;font-size:10px;color:var(--text-muted);width:70px;text-align:right;">
                            <button class="regen-weight-btn" data-index="${index}" title="Regenerate weight" style="font-size:11px;color:var(--text-dim);background:none;border:none;padding:2px 2px;">↺</button>
                        </div>
                    </div>
                    <div class="card-spec">
                        <div style="display:flex;justify-content:space-between;">
                            <span class="card-spec-key">Hardware</span>
                            <button class="regen-hardware-btn" data-index="${index}" style="font-size:13px;color:var(--text-dim);background:none;border:none;padding:2px 4px;">↺</button>
                        </div>
                        <input type="text" class="hardware" value="${escapeHtml(outfit.hardware)}" data-index="${index}"
                            style="background:none;border:none;outline:none;font-size:12px;color:var(--text-soft);width:100%;">
                    </div>
                </div>
            </div>

            <!-- Card Footer -->
            <div class="card-actions">
                <button class="generate-prompt-btn card-btn card-btn-primary" data-index="${index}">✦ Design Prompt</button>
            </div>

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
            regenerateDressName(index, btn);
        });
    });

    document.querySelectorAll('.regen-color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            regenerateColor(index, btn);
        });
    });

    document.querySelectorAll('.regen-silhouette-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            regenerateSilhouette(index, btn);
        });
    });

    document.querySelectorAll('.regen-fabric-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            regenerateFabric(index, btn);
        });
    });

    document.querySelectorAll('.regen-hardware-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            regenerateHardware(index, btn);
        });
    });

    document.querySelectorAll('.regen-weight-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            regenerateWeight(index, btn);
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
            // Update swatch strip and dot (only for a complete, valid hex)
            if (/^#[0-9a-f]{6}$/i.test(e.target.value.trim())) {
                paintSwatch(e.target.closest('.technical-card'), e.target.value.trim());
            }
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

// Offline fallbacks — used only when /api/regenerate-field is unavailable
function localRegenerateDressName(index) {
    const theme = themeNameInput.value;
    const newName = generateDressName(index, theme);

    currentCollection.outfits[index].name = newName;

    const card = document.querySelectorAll('.technical-card')[index];
    const nameInput = card.querySelector('.dress-name');
    nameInput.value = newName;
}

function localRegenerateColor(index) {
    const keywords = keywordInput.value.toLowerCase();
    let colors;

    if (keywords.includes('gothic')) {
        colors = [
            { name: 'Midnight Black', hex: '#0a0a0a', tcx: '19-0303 TCX' },
            { name: 'Blood Burgundy', hex: '#7f1d1d', tcx: '19-1525 TCX' },
            { name: 'Bruise Purple', hex: '#581c87', tcx: '19-3540 TCX' },
            { name: 'Tarnished Silver', hex: '#71717a', tcx: '17-4405 TCX' },
            { name: 'Bone White', hex: '#e7e5e4', tcx: '11-0602 TCX' },
            { name: 'Shadow Gray', hex: '#27272a', tcx: '19-0201 TCX' }
        ];
    } else if (keywords.includes('cyber') || keywords.includes('tech') || keywords.includes('digital')) {
        colors = [
            { name: 'Neon Cyan', hex: '#00ffff', tcx: '16-4535 TCX' },
            { name: 'Deep Black', hex: '#0a0a0a', tcx: '19-0303 TCX' },
            { name: 'Electric Purple', hex: '#a855f7', tcx: '18-3838 TCX' },
            { name: 'Chrome Silver', hex: '#c0c0c0', tcx: '14-4102 TCX' },
            { name: 'Acid Green', hex: '#10b981', tcx: '15-5534 TCX' },
            { name: 'Storm Gray', hex: '#4a5568', tcx: '17-3914 TCX' }
        ];
    } else if (keywords.includes('arctic') || keywords.includes('ice')) {
        colors = [
            { name: 'Pure White', hex: '#ffffff', tcx: '11-0601 TCX' },
            { name: 'Ice Blue', hex: '#dbeafe', tcx: '12-4306 TCX' },
            { name: 'Fog Gray', hex: '#d1d5db', tcx: '14-4102 TCX' },
            { name: 'Snow White', hex: '#f8fafc', tcx: '11-0602 TCX' },
            { name: 'Frost Silver', hex: '#e5e7eb', tcx: '12-4306 TCX' },
            { name: 'Glacier Blue', hex: '#bfdbfe', tcx: '13-4308 TCX' }
        ];
    } else {
        colors = [
            { name: 'Midnight Black', hex: '#0a0a0a', tcx: '19-0303 TCX' },
            { name: 'Pearl White', hex: '#f5f5f5', tcx: '11-0601 TCX' },
            { name: 'Stone Gray', hex: '#52525b', tcx: '17-3914 TCX' },
            { name: 'Deep Navy', hex: '#1e3a8a', tcx: '19-4028 TCX' },
            { name: 'Earth Brown', hex: '#78350f', tcx: '18-1048 TCX' },
            { name: 'Slate Blue', hex: '#475569', tcx: '18-4215 TCX' }
        ];
    }

    const newColor = colors[Math.floor(Math.random() * colors.length)];
    currentCollection.outfits[index].color = newColor;

    const card = document.querySelectorAll('.technical-card')[index];
    const swatch = card.querySelector('.color-swatch');
    const colorNameInput = card.querySelector('.color-name');
    const colorHexInput = card.querySelector('.color-hex');
    const colorTcxInput = card.querySelector('.color-tcx');

    paintSwatch(card, newColor.hex);
    colorNameInput.value = newColor.name;
    colorHexInput.value = newColor.hex;
    colorTcxInput.value = newColor.tcx;
}

function localRegenerateSilhouette(index) {
    const silhouettes = [
        'Oversized A-line with ventilation mesh panels and adjustable drawcords at waist',
        'Tapered fit with articulated construction and reinforced stress points throughout',
        'Boxy silhouette with dropped shoulders, extended back hem, and side slits',
        'Fluid drape with asymmetrical hem, hidden side closures, and bias-cut panels',
        'Structured fit with reinforced shoulder panels, modular pocket system, and internal boning',
        'Relaxed cut with adjustable cuff elements, convertible collar, and removable belt',
        'Cocoon silhouette with balloon sleeves and gathered waist detail',
        'Asymmetric wrap construction with diagonal seaming and adjustable ties',
        'Architectural fit with geometric paneling and structured shoulders',
        'Deconstructed layered design with raw edges and exposed seams'
    ];

    const newSilhouette = silhouettes[Math.floor(Math.random() * silhouettes.length)];
    currentCollection.outfits[index].silhouette = newSilhouette;

    const card = document.querySelectorAll('.technical-card')[index];
    const silhouetteInput = card.querySelector('.silhouette');
    silhouetteInput.value = newSilhouette;
}

function localRegenerateFabric(index) {
    const keywords = keywordInput.value.toLowerCase();
    let fabrics, gsms;

    if (keywords.includes('gothic')) {
        fabrics = ['Heavy Velvet', 'Silk Taffeta', 'Brocade Jacquard', 'Lace Overlay', 'Leather with Suede Backing', 'Structured Organza', 'Crushed Velvet', 'Duchess Satin'];
        gsms = ['420 GSM', '280 GSM', '380 GSM', '180 GSM', '650 GSM', '220 GSM', '450 GSM', '320 GSM'];
    } else if (keywords.includes('cyber') || keywords.includes('tech') || keywords.includes('digital')) {
        fabrics = ['Gore-Tex Nylon', 'Ripstop Polyester', 'Technical Mesh', 'Iridescent Coating', 'Waterproof Membrane', 'Reflective Fabric', 'Neoprene', 'Bonded Jersey'];
        gsms = ['320 GSM', '280 GSM', '200 GSM', '350 GSM', '300 GSM', '290 GSM', '380 GSM', '340 GSM'];
    } else if (keywords.includes('arctic') || keywords.includes('ice')) {
        fabrics = ['Merino Wool', 'Down-filled Nylon', 'Cashmere Blend', 'Technical Fleece', 'Insulated Membrane', 'Windproof Cotton', 'Alpaca Wool', 'Thermal Knit'];
        gsms = ['380 GSM', '420 GSM', '350 GSM', '320 GSM', '400 GSM', '360 GSM', '390 GSM', '410 GSM'];
    } else {
        fabrics = ['Premium Cotton', 'Wool Blend', 'Technical Nylon', 'Brushed Twill', 'Structured Canvas', 'Merino Wool', 'Linen Blend', 'Ponte Knit'];
        gsms = ['320 GSM', '380 GSM', '350 GSM', '340 GSM', '370 GSM', '330 GSM', '360 GSM', '390 GSM'];
    }

    const randomIndex = Math.floor(Math.random() * fabrics.length);
    const newFabric = fabrics[randomIndex];
    const newGsm = gsms[randomIndex];

    currentCollection.outfits[index].fabric = newFabric;
    currentCollection.outfits[index].gsm = newGsm;

    const card = document.querySelectorAll('.technical-card')[index];
    const fabricInput = card.querySelector('.fabric');
    const gsmInput = card.querySelector('.gsm');

    fabricInput.value = newFabric;
    gsmInput.value = newGsm;
}

function localRegenerateHardware(index) {
    const keywords = keywordInput.value.toLowerCase();
    let hardware;

    if (keywords.includes('gothic')) {
        hardware = ['Ornate Silver Closures', 'Victorian-style Buttons', 'Corset Boning', 'Decorative Chains', 'Gothic Cross Details', 'Filigree Clasps', 'Antique Brass Hooks', 'Cameo Brooches'];
    } else if (keywords.includes('cyber') || keywords.includes('tech') || keywords.includes('digital')) {
        hardware = ['YKK AquaGuard Zippers', '3M Reflective Tape', 'LED Strip Integration', 'Waterproof Snaps', 'Adjustable Tech Straps', 'RFID Blocking Pockets', 'Magnetic Closures', 'Carbon Fiber Details'];
    } else if (keywords.includes('arctic') || keywords.includes('ice')) {
        hardware = ['Minimal YKK Zippers', 'Hidden Snaps', 'Adjustable Drawcords', 'Concealed Closures', 'Tonal Buttons', 'Invisible Pockets', 'Magnetic Snaps', 'Elastic Toggles'];
    } else {
        hardware = ['Metal Buttons', 'YKK Zippers', 'Adjustable Straps', 'Hidden Snaps', 'Concealed Closures', 'Minimal Hardware', 'Horn Buttons', 'Leather Pulls'];
    }

    const newHardware = hardware[Math.floor(Math.random() * hardware.length)];
    currentCollection.outfits[index].hardware = newHardware;

    const card = document.querySelectorAll('.technical-card')[index];
    const hardwareInput = card.querySelector('.hardware');
    hardwareInput.value = newHardware;
}


// ---- Regeneration via Gemini (/api/regenerate-field) ----

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
        .replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function safeHex(hex) {
    return /^#[0-9a-f]{6}$/i.test(String(hex || '').trim()) ? String(hex).trim() : '#0a0a0a';
}

function paintSwatch(card, hex) {
    const h = safeHex(hex);
    const swatch = card.querySelector('.color-swatch');
    if (swatch) swatch.style.background = `linear-gradient(90deg,${h},${h}99)`;
    const dot = card.querySelector('.color-dot');
    if (dot) { dot.style.backgroundColor = h; dot.style.boxShadow = `0 0 8px ${h}66`; }
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = 'position:fixed;bottom:32px;left:50%;transform:translateX(-50%);background:rgba(30,30,40,0.95);color:#a1a1aa;border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:12px 24px;font-family:\'JetBrains Mono\',monospace;font-size:11px;letter-spacing:0.1em;z-index:9999;pointer-events:none;transition:opacity 0.4s;';
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 400); }, 3000);
}

function cardAt(index) {
    return document.querySelectorAll('.technical-card')[index];
}

// Calls Gemini for one field. Shows a loading state on the button. Returns the data, or null on failure.
async function callRegenAPI(field, btn, extra) {
    const label = btn ? btn.textContent : '';
    if (btn) { btn.textContent = '—'; btn.disabled = true; }
    try {
        const res = await fetch('/api/regenerate-field', {
            method: 'POST',
            headers: await apiHeaders(),
            body: JSON.stringify({
                field,
                keywords: keywordInput.value.trim() || currentCollection.themeName || '',
                themeName: themeNameInput.value,
                ...extra
            })
        });
        if (!res.ok) throw new Error(`regenerate ${field} failed with HTTP ${res.status}`);
        return await res.json();
    } catch (err) {
        console.warn(err);
        return null;
    } finally {
        if (btn) { btn.textContent = label; btn.disabled = false; }
    }
}

function regenOutfitField(field, index, btn) {
    return callRegenAPI(field, btn, { currentOutfit: currentCollection.outfits[index] });
}

async function regenerateDressName(index, btn) {
    const data = await regenOutfitField('name', index, btn);
    if (!data) return localRegenerateDressName(index);
    currentCollection.outfits[index].name = data.name;
    cardAt(index).querySelector('.dress-name').value = data.name;
}

async function regenerateColor(index, btn) {
    const data = await regenOutfitField('color', index, btn);
    if (!data) return localRegenerateColor(index);
    const color = { name: data.name, hex: data.hex, tcx: data.tcx };
    currentCollection.outfits[index].color = color;
    const card = cardAt(index);
    card.querySelector('.color-name').value = color.name;
    card.querySelector('.color-hex').value = color.hex;
    card.querySelector('.color-tcx').value = color.tcx;
    paintSwatch(card, color.hex);
}

async function regenerateSilhouette(index, btn) {
    const data = await regenOutfitField('silhouette', index, btn);
    if (!data) return localRegenerateSilhouette(index);
    currentCollection.outfits[index].silhouette = data.silhouette;
    cardAt(index).querySelector('.silhouette').value = data.silhouette;
}

async function regenerateFabric(index, btn) {
    const data = await regenOutfitField('fabric', index, btn);
    if (!data) return localRegenerateFabric(index);
    currentCollection.outfits[index].fabric = data.fabric;
    currentCollection.outfits[index].gsm = data.weight;
    const card = cardAt(index);
    card.querySelector('.fabric').value = data.fabric;
    card.querySelector('.gsm').value = data.weight;
}

async function regenerateWeight(index, btn) {
    const data = await regenOutfitField('weight', index, btn);
    if (!data) return showToast('Could not regenerate weight. Try again.');
    currentCollection.outfits[index].gsm = data.weight;
    cardAt(index).querySelector('.gsm').value = data.weight;
}

async function regenerateHardware(index, btn) {
    const data = await regenOutfitField('hardware', index, btn);
    if (!data) return localRegenerateHardware(index);
    currentCollection.outfits[index].hardware = data.hardware;
    cardAt(index).querySelector('.hardware').value = data.hardware;
}

// Collection title + the three narrative sections (buttons live in studio.js: data-regen-collection="<field>")
const COLLECTION_FIELD_INPUTS = {
    themeName: themeNameInput,
    atmosphere: atmosphereInput,
    protagonist: protagonistInput,
    philosophy: philosophyInput
};

async function regenerateCollectionField(field, btn) {
    const input = COLLECTION_FIELD_INPUTS[field];
    if (!input) return;
    const data = await callRegenAPI(field, btn, { narrative: currentCollection.narrative || {} });
    if (!data) return showToast('Could not regenerate right now. Try again.');
    input.value = data[field];
    if (field === 'themeName') {
        currentCollection.themeName = data[field];
    } else {
        currentCollection.narrative = currentCollection.narrative || {};
        currentCollection.narrative[field] = data[field];
    }
}

document.querySelectorAll('[data-regen-collection]').forEach(btn => {
    btn.addEventListener('click', () => regenerateCollectionField(btn.dataset.regenCollection, btn));
});

// Generate sketch prompts (sectioned)
function generateSketchPrompt(index) {
    const outfit = currentCollection.outfits[index];
    const theme = themeNameInput.value;
    const atmosphere = atmosphereInput.value;

    // PROMPT A: Color Flat ON Croquis (fashion figure)
    const illustrationPrompt = `FASHION ILLUSTRATION — COLOR FLAT WITH CROQUIS

COLLECTION: ${theme}
GARMENT: ${outfit.name}

DESIGN BRIEF:
${atmosphere}

SILHOUETTE:
${outfit.silhouette}

COLOR PALETTE:
Primary: ${outfit.color.name} (${outfit.color.hex}, Pantone ${outfit.color.tcx})

MATERIALS:
- Fabric: ${outfit.fabric} (${outfit.gsm})
- Hardware: ${outfit.hardware}

RENDERING STYLE:
Draw this garment ON A TALL, ELEGANT FASHION CROQUIS (9-head fashion figure). The figure must be clearly visible — this is NOT a flat technical drawing. Show the full body from head to toe wearing the garment.

REQUIREMENTS:
- MANDATORY: Draw the garment on a croquis/fashion figure (9-head proportion)
- Full COLOR illustration — use the exact color palette above
- Show the garment draped naturally on the body
- Head-to-toe rendering: face, hair, hands, shoes all visible
- Professional editorial fashion illustration style
- Accurate fabric texture and color representation
- Hardware (${outfit.hardware}) rendered with material precision
- Dynamic, elegant pose (contrapposto preferred)
- PURE WHITE BACKGROUND, clean editorial rendering
- Style references: Zara lookbook, Vogue editorial illustration`;

    // PROMPT B: B&W Technical Flat — exact mirror of Prompt A garment, no figure, no color
    const technicalPrompt = `TECHNICAL B&W FLAT — STRICT NO-FIGURE VERSION

IMPORTANT: DO NOT DRAW A HUMAN OR MANNEQUIN. 
This is a technical flat garment sketch ONLY.

THIS IS THE SAME GARMENT as the color fashion illustration (Prompt A).
Every seam, panel, closure, and pocket MUST BE IDENTICAL to the design.

═══════════════════════════════════════════════
GARMENT IDENTITY
═══════════════════════════════════════════════
Collection: ${theme}
Garment: ${outfit.name}
Silhouette: ${outfit.silhouette}
Fabric: ${outfit.fabric} (${outfit.gsm})
Hardware: ${outfit.hardware}

═══════════════════════════════════════════════
STRICT NEGATIVE CONSTRAINTS — DO NOT DRAW:
═══════════════════════════════════════════════
• NO human body, NO croquis, NO face, NO hands, NO feet
• NO mannequin, NO ghost figure, NO translucent body form
• NO hair, NO jewelry, NO accessories
• NO background elements, NO shadows, NO floor
• NO grey shading, NO realistic fabric textures
• NO COLOR

═══════════════════════════════════════════════
WHAT TO DRAW — TECHNICAL FLAT
═══════════════════════════════════════════════
Draw the garment lying flat on a white surface, perfectly symmetrical.
The proportions must match the Prompt A design exactly.

DESIGN DETAILS (Reproduce from Prompt A):
- Neckline, sleeves, and hem shapes from Prompt A
- Every visible seam and panel line
- Closures and hardware (${outfit.hardware}) at exact positions

═══════════════════════════════════════════════
CONSTRUCTION MARKINGS
═══════════════════════════════════════════════
- Topstitching: thin dashed lines (0.5pt)
- Main seams: solid thin lines (0.5pt)
- Outline: Bold black outline (1.5pt)
- Labels: Small text labels for "Pocket", "Zipper", "Hardware"

═══════════════════════════════════════════════
VIEWS REQUIRED
═══════════════════════════════════════════════
FRONT VIEW (Left) and BACK VIEW (Right) side-by-side.
Perfectly symmetrical alignment.

═══════════════════════════════════════════════
RENDERING STYLE
═══════════════════════════════════════════════
- PURE WHITE BACKGROUND
- Clean, crisp black line-work only
- Zero shadows, zero grey shading, zero fills
- Professional industry-standard techpack flat drawing`;



    // PROMPT C: 2D Pattern Map — Master Level Professional Spec
    const sil = outfit.silhouette.toLowerCase();
    const fab = outfit.fabric.toLowerCase();

    // ── Determine garment category from silhouette ──
    const isJacket = /jacket|blazer|coat|trench|parka|anorak|bomber|overcoat|double.breast/.test(sil);
    const isShirt = /shirt|blouse|button.down|tunic|cuff|placket|oxford/.test(sil) && !isJacket;
    const isTrousers = /trouser|pant|peg|wide.leg|tapered|palazzo|cargo|jogger|culotte/.test(sil);
    const isSkirt = /skirt|a.line|pencil skirt|maxi skirt|mini skirt|flare skirt|pleated skirt/.test(sil);
    const isDress = /dress|gown|jumpsuit|romper|shift|wrap dress|slip dress/.test(sil);
    const hasSleeves = /sleeve|long sleeve|short sleeve|bishop|bell sleeve|raglan|kimono sleeve|set.in/.test(sil);
    const hasCollar = /collar|lapel|notch|peak|mandarin|stand|cowl neck|turtleneck/.test(sil);
    const hasYoke = /yoke|panel|bib/.test(sil);
    const hasPockets = /pocket|cargo|patch pocket|welt|side pocket/.test(sil);
    const isAsymmet = /asymmet|drape|wrap|one.shoulder|diagonal/.test(sil);
    const isBias = /bias|draped|cowl|fluid/.test(sil) || /silk|charmeuse|crepe/.test(fab);
    const hasVolume = /volume|gather|ruffle|flare|circular|peplum|balloon|tuck/.test(sil);
    const hasBoning = /corset|boning|bustier|structured/.test(sil);
    const hasLining = /lining|lined|satin lining/.test(sil) || isJacket;

    // ── Build the garment-specific pattern pieces list ──
    let piecesList = '';
    let dartNotes = '';
    let constructionNotes = '';

    if (isJacket) {
        piecesList = `
• FRONT BODY (Left) — CUT 2 / SELF — includes lapel shape
• FRONT BODY (Right) — CUT 2 / SELF — extension for buttons (3cm)
• BACK BODY — CUT 1 ON FOLD / SELF — with CB seam contouring
• SIDE PANEL (Front + Back) — CUT 2 / SELF — princess seam shaping
• BACK FACING — CUT 2 / INTERFACING
• FRONT FACING (Lapel facing) — CUT 2 / INTERFACING
• UNDER COLLAR — CUT 2 / INTERFACING — 45° bias grain, pad stitched
• TOP COLLAR — CUT 2 / SELF
${hasSleeves ? '• SLEEVE (Upper + Under) — CUT 2 EACH / SELF\n• SLEEVE LINING — CUT 2 / LINING' : ''}
${hasLining ? '• FULL LINING (Front, Back, Side) — CUT per body / LINING' : ''}`;
        dartNotes = `
• Chest dart transferred to princess seam
• Waist suppression (1.5–2cm side seam intake)
• Sleeve head notches: 1 front, 2 back cap`;
        constructionNotes = `
• Interfacing: Fuse to facings and under collar
• Pad stitching: hatching on under collar and lapel roll
• Button positions: ○ drill holes at CF`;

    } else if (isShirt) {
        piecesList = `
• FRONT BODY — CUT 2 / SELF — includes 2.5cm placket extension
• BACK BODY — ${hasYoke ? 'CUT 1 ON FOLD / SELF — join line for yoke' : 'CUT 1 ON FOLD / SELF'}
${hasYoke ? '• BACK YOKE — CUT 2 / SELF — (Inner + Outer yoke layer)\n• FRONT YOKE — CUT 2 / SELF (if applicable)' : ''}
• COLLAR STAND — CUT 2 / SELF + 1 / INTERFACING
• COLLAR LEAF — CUT 2 / SELF + 1 / INTERFACING
${hasSleeves ? '• SHIRT SLEEVE — CUT 2 / SELF — includes tower placket marking\n• CUFF — CUT 4 / SELF + 2 / INTERFACING' : ''}
• FRONT PLACKET FACING — CUT 2 / SELF`;
        dartNotes = `
• Back pleats (box/knife) at yoke join line — marked with arrows
• Sleeve pleats at cuff join — 2 small pleats directed toward placket
• No bust darts — ease provided through side seam and armscye`;
        constructionNotes = `
• Tower placket: detailed 2D diagram for sleeve vent
• Interfacing: Stand, Leaf, Cuffs, and Placket edge
• Hem: 1cm double-rolled shirt-tail hem`;

    } else if (isTrousers) {
        piecesList = `
• FRONT TROUSER PANEL — CUT 2 / SELF
• BACK TROUSER PANEL — CUT 2 / SELF — rise 3.5cm deeper than front
• WAISTBAND — CUT 2 ON FOLD / SELF
• WAISTBAND INTERFACING — CUT 1 / INTERFACING
• FRONT FLY FACING + J-STITCH MAP — CUT 2 / SELF
${hasPockets ? '• FRONT POCKET BAG — CUT 4 / LINING\n• POCKET FACING — CUT 2 / SELF' : ''}
• BELT LOOP — CUT 1 STRIP (7cm x 1cm pieces) / SELF`;
        dartNotes = `
• Front pleats/darts per design
• Back darts — 2 pairs at waist, symmetric to CB
• Crotch curve concierge markings ( concavity notes)`;
        constructionNotes = `
• Inseam/Outseam matching notches
• Fly construction: J-stitch path marked in blue dashed line
• Hem turn-up: 4cm`;

    } else if (isSkirt) {
        piecesList = `
• FRONT SKIRT — CUT 1 ON FOLD / SELF
• BACK SKIRT — CUT 2 / SELF — CB zip opening marked
• WAISTBAND — CUT 2 / SELF
• WAISTBAND INTERFACING — CUT 1 / INTERFACING
${hasVolume ? '• SLASHED RADIATING PANELS — show spread amount in cm' : ''}`;
        dartNotes = `
• Front darts stop 5cm above hip
• Back darts stop 3cm above hip (fullness distribution)`;
        constructionNotes = `
• CB Zip: 20cm notch
• Side seam balance notches at hip line`;

    } else {
        piecesList = `
• FRONT BODICE — CUT ${isAsymmet ? '2' : '1 ON FOLD'} / SELF
• BACK BODICE — CUT 2 / SELF
• FRONT SKIRT — CUT ${isAsymmet ? '2' : '1 ON FOLD'} / SELF
• BACK SKIRT — CUT 2 / SELF
${hasSleeves ? '• SLEEVE — CUT 2 / SELF' : ''}
${hasCollar ? '• COLLAR — CUT 2 / SELF + 1 / INTERFACING' : ''}
${hasBoning ? '• BONING CASING STRIPS — CUT 8–10 / TWILL TAPE' : ''}`;
        dartNotes = `
• Bust dart manipulation per Armstrong
• Princess seams or waist darts clearly shown
• Dart points stop 2.5cm from apex`;
        constructionNotes = `
• Neckline facing: mirrors bodice neckline
• Grain: ${isBias ? '45° bias' : 'straight'}`;
    }

    const patternPrompt = `2D FLAT PATTERN MAP — MASTER LEVEL TECHNICAL SPEC
System: Bunka CAD · Armstrong Expert · Aldrich Metric · ISO TechPack Standards

═══════════════════════════════════════════════
PROJECT DATA (Title Block - Industry Standard)
═══════════════════════════════════════════════
PROJECT: ${theme} - ${outfit.name}
BLOCK: ${isJacket ? 'Tailored Coat' : isShirt ? 'Men\'s/Women\'s Shirt' : isTrousers ? 'Classic Trouser' : 'Basic Sloper'}
SIZE: UK 12 / EU 40 / US 8
DATE: ${new Date().toLocaleDateString('en-GB')}
UNITS: Metric (cm)
PIECE COUNT: ${isJacket ? '12-16' : isShirt ? '10-12' : '6-8'}

REFERENCE SCALE: Include a horizontal 10cm / 4in reference scale bar at the bottom right.

CROSS-REFERENCE: The pattern pieces below MUST produce the EXACT garment design shown in the color illustration and technical flat. Proportions, seams, and details must be 1:1.

═══════════════════════════════════════════════
REQUIRED PATTERN PIECES FOR THIS DESIGN
═══════════════════════════════════════════════
${piecesList}

═══════════════════════════════════════════════
EXPERT OPERATIONS (Armstrong + Hollen)
═══════════════════════════════════════════════
• TRUEING & BLENDING: All seam lines must be mathematically "trued" (matching lengths) and "blended" (smooth curves at joins).
• SPRINGING: All dart bases must be "sprung" (angled seam allowance) to ensure they catch in the seam properly when folded.
• SLASH & SPREAD: ${hasVolume ? 'Added fullness indicated by radiating dashed red lines with spread width (e.g., "Spread 5cm") labeled.' : 'Not required for this silhouette.'}
• PIVOT POINT (•): Shown at the bust apex for all dart rotations.

═══════════════════════════════════════════════
CONSTRUCTION JOIN ARROWS (Join Logic)
═══════════════════════════════════════════════
Draw small light grey arrows (⇢) between matching edges of pieces (e.g., shoulder front to shoulder back) to indicate join sequence.

═══════════════════════════════════════════════
DART & SHAPING DATA
═══════════════════════════════════════════════
${dartNotes}

═══════════════════════════════════════════════
TECHNICAL MARKINGS (ISO 4915 / Armstrong)
═══════════════════════════════════════════════
• GRAIN LINE (↕): Double-headed arrow, dark grey, labeled "STRAIGHT GRAIN" or "BIAS".
• CF / CB: Center lines shown as thin vertical dashed lines.
• FOLD LINE (— · — · —): Blue dash-dot line.
• SA (1.5cm): Outer dashed boundary labeled "SA 1.5cm".
• NOTCHES: ▷ = Front, ▷▷ = Back, ▷▷▷ = Sleeve back cap.
• DRILL HOLES (○): 6mm circles for dart points, pocket placement, buttons (${outfit.hardware}).

═══════════════════════════════════════════════
LABELS & CODES (inside each piece)
═══════════════════════════════════════════════
Line 1: PIECE NAME (Bold Uppercase)
Line 2: CUT ×[Number] / [Fabric: SELF, LINING, or INTERFACING]
Line 3: ISO Seam Code (e.g., SSa, LSa, FSa)

═══════════════════════════════════════════════
LAYOUT & EXTERNAL DATA
═══════════════════════════════════════════════
• ALIGNMENT: Arranged across a professional drafting grid (small 1x1cm grey dots).
• TITLE BLOCK: Rectangular box in bottom right containing the Project Data section above.
• RENDERING: PURE WHITE background, sharp vector line quality (0.5pt black for seams, 0.75pt dashed for SA, 0.75pt blue for folds).
• NO body, NO illustration, NO shading — only flat, precise 2D geometry.
• Style: Look like a CAD output from Lectra, Gerber, or Clo3D 2D window.`;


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
    togglePatternBtn?.classList.remove('active');
}

function showTechnicalMode() {
    illustrationPromptSection.classList.add('hidden');
    technicalPromptSection.classList.remove('hidden');
    patternPromptSection.classList.add('hidden');
    toggleIllustrationBtn.classList.remove('active');
    toggleTechnicalBtn.classList.add('active');
    togglePatternBtn?.classList.remove('active');
}

function showPatternMode() {
    illustrationPromptSection.classList.add('hidden');
    technicalPromptSection.classList.add('hidden');
    patternPromptSection.classList.remove('hidden');
    toggleIllustrationBtn.classList.remove('active');
    toggleTechnicalBtn.classList.remove('active');
    togglePatternBtn?.classList.add('active');
}

toggleIllustrationBtn?.addEventListener('click', showIllustrationMode);
toggleTechnicalBtn?.addEventListener('click', showTechnicalMode);
togglePatternBtn?.addEventListener('click', showPatternMode);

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
    const allPrompts = `${illustrationText.textContent} \n\n${'='.repeat(80)} \n\n${technicalText.textContent} \n\n${'='.repeat(80)} \n\n${patternText.textContent} `;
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
    const keywordError = document.getElementById('keyword-error');
    if (keywordError) keywordError.classList.add('hidden');

    if (!keywords) {
        if (keywordError) keywordError.classList.remove('hidden');
        return;
    }

    // Check generation quota (gated by studio.js via window.__auraCheckGenerate)
    if (typeof window.__auraCheckGenerate === 'function') {
        const allowed = await window.__auraCheckGenerate();
        if (!allowed) return; // limit modal already shown by studio.js
    }

    magicBtn.textContent = '✨ Generating...';
    magicBtn.disabled = true;
    showLoading();

    try {
        // Step 1: Theme
        setLoadingStep(0);
        
        // Step 2: Narrative
        setLoadingStep(1);
        const narrative = await generateNarrative(keywords);
        const themeName = (narrative.themeName && narrative.themeName.trim()) || generateThemeName(keywords);

        // Step 3: Outfits
        setLoadingStep(2);
        const outfits = await generateOutfits(keywords, themeName);

        // Step 4: Render
        setLoadingStep(3);

        Object.assign(currentCollection, {
            themeName: themeName,
            narrative: narrative,
            outfits: outfits
        });
        window.currentCollection = currentCollection;

        // Populate editable fields
        themeNameInput.value = themeName;
        atmosphereInput.value = narrative.atmosphere;
        protagonistInput.value = narrative.protagonist;
        philosophyInput.value = narrative.philosophy;


        // Render outfits
        renderOutfits();

        showResults();
        magicBtn.textContent = '✦  Generate Collection';
        magicBtn.disabled = false;
        hideLoading();

        resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Refresh the usage counter shown in the header
        if (typeof window.__auraRefreshUsage === 'function') window.__auraRefreshUsage();

        // Step 5: Moodboard (async, non-blocking)
        generateMoodboard(keywords, themeName);

    } catch (error) {
        console.error('Generation error:', error);
        hideLoading();

        if (error.limitReached) {
            magicBtn.textContent = '✦  Generate Collection';
            magicBtn.disabled = false;
            if (typeof window.__auraShowLimit === 'function') window.__auraShowLimit();
            return;
        }

        // Show a soft non-blocking toast instead of a native browser alert
        const toast = document.createElement('div');
        toast.textContent = 'AI unavailable — loading fallback collection.';
        toast.style.cssText = 'position:fixed;bottom:32px;left:50%;transform:translateX(-50%);background:rgba(30,30,40,0.95);color:#a1a1aa;border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:12px 24px;font-family:\'JetBrains Mono\',monospace;font-size:11px;letter-spacing:0.1em;z-index:9999;pointer-events:none;transition:opacity 0.4s;';
        document.body.appendChild(toast);
        setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 400); }, 3000);

        // Use fallback if API fails
        const themeName = generateThemeName(keywords);
        const narrative = generateFallbackNarrative(keywords);
        const outfits = generateFallbackOutfits(keywords, themeName);

        Object.assign(currentCollection, {
            themeName: themeName,
            narrative: narrative,
            outfits: outfits
        });
        window.currentCollection = currentCollection;

        themeNameInput.value = themeName;
        atmosphereInput.value = narrative.atmosphere;
        protagonistInput.value = narrative.protagonist;
        philosophyInput.value = narrative.philosophy;

        renderOutfits();
        showResults();

        magicBtn.textContent = '✦  Generate Collection';
        magicBtn.disabled = false;
    }

});

// ── MOODBOARD GENERATION ─────────────────────────────────────

let currentMoodboard = null;

async function generateMoodboard(keywords, themeName) {
    const section = document.getElementById('moodboard-section');
    if (section) section.style.opacity = '0.5';

    try {
        const res = await fetch('/api/generate-moodboard', {
            method: 'POST',
            headers: await apiHeaders(),
            body: JSON.stringify({ keywords, themeName })
        });

        if (!res.ok) throw new Error('API error');
        const data = await res.json();
        currentMoodboard = data;
        renderMoodboard(data);
    } catch (err) {
        console.warn('Moodboard generation failed, using fallback', err);
        // Graceful fallback — leave placeholder dashes
    } finally {
        if (section) section.style.opacity = '1';
    }
}

function renderMoodboard(mb) {
    const grid = document.getElementById('moodboard-grid');
    if (!grid) return;
    grid.innerHTML = '';

    // ── Card 1: Collection Overview ────────────────────────
    const overviewCard = document.createElement('div');
    overviewCard.className = 'technical-card';
    overviewCard.innerHTML = `
        <div class="color-swatch" style="background:linear-gradient(90deg,var(--accent-rose),var(--accent-violet));"></div>
        <div class="card-body">
            <div class="card-number">Mb. 01 / 04</div>
            <div style="font-family:'Cormorant Garamond',serif;font-size:20px;font-style:italic;color:var(--text-white);margin-bottom:16px;line-height:1.2;">
                Collection Overview
            </div>
            <div class="card-spec-row">
                <div class="card-spec">
                    <span class="card-spec-key">Mood</span>
                    <div style="font-size:13px;color:var(--text-soft);line-height:1.5;padding-top:4px;">${mb.mood || '—'}</div>
                </div>
                <div class="card-spec">
                    <span class="card-spec-key">Season</span>
                    <div style="font-size:13px;color:var(--text-soft);padding-top:4px;">${mb.season || '—'}</div>
                </div>
                <div class="card-spec">
                    <span class="card-spec-key">Market</span>
                    <div style="font-size:13px;color:var(--text-soft);padding-top:4px;">${mb.market || '—'}</div>
                </div>
                <div class="card-spec" style="border-bottom:none;">
                    <span class="card-spec-key">Style Direction</span>
                    <div style="font-size:13px;color:var(--text-soft);line-height:1.5;padding-top:4px;">${mb.styleDirection || '—'}</div>
                </div>
            </div>
        </div>
        <div class="card-actions">
            <span class="mono" style="font-size:8px;letter-spacing:0.15em;color:var(--text-dim);text-transform:uppercase;">Creative Direction</span>
        </div>
    `;
    grid.appendChild(overviewCard);

    // ── Card 2: Color Story ────────────────────────────────
    const colorCard = document.createElement('div');
    colorCard.className = 'technical-card';
    const palette = (mb.colorStory || []).map(c => `
        <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border-dim);">
            <div style="width:28px;height:28px;border-radius:6px;background:${c.hex};flex-shrink:0;box-shadow:0 0 8px ${c.hex}44;"></div>
            <div style="flex:1;">
                <div style="font-size:12px;color:var(--text-soft);">${c.name}</div>
                <div class="mono" style="font-size:9px;color:var(--text-muted);">${c.hex} &nbsp;·&nbsp; ${c.role}</div>
            </div>
        </div>
        `).join('');
    // Build a combined gradient for the color strip
    const gradientStops = (mb.colorStory || []).map((c, i, arr) => `${c.hex} ${Math.round(i / (arr.length - 1) * 100)}%`).join(', ');
    colorCard.innerHTML = `
        <div class="color-swatch" style="background:linear-gradient(90deg,${gradientStops || 'var(--accent-rose)'});"></div>
        <div class="card-body">
            <div class="card-number">Mb. 02 / 04</div>
            <div style="font-family:'Cormorant Garamond',serif;font-size:20px;font-style:italic;color:var(--text-white);margin-bottom:16px;line-height:1.2;">
                Color Story
            </div>
            <div>${palette}</div>
        </div>
        <div class="card-actions">
            <span class="mono" style="font-size:8px;letter-spacing:0.15em;color:var(--text-dim);text-transform:uppercase;">Pantone Palette</span>
        </div>
    `;
    grid.appendChild(colorCard);

    // ── Card 3: Visual References ──────────────────────────
    const refsCard = document.createElement('div');
    refsCard.className = 'technical-card';
    const refItems = (mb.visualReferences || []).map((ref, i) => `
        <div style="display:flex;align-items:flex-start;gap:10px;padding:8px 0;border-bottom:1px solid var(--border-dim);">
            <span class="mono" style="font-size:9px;color:var(--accent-rose);width:20px;flex-shrink:0;padding-top:2px;">0${i + 1}</span>
            <span style="font-size:13px;color:var(--text-soft);line-height:1.5;">${ref}</span>
        </div>
        `).join('');
    refsCard.innerHTML = `
        <div class="color-swatch" style="background:linear-gradient(90deg,var(--accent-gold),var(--accent-rose));"></div>
        <div class="card-body">
            <div class="card-number">Mb. 03 / 04</div>
            <div style="font-family:'Cormorant Garamond',serif;font-size:20px;font-style:italic;color:var(--text-white);margin-bottom:16px;line-height:1.2;">
                Visual References
            </div>
            <div>${refItems}</div>
        </div>
        <div class="card-actions">
            <span class="mono" style="font-size:8px;letter-spacing:0.15em;color:var(--text-dim);text-transform:uppercase;">Inspiration Sources</span>
        </div>
    `;
    grid.appendChild(refsCard);

    // ── Card 4: Moodboard Prompt ───────────────────────────
    const promptCard = document.createElement('div');
    promptCard.className = 'technical-card';
    promptCard.innerHTML = `
        <div class="color-swatch" style="background:linear-gradient(90deg,var(--accent-violet),#6366f1);"></div>
        <div class="card-body">
            <div class="card-number">Mb. 04 / 04</div>
            <div style="font-family:'Cormorant Garamond',serif;font-size:20px;font-style:italic;color:var(--text-white);margin-bottom:16px;line-height:1.2;">
                Moodboard Prompt
            </div>
            <div class="card-spec-row">
                <div class="card-spec" style="border-bottom:none;">
                    <span class="card-spec-key">Midjourney / DALL-E Prompt</span>
                    <p class="mono mb-prompt-preview" style="font-size:10px;color:var(--text-muted);line-height:1.7;margin-top:8px;white-space:pre-wrap;"></p>
                </div>
            </div>
        </div>
        <div class="card-actions">
            <button class="card-btn card-btn-primary mb-open-prompt-btn" style="width:100%;">✦ Copy Full Prompt</button>
        </div>
    `;
    const promptPreviewEl = promptCard.querySelector('.mb-prompt-preview');
    const fullPrompt = mb.midjourneyPrompt || '';
    promptPreviewEl.textContent = fullPrompt.length > 220 ? fullPrompt.substring(0, 220) + '…' : fullPrompt;
    grid.appendChild(promptCard);

    promptCard.querySelector('.mb-open-prompt-btn').addEventListener('click', () => {
        const text = mb.midjourneyPrompt || '';
        navigator.clipboard.writeText(text).then(() => {
            const btn = promptCard.querySelector('.mb-open-prompt-btn');
            btn.textContent = '✓ Copied!';
            setTimeout(() => btn.textContent = '✦ Copy Full Prompt', 2000);
        });
    });

    const promptEl = document.getElementById('moodboard-prompt-text');
    if (promptEl) promptEl.textContent = mb.midjourneyPrompt || '';

    const modalMood = document.getElementById('mb-modal-mood');
    const modalSeason = document.getElementById('mb-modal-season');
    if (modalMood) modalMood.textContent = mb.mood || '—';
    if (modalSeason) modalSeason.textContent = mb.season || '—';

    const modalColors = document.getElementById('mb-modal-colors');
    if (modalColors && mb.colorStory) {
        modalColors.innerHTML = '';
        mb.colorStory.forEach(c => {
            const dot = document.createElement('div');
            dot.style.cssText = `flex:1; background:${c.hex}; border-radius:4px;`;
            dot.title = c.name;
            modalColors.appendChild(dot);
        });
    }
}


// Moodboard modal open/close
const moodboardModal = document.getElementById('moodboard-modal');
const viewMoodboardPromptBtn = document.getElementById('view-moodboard-prompt-btn');

if (viewMoodboardPromptBtn) {
    viewMoodboardPromptBtn.addEventListener('click', () => {
        if (!currentMoodboard) {
            alert('Moodboard is still generating — please wait a moment.');
            return;
        }
        moodboardModal.classList.remove('hidden');
    });
}

document.getElementById('close-moodboard-modal')?.addEventListener('click', () => {
    moodboardModal.classList.add('hidden');
});
document.getElementById('close-moodboard-btn')?.addEventListener('click', () => {
    moodboardModal.classList.add('hidden');
});
moodboardModal?.addEventListener('click', (e) => {
    if (e.target === moodboardModal) moodboardModal.classList.add('hidden');
});

// Copy moodboard prompt
document.getElementById('copy-moodboard-prompt')?.addEventListener('click', () => {
    const text = document.getElementById('moodboard-prompt-text')?.textContent;
    if (text) {
        navigator.clipboard.writeText(text).then(() => {
            const btn = document.getElementById('copy-moodboard-prompt');
            btn.textContent = '✓ Copied!';
            setTimeout(() => btn.textContent = 'Copy Midjourney Prompt', 2000);
        });
    }
});
document.getElementById('copy-moodboard-all')?.addEventListener('click', () => {
    const text = document.getElementById('moodboard-prompt-text')?.textContent;
    if (text) {
        navigator.clipboard.writeText(text).then(() => {
            const btn = document.getElementById('copy-moodboard-all');
            btn.textContent = '✓ Copied!';
            setTimeout(() => btn.textContent = '✦ Copy Full Prompt', 2000);
        });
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
    doc.text("AURA DESIGN STUDIO", margin, 18);

    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    setColor(C.lightGray);
    doc.text('PERSONAL ASSISTANT  /  TECHPACK DOCUMENT', margin, 27);

    // Exporter info — right aligned
    doc.setFontSize(7);
    setColor(C.midGray);
    const dateStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    doc.text(`Prepared for: ${exporterName || 'Designer'}   | ${dateStr} `, pageWidth - margin, 27, { align: 'right' });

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
    doc.text(`Keywords: ${keywordInput.value.trim()} `, margin, yPos + 5);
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
        doc.text(`${numeral}.  ${title.toUpperCase()} `, margin, yPos);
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
        doc.text(`OUTFIT ${String(index + 1).padStart(2, '0')}  —  ${outfit.name.toUpperCase()} `, margin + 3, yPos + 4);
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
        doc.text(`Pantone ${outfit.color.tcx}   ${outfit.color.hex} `, margin + 32, yPos + 10);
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

        const illPrompt = `Collection: ${theme}  | Garment: ${outfit.name}  | Silhouette: ${outfit.silhouette}  | Color: ${outfit.color.name} (${outfit.color.hex}, Pantone ${outfit.color.tcx})  | Fabric: ${outfit.fabric} (${outfit.gsm})  | Hardware: ${outfit.hardware}  | Rendering: Professional color fashion illustration on a croquis figure.Full body, head - to - toe.Accurate fabric texture and color representation.Pure white background.Industry - standard fashion illustration format.`;

        const techPrompt = `Collection: ${theme}  | Garment: ${outfit.name}  | Silhouette: ${outfit.silhouette}  | Fabric: ${outfit.fabric}  | Weight: ${outfit.gsm}  | Hardware: ${outfit.hardware}  | Rendering: Clean black and white technical flat drawing.No croquis or body form.Garment shown flat.Front and back views side - by - side.All seams, topstitching and hardware placement visible.Pure white background.`;

        const patPrompt = `Collection: ${theme}  | Garment: ${outfit.name}  | Silhouette: ${outfit.silhouette}  | Fabric: ${outfit.fabric}  | Weight: ${outfit.gsm}  | Hardware: ${outfit.hardware}  | Rendering: Professional 2D pattern cutting diagram.Front, back, sleeves, collar, pocket pieces shown.Grain line arrows, notches, seam allowance indicators(1.5cm), pattern piece labels(CUT 1 ON FOLD).Pure white background.`;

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
        doc.text(`Page ${i} of ${pageCount} `, pageWidth - margin, 289, { align: 'right' });
        doc.text("Aura Design Studio  |  Professional Techpack", margin, 289);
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

// Global hook to restore saved collections from Next.js
window.restoreCollection = function (collectionData, keyword) {
    // 1. Update global state
    Object.assign(window.currentCollection, collectionData);
    
    // 2. Set the UI elements
    const keywordInput = document.getElementById('keyword-input');
    const themeNameLabel = document.getElementById('theme-name-label');
    
    if (keywordInput && keyword) keywordInput.value = keyword;
    if (themeNameLabel) themeNameLabel.innerText = window.currentCollection.themeName || 'RESTORED COLLECTION';

    // 3. Render
    // Populate narrative fields from restored collection data
    if (themeNameInput) themeNameInput.value = window.currentCollection.themeName || '';
    if (atmosphereInput) atmosphereInput.value = window.currentCollection.narrative?.atmosphere || '';
    if (protagonistInput) protagonistInput.value = window.currentCollection.narrative?.protagonist || '';
    if (philosophyInput) philosophyInput.value = window.currentCollection.narrative?.philosophy || '';
    renderOutfits();
    showResults();
    
    // Hide the save button since it's already saved
    const saveBtn = document.getElementById('save-library-btn');
    if (saveBtn) saveBtn.classList.add('hidden');
};
