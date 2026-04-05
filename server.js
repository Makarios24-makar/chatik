const fs = require('fs');
const path = require('path');
const http = require('http');

const pathToIndex = path.join(__dirname, 'static', 'index.html');
const indexHtmlFile = fs.readFileSync(pathToIndex);




const server = http.createServer((req, res) => {
   if(req.url === '/') {
    switch(req.url) {}
        case '/': return res.end(indexHtmlFile);
        case '/script.js': return res.end(scriptFile);
        case '/script.js': return res.end(styleFile);
   }
   res.statusCode = 404;
   return res.end('Error 404');
});

server.listen(3000);