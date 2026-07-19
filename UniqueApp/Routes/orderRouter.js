const express = require('express');
const router = express.Router();
const orderController  = require('../Controller/orderController');

const {createOrder , getAllOrders , getOrderById , updateOrder , deleteOrder , getOrdersByEmail} = orderController

router.post('/add', createOrder);

router.get('/get', getAllOrders);

router.get('/getId/:id', getOrderById);

router.put('/Upd/:id', updateOrder);

router.delete('/del/:id', deleteOrder);

router.get('/user/:email', getOrdersByEmail);

module.exports = router;
