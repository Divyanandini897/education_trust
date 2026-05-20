const https = require('https');
const fs = require('fs');

https.get('https://www.northgarden.com/_next/static/css/cb1c1ee1e4c930a9.css', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Extract colors (hex, rgb, rgba, hsl)
    const colorMatches = [...data.matchAll(/#([0-9a-fA-F]{3,8})|rgba?\([^)]+\)|hsla?\([^)]+\)/g)].map(m => m[0]);
    // Count frequencies
    const colorFreq = {};
    for (const c of colorMatches) {
      colorFreq[c] = (colorFreq[c] || 0) + 1;
    }
    const topColors = Object.entries(colorFreq).sort((a,b) => b[1] - a[1]).slice(0, 20);
    
    // Extract fonts
    const fontMatches = [...data.matchAll(/font-family:\s*([^;]+);/g)].map(m => m[1].trim());
    const fontFreq = {};
    for (const f of fontMatches) {
      fontFreq[f] = (fontFreq[f] || 0) + 1;
    }
    const topFonts = Object.entries(fontFreq).sort((a,b) => b[1] - a[1]).slice(0, 10);
    
    console.log("Top Colors:");
    console.log(topColors);
    
    console.log("\nTop Fonts:");
    console.log(topFonts);
    
    fs.writeFileSync('northgarden.css', data);
  });
}).on('error', err => {
  console.log('Error: ', err.message);
});
