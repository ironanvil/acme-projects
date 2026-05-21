const http = require('http');

const hostname = 'localhost';
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  if (req.url === '/') {
    res.end(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>ACME Hello World</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              display: flex;
              justify-content: center;
              align-items: center;
              height: 100vh;
              margin: 0;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }
            .container {
              text-align: center;
              background: white;
              padding: 40px;
              border-radius: 10px;
              box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            }
            h1 {
              color: #333;
              margin: 0;
            }
            p {
              color: #666;
              margin-top: 10px;
            }
            .logo {
              font-size: 48px;
              margin-bottom: 20px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="logo">🚀</div>
            <h1>Hello from ACME!</h1>
            <p>Welcome to the simple ACME hello world website</p>
          </div>
        </body>
      </html>
    `);
  } else {
    res.statusCode = 404;
    res.end('404 - Page not found');
  }
});

server.listen(port, hostname, () => {
  console.log(\`ACME Server running at http://\${hostname}:\${port}/\`);
});
