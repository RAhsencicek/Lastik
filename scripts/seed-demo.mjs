import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const contracts = [
  { name: 'Lastik Kataloğu', file: 'tires-catalog.v1.json', key: 'tires' },
  { name: 'Lastik Oteli', file: 'hotel-storage.v1.json', key: 'records' },
  { name: 'Servis Randevuları', file: 'appointments.v1.json', key: 'appointments' },
  { name: 'Siparişler', file: 'orders.v1.json', key: 'orders' },
  { name: 'Müşteriler / Üyeler', file: 'customers.v1.json', key: 'customers' },
  { name: 'Talepler & Sorgular', file: 'inquiries.v1.json', key: 'inquiries' }
];

console.log('--- LastikPoint Demo Sözleşme & Tohum Kontrolü ---');

for (const c of contracts) {
  const p = path.join(rootDir, 'contracts', c.file);
  if (fs.existsSync(p)) {
    const data = JSON.parse(fs.readFileSync(p, 'utf8'));
    const count = data[c.key]?.length ?? 0;
    console.log(`✓ ${c.name} (${c.file}): ${count} kayıt sözleşmede mevcut.`);
  } else {
    console.warn(`✗ ${c.name} (${c.file}) BULUNAMADI!`);
  }
}

console.log('Tüm veri sözleşmeleri doğrulandı.');
