const express = require('express');
const router = express.Router();

router.get('/teste', (req, res) => {
  res.json({
    status: 'Banco conectado'
  });
});

module.exports = router;