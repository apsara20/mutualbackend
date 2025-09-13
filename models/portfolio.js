const mongoose = require('mongoose')
const portfolioschema = mongoose.Schema({
     userid:{
        type:String,
        required:true
    },
    schemacode:{
        type:Number,
        required:true
    }, 
    units:{
        type:Number,
        required:true
    },
    purchasedate:{
        type:Date,
        required:true
    },
creatat:{
    required: true,    
    type:Date

    }
})
 
const portfolio = mongoose.model('portfolios', portfolioschema)
module.exports = portfolio