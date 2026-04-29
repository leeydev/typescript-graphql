const express = require('express');
const app = express();
app.get('/', (req, res) => res.json({message:'typescript-graphql running',version:'1.0.0'}));
app.listen(3000, () => console.log('typescript-graphql listening'));
module.exports = app;
