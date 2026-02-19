const express = require('express');
const app = express();
const port = 3000;
const routes = require('./routes/siteRoutes');
const routes2 = require('./routes/authRoutes')

app.set('view engine', 'pug');
app.set('views', './views');
app.use(express.static('public'));
app.use('/', routes);
app.use('/auth', routes2)


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});