const Products = require('../Models/Products');

// Add a new product
const addProducts = async (req, res) => {
  try {
    const { name, price, description, image, category } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ message: 'name, price, and category are required' });
    }

    const newProduct = new Products({
      name,
      price,
      description,
      image,
      category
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

const updateProducts = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if at least one field is provided
    if (!updateData.name && !updateData.price && !updateData.category && !updateData.description && !updateData.image) {
      return res.status(400).json({ message: 'At least one field must be provided for update' });
    }

    // Update without overwriting fields not sent in request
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


/* // Update a product by ID
const updateProducts = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, description, image, category } = req.body;

    const updatedProduct = await Products.findByIdAndUpdate(
      id,
      { name, price, description, image, category },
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
}; */

module.exports = { addProducts, getProducts, deleteProducts, updateProducts };
