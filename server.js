require('dotenv').config()
const bookRoutes =require('./routes/book-routes')
const express = require('express')
const connectToDb= require('./database/db')
const app = express()
connectToDb()
app.use(express.json())

app.use('/api/books',bookRoutes)

const PORT= process.env.PORT;
app.listen(PORT,()=>console.log('Server is listening on port', PORT))
