const express = require('express');
const path = require('path');
require('./src/db');
const apiRoutes = require('./src/routes');

const app = express();
const PORT = process.env.PORT || 3456;

app.use(express.json({ limit: '5mb' }));
app.use('/api', apiRoutes);
app.use(express.static(path.join(__dirname, 'public')));

app.get('/{*splat}', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`CFA Question Practice Portal running at http://localhost:${PORT}`);
});
