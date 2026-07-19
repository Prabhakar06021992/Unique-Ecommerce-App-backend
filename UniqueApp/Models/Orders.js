
/* const mongoose = require('mongoose');


const OrderSchema = new mongoose.Schema(
    {
        customerName : {type : String , required : true},
        email : {type : String , required : true} ,
        contact : {type : String , required : true},

        items: [
                {
                productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
                quantity: { type: Number, required: true },
                }],
        totalPrice: { type: Number, required: true },
        status: {
            type: String,
            enum: ['processing', 'shipped', 'delivered', 'success'], // added 'success'
            default: 'processing'
        },
        createdAt: { type: Date, default: Date.now }
    });
    module.exports = mongoose.model ('Orders' ,OrderSchema) ; */

const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  contact: { type: String, required: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      quantity: { type: Number, required: true }
    }
  ],
  totalPrice: { type: Number, required: true },
  status: {
    type: String,
    enum: ['processing', 'shipped', 'delivered', 'success' ,'cancelled'],
    default: 'processing'
  },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model ('Orders' ,OrderSchema) ;