console.log(" inside backend");

require('dotenv').config()

const express = require('express')
const router = require('./router/router')

require('./Db/connection')
const cors = require('cors')
const mutualfundBe = express()
mutualfundBe.use(cors())
mutualfundBe.use(express.json())
mutualfundBe.use(router)

const port = 4006
mutualfundBe.listen(port, ()=>{
    console.log('port is running successfully', port);
    
})
