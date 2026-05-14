const https = require('https');

https.get('https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=sakura%20filetype:svg&utf8=&format=json', (res) => {
  let data = '';
  res.on('data', (c) => data += c);
  res.on('end', () => {
    const titles = JSON.parse(data).query.search.map(s => s.title);
    console.log(titles);
  });
});
