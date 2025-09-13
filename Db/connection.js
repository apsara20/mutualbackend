const mongoose = require('mongoose')
const connectionString = process.env.databaseUrl
mongoose.connect(connectionString).then((res)=>{
    console.log(" mongodb connected successfully");
    
}).catch((err)=>{
    console.log(err);
    
})