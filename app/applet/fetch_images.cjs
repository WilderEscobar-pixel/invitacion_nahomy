const https = require('https');

https.get('https://cdn.pixabay.com/photo/2017/08/02/00/49/flower-2569213_960_720.png', (res) => {
  console.log(res.statusCode);
});
