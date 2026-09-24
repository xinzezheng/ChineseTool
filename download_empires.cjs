const https = require('https');
const fs = require('fs');
const path = require('path');

const downloads = [
  {
    name: 'map_west_roman_empire.jpg',
    url: 'https://www.dituji.com/wp-content/uploads/2025/01/025.西罗马帝国的崩溃-审图号：GS（2002）088号.jpg'
  },
  {
    name: 'map_charlemagne_empire.jpg',
    url: 'https://www.dituji.com/wp-content/uploads/2025/01/036.查理帝国-审图号：GS（2002）088号.jpg'
  },
  {
    name: 'map_ottoman_empire.jpg',
    url: 'https://www.dituji.com/wp-content/uploads/2025/01/079.16-17世纪的奥斯曼帝国-审图号：GS（2002）088号.jpg'
  },
  {
    name: 'map_kushan_empire.jpg',
    url: 'https://www.dituji.com/wp-content/uploads/2025/01/026.贵霜帝国-审图号：GS（2002）088号.jpg'
  },
  {
    name: 'map_roman_split.jpg',
    url: 'https://www.dituji.com/wp-content/uploads/2025/01/023.罗马帝国的分裂-审图号：GS（2002）088号.jpg'
  },
  {
    name: 'map_charlemagne_split.jpg',
    url: 'https://www.dituji.com/wp-content/uploads/2025/01/037.查理帝国的分裂-审图号：GS（2002）088号.jpg'
  }
];

const destDir = path.join(__dirname, 'src/assets/images/dituji');

async function downloadOne(item) {
  const filePath = path.join(destDir, item.name);
  return new Promise((resolve) => {
    const file = fs.createWriteStream(filePath);
    https.get(encodeURI(item.url), (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`Downloaded ${item.name} (${fs.statSync(filePath).size} bytes)`);
          resolve(true);
        });
      } else {
        console.error(`Failed ${item.name}: status ${response.statusCode}`);
        file.close();
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        resolve(false);
      }
    }).on('error', (err) => {
      console.error(`Error ${item.name}:`, err.message);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      resolve(false);
    });
  });
}

async function run() {
  for (const item of downloads) {
    await downloadOne(item);
  }
}
run();
