const https = require('https');

const urls = [
  'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Cherry%20blossom/Color/cherry_blossom_color.svg',
  'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Herb/Color/herb_color.svg'
];

urls.forEach(url => {
  https.get(url, (res) => {
    console.log(url.split('/').pop(), res.statusCode);
  });
});
