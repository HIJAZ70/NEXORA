const mongoose = require('mongoose');
const productSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true,
        maxlength:100,
        trim:true
    },
    description:{
        type:String,
        default:'',
        trim:true
    },
    category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Category',
        required:true
    }, 
    brand:{
        type:String,
        default:'',
        trim:true
    },
    series:{
        type:String,
        default:'',
        trim:true
    },
    listingType: {
      type: String,
      enum: {
        values: ['box-piece', 'resale'],
        message: 'Listing type must be box-piece or resale',
      },
      default: 'resale',
    },
    moderationStatus: {
      type: String,
      enum: {
        values: ['pending', 'approved', 'rejected'],
        message: 'Invalid moderation status',
      },
      default: 'pending',
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    isNegotiable: {
      type: Boolean,
      default: true,
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 1,
    },
    dispatchLocation: {
      type: String,
      trim: true,
      default: '',
    },
    images: {
      type: [String],
      default: [],
    },
    specs: {
      ram: { type: String, trim: true, default: '' },
      storage: { type: String, trim: true, default: '' },
      color: { type: String, trim: true, default: '' },
      batteryHealth: { type: String, trim: true, default: '' },
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Product', productSchema);