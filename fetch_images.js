const https = require('https');

https.get('https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=watercolor%20flower%20filetype:png&utf8=&format=json', (res) => {
  let data = '';
  res.on('data', (c) => data += c);
  res.on('end', () => {
    console.log(JSON.parse(data).query.search.map(s => s.title));
  });
});
