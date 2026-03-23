require('dotenv').config()

const mongoose = require('mongoose')
const connectToDb=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('MonoDb connection successful')
    } catch (error) {
        console.log(`MongoDb connection failed : ${error}`)
        process.exit(-1)
    }
}
module.exports=connectToDb