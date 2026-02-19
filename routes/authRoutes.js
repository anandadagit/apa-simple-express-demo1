const express = require('express');
const router2 = express.Router();

router2.get('/', (req, res) => {
  res.send("authpage");
});

router2.get('/login', (req, res) => {
  res.send("login");
});

router2.get('/register', (req, res) => {
  res.send("register");
});



module.exports = router2;