// converts country data from https://github.com/mledoze/countries (ODbL)
// download countries.json from that repo, save it as scripts/countries-raw.json, then run:
//  node scripts/convert-countries.js

import fs from 'fs';

const raw = JSON.parse(fs.readFileSync('scripts/countries-raw.json', 'utf8'));

const extras = ['PS', 'TW', 'HK'];
const kept = raw.filter(c => c.unMember || extras.includes(c.cca2));

const shaped = kept.map(c => ({
    names: { common: c.name.common },
    flag: { url_svg: `https://flagcdn.com/${c.cca2.toLowerCase()}.svg` },
    region: c.region,
    codes: { alpha_2: c.cca2 },
    coordinates: { lat: c.latlng[0], lng: c.latlng[1] },
}));

shaped.sort((a, b) => a.names.common.localeCompare(b.names.common));

fs.writeFileSync('src/data/countries.json', JSON.stringify(shaped, null, 2) + '\n');
console.log(`Saved ${shaped.length} countries`);