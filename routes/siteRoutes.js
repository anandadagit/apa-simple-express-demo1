const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { title: 'Home Page  - Stock App' });
});

router.get('/aboutus', (req, res) => {
  res.render('aboutus', { title: 'About Us - Stock App' });
});

router.get('/contactus', (req, res) => {
  res.render('contactus', { title: 'Contact Us - Stock App' });
});

module.exports = router;