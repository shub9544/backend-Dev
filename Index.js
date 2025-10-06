const express = require('express')
require('dotenv').config()
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/login', (req, res) => {
  res.send('Backend Dev Initiated!')
})

app.get('/about', (req, res) => {
  res.send('<h1>Welcome to this page</h1>')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${PORT=4000}`);
})
