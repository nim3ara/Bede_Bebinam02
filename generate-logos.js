const fs = require('fs');
const path = require('path');

const outDir = path.join(process.cwd(), 'public', 'logos');

if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

// Colors
const colors = {
    bg: '#050505',
    purple: '#a855f7',
    cyan: '#22d3ee',
    white: '#ededed'
};

const commonStyle = `
    <style>
        .neon-purple { stroke: ${colors.purple}; stroke-width: 4; fill: none; filter: drop-shadow(0 0 5px ${colors.purple}); }
        .neon-cyan { stroke: ${colors.cyan}; stroke-width: 4; fill: none; filter: drop-shadow(0 0 5px ${colors.cyan}); }
        .fill-cyan { fill: ${colors.cyan}; stroke: none; filter: drop-shadow(0 0 8px ${colors.cyan}); }
        .glass { fill: rgba(255, 255, 255, 0.05); stroke: rgba(255, 255, 255, 0.1); stroke-width: 1; }
        .text { font-family: sans-serif; fill: ${colors.white}; font-weight: bold; }
    </style>
`;

const logos = [
    {
        name: 'concept_1_ai_vision.svg',
        content: `
            <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <rect width="512" height="512" fill="${colors.bg}" rx="60" />
                ${commonStyle}
                <!-- Eye -->
                <path class="neon-purple" d="M100,256 Q256,100 412,256 Q256,412 100,256 Z" stroke-linecap="round" />
                <circle class="neon-cyan" cx="256" cy="256" r="80" />
                <!-- Play Pupil -->
                <path class="fill-cyan" d="M240,220 L290,256 L240,292 Z" />
            </svg>
        `
    },
    {
        name: 'concept_2_persian_b.svg',
        content: `
            <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <rect width="512" height="512" fill="${colors.bg}" rx="60" />
                ${commonStyle}
                <!-- Stylized B (Persian Ba) -->
                <path class="neon-purple" d="M350,200 Q350,300 150,300" stroke-linecap="round" />
                <!-- Dot -->
                <circle class="fill-cyan" cx="250" cy="350" r="20" />
                <!-- Film Strip effects on the curve -->
                <rect x="330" y="210" width="10" height="10" fill="${colors.cyan}" opacity="0.8" />
                <rect x="330" y="240" width="10" height="10" fill="${colors.cyan}" opacity="0.8" />
                <rect x="320" y="270" width="10" height="10" fill="${colors.cyan}" opacity="0.8" />
            </svg>
        `
    },
    {
        name: 'concept_3_portal_lens.svg',
        content: `
            <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <rect width="512" height="512" fill="${colors.bg}" rx="60" />
                ${commonStyle}
                <!-- Portal Lens -->
                <circle class="neon-purple" cx="256" cy="256" r="180" stroke-dasharray="20 10" />
                <circle class="neon-cyan" cx="256" cy="256" r="140" stroke-width="2" />
                <circle class="glass" cx="256" cy="256" r="140" />
                <circle class="neon-purple" cx="256" cy="256" r="60" />
                <path class="fill-cyan" d="M256,220 L260,200 L256,180 L252,200 Z" opacity="0.8">
                    <animateTransform attributeName="transform" type="rotate" from="0 256 256" to="360 256 256" dur="5s" repeatCount="indefinite" />
                </path>
            </svg>
        `
    },
    {
        name: 'concept_4_bb_monogram.svg',
        content: `
            <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <rect width="512" height="512" fill="${colors.bg}" rx="60" />
                ${commonStyle}
                <!-- BB Monogram -->
                <text x="160" y="320" font-size="200" fill="${colors.purple}" font-family="Arial" font-weight="bold" opacity="0.8">B</text>
                <text x="260" y="320" font-size="200" fill="${colors.cyan}" font-family="Arial" font-weight="bold" opacity="0.8">B</text>
                <!-- Play triangle in negative space/overlay -->
                <path class="neon-purple" d="M150,150 L256,256 L150,362" fill="none" />
                <path class="neon-cyan" d="M362,150 L256,256 L362,362" fill="none" />
            </svg>
        `
    },
    {
        name: 'concept_5_neon_reel.svg',
        content: `
            <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <rect width="512" height="512" fill="${colors.bg}" rx="60" />
                ${commonStyle}
                <!-- Reel -->
                <circle class="neon-purple" cx="256" cy="256" r="160" />
                <circle class="neon-cyan" cx="256" cy="256" r="40" />
                <line x1="256" y1="96" x2="256" y2="416" class="neon-purple" stroke-width="2" />
                <line x1="96" y1="256" x2="416" y2="256" class="neon-purple" stroke-width="2" />
                <circle class="fill-cyan" cx="256" cy="156" r="15" />
                <circle class="fill-cyan" cx="356" cy="256" r="15" />
                <circle class="fill-cyan" cx="256" cy="356" r="15" />
                <circle class="fill-cyan" cx="156" cy="256" r="15" />
            </svg>
        `
    },
    {
        name: 'concept_6_neural_lens.svg',
        content: `
            <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <rect width="512" height="512" fill="${colors.bg}" rx="60" />
                ${commonStyle}
                <!-- Neural Network Nodes -->
                <circle class="neon-purple" cx="256" cy="256" r="100" />
                <circle cx="256" cy="180" r="10" fill="${colors.cyan}" />
                <circle cx="330" cy="280" r="10" fill="${colors.cyan}" />
                <circle cx="180" cy="280" r="10" fill="${colors.cyan}" />
                <line x1="256" y1="180" x2="330" y2="280" stroke="${colors.purple}" stroke-width="2" />
                <line x1="330" y1="280" x2="180" y2="280" stroke="${colors.purple}" stroke-width="2" />
                <line x1="180" y1="280" x2="256" y2="180" stroke="${colors.purple}" stroke-width="2" />
                <!-- Central Node -->
                <circle class="fill-cyan" cx="256" cy="256" r="20" />
            </svg>
        `
    },
    {
        name: 'concept_7_glass_ticket.svg',
        content: `
            <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <rect width="512" height="512" fill="${colors.bg}" rx="60" />
                ${commonStyle}
                <!-- Ticket Shape -->
                <path class="glass" d="M150,150 L362,150 L362,220 A20,20 0 0,0 362,260 L362,362 L150,362 L150,260 A20,20 0 0,0 150,220 L150,150 Z" />
                <path class="neon-purple" d="M150,150 L362,150 L362,220 A20,20 0 0,0 362,260 L362,362 L150,362 L150,260 A20,20 0 0,0 150,220 L150,150 Z" />
                <!-- Play Icon inside -->
                <path class="fill-cyan" d="M230,220 L290,256 L230,292 Z" />
            </svg>
        `
    }
];

// Write files
logos.forEach(logo => {
    fs.writeFileSync(path.join(outDir, logo.name), logo.content.trim());
    console.log(`Generated ${logo.name}`);
});
