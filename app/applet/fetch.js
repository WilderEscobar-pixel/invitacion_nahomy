import https from 'https';

const url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Sakura_branch.svg/512px-Sakura_branch.svg.png';

https.get(url, (res) => {
  const chunks = [];
  res.on('data', (d) => chunks.push(d));
  res.on('end', () => {
    const buf = Buffer.concat(chunks);
    console.log('data:image/png;base64,' + buf.toString('base64').substring(0, 100) + '...');
  });
});
