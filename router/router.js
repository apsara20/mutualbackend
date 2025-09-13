
const usercontroller = require('../controllers/usercontroller')
const personcontroller = require('../controllers/personcontroller')
const jwtmiddlware = require('../middlware/jwtmiddlware')


const express = require('express')
const router =  new express.Router()
router.post('/registeruser',usercontroller.registeruser)
router.post('/loginuser',usercontroller.loginuser)
router.post('/addportfolio',jwtmiddlware, personcontroller.portfolio)
router.get('/value' , personcontroller.getPortfolioValue)

router.get('/import', personcontroller.importFunds);
router
module.exports = router