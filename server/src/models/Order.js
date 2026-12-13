const mongoose = require('mongoose');
const ORDER_STATUS =[
    'placed',
  'confirmed',
  'packed',
  'shipped',
  'delivered',
];
const statusHistorySchema = new mongoose.Schema({
    stage:{
        type:String,
        enum:{
            values:ORDER_STATUS,
            message:'{VALUE} is not a valid order status'
        },
        required:true
        
    },
    note:{
        type:String,
        trim:true,
        default:''
    },
    updatedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    updatedAt:{
        type:Date,
        default:Date.now
    }
},
{_id:true}
)
 const orderSchema = new mongoose.Schema({
    orderNumber:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    buyer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    seller:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product',
        required:true
    },
    negotiation:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Negotiation',  
        default:null
    },
    quantity:{
        type:Number,
        required:true,
        min:1,
        default:1
    },
    unitPrice:{
        type:Number,
        required:true,
        min:0,
        default:0
    },
    totalPrice:{
        type:Number,
        required:true,  
        min:0
    },
    status:{
        type:String,
        enum:{
            values:ORDER_STATUS,   
            message:'{VALUE} is not a valid order status'
        },
        default:'placed'
    },
    statusHistory:{
        type:[statusHistorySchema],
        default:[]
    },
    shippingAddress: {
      phone: { type: Number, trim: true, default: '' },
      street: { type: String, required: [true, 'Street is required'], trim: true },
      city: { type: String, required: [true, 'City is required'], trim: true },
      state: { type: String, required: [true, 'State is required'], trim: true },
      pincode: { type: String, required: [true, 'Pincode is required'], trim: true },
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'refunded'],
        default: 'pending'
    }
 },
 {timestamps:true}
)
module.exports = mongoose.model('Order', orderSchema);