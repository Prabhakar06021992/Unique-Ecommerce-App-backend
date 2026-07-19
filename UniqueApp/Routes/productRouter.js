const express = require('express');
const router = express.Router();

// Controller functions
const productsController = require('../Controller/productController');
const { authMiddleware, adminMiddleware } = require('../Middleware/auth');

// Import the controller functions directly
const { addProducts, getProducts, deleteProducts, updateProducts } = productsController;

// Import multer upload configuration for handling file uploads
const upload = require('../Middleware/upload');

// Route to add a new product (admin only)
router.post('/add-Products', authMiddleware, adminMiddleware, upload.single('image'), addProducts);

// Route to get all products (open to everyone)
router.get('/get-Products', getProducts);

// Route to delete a product (admin only)
router.delete('/del-Products/:id', authMiddleware, adminMiddleware, deleteProducts);

// Route to update a product (admin only)
router.put('/upd-Products/:id', authMiddleware, adminMiddleware, upload.single('image'), updateProducts);

module.exports = router;


/* const express = require('express')
const router = express.Router()
const productsController = require('../Controller/productController')
const { authMiddleware, adminMiddleware } = require('../Middleware/auth');

const {addProducts , getProducts , deleteProducts, updateProducts} = require('../Controller/productController')

router.post('/add-Products' , authMiddleware, adminMiddleware, addProducts)

router.get('/get-Products' , getProducts)

router.delete('/del-Products/:id' , authMiddleware, adminMiddleware,deleteProducts)

router.put('/upd-Products/:id' , authMiddleware, adminMiddleware, updateProducts)

module.exports = router  */

