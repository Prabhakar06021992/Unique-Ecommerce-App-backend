const Order = require('../Models/Orders');

// ✅ Create a new order
const createOrder = async (req, res) => {
  try {
    const { customerName, email, contact, items, totalPrice, status } = req.body;

    const newOrder = new Order({
      customerName,
      email,
      contact,
      items,
      totalPrice,
      status, 
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('items.productId');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get order by ID
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.productId');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const updateOrder = async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedOrder) return res.status(404).json({ message: 'Order not found' });
    res.json(updatedOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ✅ Delete an order
const deleteOrder = async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) return res.status(404).json({ message: 'Order not found' });
    res.json({ message: 'Order deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ✅ Get orders by user email
const getOrdersByEmail = async (req, res) => {
  try {
    const { email } = req.params;

    const userOrders = await Order.find({ email })
      .sort({ createdAt: -1 })
      .populate('items.productId'); // Optional: populate product details

    if (!userOrders || userOrders.length === 0) {
      return res.status(404).json({ message: 'No orders found for this email.' });
    }

    res.status(200).json(userOrders);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch user orders', error: err.message });
  }
};



module.exports = {createOrder , getAllOrders , getOrderById , updateOrder , deleteOrder , getOrdersByEmail}