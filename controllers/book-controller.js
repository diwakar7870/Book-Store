const Book = require('../models/Book')

const getAllBooks= async(req,res)=>{
    try {
        let allBooks= await Book.find()
        if(allBooks){
            res.status(201).json({
            success:true,
            message:'list of all books fetched successfully',
            data:allBooks
        })
        }else{
            res.status(404).json({
                success:false,
                message:'Book not found'
            })
        }
        
    } catch (error) {
        console.log(error)
    }
}

const getSingleBook= async(req,res)=>{
    try {
        const currentBookId=req.params.id;
        const bookDetails=await Book.findById(currentBookId)
        if(bookDetails){
            res.status(200).json({
                success:true,
                message:'Book found successfuly',
                data:bookDetails
            })
        }
    } catch (error) {
        res.status(404).json({
            succuss:false,
            message:'Book not found'
        })
    }
}

const addNewBook= async(req,res)=>{
    try {
        const newBookFormData = req.body;
        const newlyCreatedBook = await Book.create(newBookFormData )
        if(newlyCreatedBook){
            res.status(201).json({
                success:true,
                message:'Book added successfully',
                data:newlyCreatedBook,
            })
        }else{
            res.status(404).json({
            succuss:false,
            message:'Unable to create book'
        })
        }
    } catch (error) {
        console.log(error)
    }
}

const updateBook= async(req,res)=>{
   try {
        const getCurrentBookId=req.params.id;
        const getFormData=req.body;
        const updatedData=await Book.findByIdAndUpdate(getCurrentBookId,getFormData,{new:true})
        if(updatedData){
            res.status(201).json({
                success:true,
                message:`Book updated successfully`,
                data:updatedData
            })
        }
   } catch (error) {
    
   } 
}

const deleteBook= async(req,res)=>{
    try {
        const currentBookId=req.params.id;
        const bookToDelete=await Book.findByIdAndDelete(currentBookId)
        if(bookToDelete){
            res.status(201).json({
                success:true,
                message:`Book with id ${currentBookId} deleted`,
                data:bookToDelete
            })
        }
    } catch (error) {
        res.status(404).json({
            succuss:false,
            message:'Book not found'
        })
    }
}

module.exports={getAllBooks,getSingleBook,addNewBook,updateBook,deleteBook}