const mongoose = require('mongoose')
const BookSchema= new mongoose.Schema({
    title:{
        type:String,
        required:[true, 'Book title is required'],
        trim: true,
        maxLength:[100, 'Book length can not exceed 100chars']
    },
    Author:{
        type:String,
        required:[true, 'Author title is required'],
        trim: true,
        maxLength:[50, 'Author length can not exceed 50chars']
    },
    year:{
        type:Number,
        required:[true, 'Publication year is required'],
        max:[new Date().getFullYear(), `Year can't be in future`]
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})

module.exports = mongoose.model('Book', BookSchema)