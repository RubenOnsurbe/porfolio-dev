import fs from 'node:fs';
import path from 'node:path';

const functionsDir = path.resolve('.vercel/output/functions');

if (fs.existsSync(functionsDir)) {
  const entries = fs.readdirSync(functionsDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory() && entry.name.endsWith('.func')) {
      const configPath = path.join(functionsDir, entry.name, '.vc-config.json');
      if (fs.existsSync(configPath)) {
        try {
          const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
          if (['nodejs18.x', 'nodejs20.x'].includes(config.runtime)) {
            const previous = config.runtime;
            config.runtime = 'nodejs26.x';
            fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
            console.log(`[fix-runtime] Updated ${entry.name} runtime from ${previous} to nodejs26.x`);
          }
        } catch (err) {
          console.error(`[fix-runtime] Failed to update ${configPath}:`, err);
        }
      }
    }
  }
}
