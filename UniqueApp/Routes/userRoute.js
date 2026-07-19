const express = require('express')
const bcrypt  = require('bcrypt');

const router = express.Router()

const userController = require('../Controller/userController')

const users = require('../Models/Users')

router.post('/add-user' , userController.createUser)
router.get('/add-get' , userController.getUseDetails)
router.post('/login', userController.loginUser);


module.exports = router 