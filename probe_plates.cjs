const https = require('https');

async function checkUrl(url) {
  return new Promise(resolve => {
    https.request(url, { method: 'HEAD' }, res => {
      if (res.statusCode === 200) resolve(true);
      else resolve(false);
    }).on('error', () => resolve(false)).end();
  });
}

async function scan() {
  const base = 'https://www.dituji.com/wp-content/uploads/2025/01/';
  // let us scan numbers from 001 to 130
  // we can fetch the media endpoint specifically
  https.get('https://www.dituji.com/wp-json/wp/v2/media?per_page=100&offset=0', res => {
    let d = '';
    res.on('data', c => d += c);
    res.on('end', () => {
      try {
        const items = JSON.parse(d);
        console.log("Found in page 1:", items.length);
        items.forEach(i => {
          if (i.source_url.includes('GS')) {
            console.log(i.title?.rendered, "=>", i.source_url);
          }
        });
      } catch(e){}
    });
  });
}
scan();
