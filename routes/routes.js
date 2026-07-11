const homeController = require('../controllers/homeController');
const aboutController = require('../controllers/aboutController');
const dataController = require('../controllers/dataController');

const routes = (req, res) => {
  if (req.url === '/') homeController(req, res);
  else if (req.url === '/about') aboutController(req, res);
  else if (req.url === '/data') dataController(req, res);
  else if (req.url.startsWith('/greet')) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const name = url.searchParams.get('name') || 'Guest';
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(`Hello, ${name}!`);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Page not found');
  }
};

module.exports = routes;