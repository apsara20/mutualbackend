const mongoose = require('mongoose')
const userSchema = mongoose.Schema({
     name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    }, 
    password:{
        type:String,
        required:true
    },
    createdat:{
        type:Number
    },
role:{
    require: true,    
    type:String

    }
})
 
const users = mongoose.model('users', userSchema)
module.exports = users