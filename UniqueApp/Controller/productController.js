const Products = require('../Models/Products');
const path = require('path');

const addProducts = async (req, res) => {
  try {
    console.log(req.body);  // Add this line to check the request data
    const { name, price, description, category } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ message: 'name, price, and category are required' });
    }

    // Handle the image
    let image = '';
    if (req.file) {
     /*  image = `/uploads/${req.file.filename}`; */
      image = `http://localhost:5000/uploads/${req.file.filename}`;
    } else {
      return res.status(400).json({ message: 'Image is required' });
    }

    const newProduct = new Products({
      name,
      price,
      description,
      image,
      category,
    });

    const savedProduct = await newProduct.save();
    res.status(200).json({ message: 'Product added successfully', product: savedProduct });
  } catch (error) {
    console.error('Error Adding the Product:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};


// Get all products
const getProducts = async (req, res) => {
  try {
    const products = await Products.find();
    res.status(200).json(products);
    console.log('Fetched all products');
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete a product by ID
const deleteProducts = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedProduct = await Products.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product deleted successfully', product: deletedProduct });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Update a product by ID
const updateProducts = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if image is provided
    if (req.file) {
      //updateData.image = `/uploads/${req.file.filename}`; // Update image path if new image is uploaded
      updateData.image = `http://localhost:5000/uploads/${req.file.filename}`;

    }

    // Ensure at least one field is provided
    if (!updateData.name && !updateData.price && !updateData.category && !updateData.description && !updateData.image) {
      return res.status(400).json({ message: 'At least one field must be provided for update' });
    }

    // Update the product
    const updatedProduct = await Products.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product updated successfully', product: updatedProduct });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = { addProducts, getProducts, deleteProducts, updateProducts };
