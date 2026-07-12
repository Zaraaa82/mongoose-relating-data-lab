const express = require("express")
const app = express() 
const dotenv = require("dotenv").config() 
const mongoose = require("mongoose")
const methodOverride = require('method-override')
const morgan = require('morgan')

const userController = require('./controllers/userController')
const listingController = require('./controllers/listing.controller')
const reviewController = require('./controllers/reviewController')



async function conntectToDB(){ 
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to Database")
    }
    catch(error){
        console.log("Error Occured",error)
    }
}




conntectToDB() 






// Middleware
app.use(express.static('public')); //all static files are in the public folder
app.use(express.urlencoded({ extended: false })); // this will allow us to see the data being sent in the POST or PUT
app.use(methodOverride('_method'))
app.use(morgan('dev'))
app.use('/', userController);
app.use('/', listingController);
app.use('/', reviewController);







app.listen(3000,()=>{
    console.log('App is Running')
}) 


