// const express = require('express');
// const app = express();
// const path = require('path');
// const {logger} = require('./middleware/logEvents');
// const errorHandler = require('./middleware/errorHandler');
// const PORT = process.env.PORT || 3500;

// app.use(logger);
// app.use(express.json());

// app.use('/',express.static(path.join(__dirname,'/public')));

// app.get('^/$|/index(.html)?', (req, res) => {
//   res.sendFile(path.join(__dirname, 'index.html'));
// });
// app.get('/*', (req, res) => {
//   res.status(404).sendFile(path.join(__dirname, '404.html'));
// });

// app.use(function (err, req, res, next) {
//   console.error(err.stack);
//   res.status(500).send(err.message);
// });

// app.all('*', (req, res) => {
//   res.status(404);
//   if (req.accepts('http')) {
//     res.sendFile(path.join(__dirname, '404.html'));
//   } else if (req.accepts('json')) {
//     res.json({ error: '404 Not Found created by me' });
//   } else {
//     res.type('text').send('404 Not Found');
//   }
// });

// app.use(errorHandler);

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));







const express = require('express');
const app = express();
const path = require('path');
const {logger} = require('./middleware/logEvents');
const errorHandler = require('./middleware/errorHandler');
const PORT = process.env.PORT || 3500;

app.use(logger);
app.use(express.json());

app.use('/',express.static(path.join(__dirname,'/public')));

app.get('^/$|/index1(.html)?', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});
app.get('/*', (req, res) => {
  res.status(404).sendFile(path.join(__dirname, '404.html'));
});

app.use(function (err, req, res, next) {
  console.error(err.stack);
  res.status(500).send(err.message);
});

app.all('*', (req, res) => {
  res.status(404);
  if (req.accepts('http')) {
    res.sendFile(path.join(__dirname, '404.html'));
  } else if (req.accepts('json')) {
    res.json({ error: '404 Not Found created by me' });
  } else {
    res.type('text').send('404 Not Found');
  }
});

app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
