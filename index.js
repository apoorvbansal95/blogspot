const path = require('path')
const express = require('express')
const userRoute= require('./routes/user')
const mongoose= require('mongoose')
const app = express()
const PORT = 3000

mongoose.connect('mongodb://127.0.0.1:27017/blogspot').then((e)=>console.log("Mongo DB connected"))

app.set('view engine', 'ejs')
app.set('views', path.resolve('./views'))

app.use(express.urlencoded({extended:false}))

app.get("/", (req, res) => {
    res.render("home")
})

app.use("/user", userRoute)

app.listen(PORT, () => {
    console.log(`server started on ${PORT}`)
})
