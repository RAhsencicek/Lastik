import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const tiresPath = path.join(rootDir, 'contracts', 'tires-catalog.v1.json');
const hotelPath = path.join(rootDir, 'contracts', 'hotel-storage.v1.json');
const apptsPath = path.join(rootDir, 'contracts', 'appointments.v1.json');

console.log('--- LastikPoint Demo Seed Kontrolü ---');

if (fs.existsSync(tiresPath)) {
  const tiresData = JSON.parse(fs.readFileSync(tiresPath, 'utf8'));
  console.log(`✓ Lastik Kataloğu: ${tiresData.tires?.length ?? 0} model sözleşmede mevcut.`);
}

if (fs.existsSync(hotelPath)) {
  const hotelData = JSON.parse(fs.readFileSync(hotelPath, 'utf8'));
  console.log(`✓ Lastik Oteli: ${hotelData.records?.length ?? 0} emanet araç kaydı mevcut.`);
}

if (fs.existsSync(apptsPath)) {
  const apptsData = JSON.parse(fs.readFileSync(apptsPath, 'utf8'));
  console.log(`✓ Randevular: ${apptsData.appointments?.length ?? 0} servis randevusu mevcut.`);
}

console.log('Tohumlama verileri hazır.');
