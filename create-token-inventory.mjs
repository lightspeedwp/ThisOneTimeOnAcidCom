import fs from 'fs';

const desktopStyles = JSON.parse(fs.readFileSync('./audit-screenshots/desktop-styles.json', 'utf-8'));
const liveVars = desktopStyles.cssVariables;

const categorized = {
  colors: [],
  spacing: [],
  typography: [],
  shadows: [],
  borders: [],
  animations: [],
  components: [],
  themes: [],
  tailwind: [],
  other: [],
};

for (const [varName, varValue] of Object.entries(liveVars)) {
  const var_lower = varName.toLowerCase();
  
  if (var_lower.includes('color') || var_lower.includes('bg') || var_lower.includes('foreground') || 
      var_lower.includes('text') || var_lower.includes('border-')) {
    categorized.colors.push({ name: varName, value: varValue });
  } else if (var_lower.includes('spacing') || var_lower.includes('gap') || var_lower.includes('padding')) {
    categorized.spacing.push({ name: varName, value: varValue });
  } else if (var_lower.includes('font') || var_lower.includes('size') || var_lower.includes('weight') || 
             var_lower.includes('line-height')) {
    categorized.typography.push({ name: varName, value: varValue });
  } else if (var_lower.includes('shadow')) {
    categorized.shadows.push({ name: varName, value: varValue });
  } else if (var_lower.includes('border') && !var_lower.includes('color')) {
    categorized.borders.push({ name: varName, value: varValue });
  } else if (var_lower.includes('animation') || var_lower.includes('transition')) {
    categorized.animations.push({ name: varName, value: varValue });
  } else if (var_lower.includes('button') || var_lower.includes('card') || var_lower.includes('input')) {
    categorized.components.push({ name: varName, value: varValue });
  } else if (var_lower.includes('--theme') || var_lower.includes('dark') || var_lower.includes('light')) {
    categorized.themes.push({ name: varName, value: varValue });
  } else if (var_lower.includes('--tw') || var_lower.includes('tailwind')) {
    categorized.tailwind.push({ name: varName, value: varValue });
  } else {
    categorized.other.push({ name: varName, value: varValue });
  }
}

let report = `# M1.3 Token Extraction & Naming Report

**Date:** 2026-12-09  
**Status:** Live site CSS audit + GitHub SCSS comparison  
**Total Live Site Variables:** ${Object.keys(liveVars).length}
**Existing SCSS Tokens:** ~90  

---

## Token Categories Found in Live Site

`;

Object.entries(categorized).forEach(([cat, tokens]) => {
  if (tokens.length === 0) return;
  report += `### ${cat.toUpperCase()} (${tokens.length} tokens)\n`;
  tokens.slice(0, 5).forEach(t => {
    const val = typeof t.value === 'string' ? t.value.substring(0, 60) : t.value;
    report += `- **${t.name}**: ${val}\n`;
  });
  if (tokens.length > 5) {
    report += `... and ${tokens.length - 5} more\n`;
  }
  report += '\n';
});

fs.writeFileSync('audit-screenshots/M1.3-TOKEN-INVENTORY.md', report);
console.log('✅ Token inventory report created');
console.log(`\n📊 Summary:`);
console.log(`- Total live site variables: ${Object.keys(liveVars).length}`);
Object.entries(categorized).forEach(([cat, tokens]) => {
  if (tokens.length > 0) console.log(`- ${cat}: ${tokens.length}`);
});
