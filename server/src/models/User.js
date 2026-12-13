const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        requrired:true,
        trim:true

    },
    email:{
        type:String,
        requrired:true,
        unique:true,
        loewrcase:true,
        trim:true

    },
    password:{
        type:String,
        requrired:true,
        mainlength:8,
        select:false,
        trim:true

    },
    role:{
        type:String,
        enum:['buyer','seller','admin'],
        default:'buyer'

    },
    storeName:{
        type:String,
        trim:true,
        default:''
    },
    address:{
        phone: { type: String, trim: true, default: '' },
      landline: { type: String, trim: true, default: '' },
      street: { type: String, trim: true, default: '' },
      city: { type: String, trim: true, default: '' },
      state: { type: String, trim: true, default: '' },
      pincode: { type: String, trim: true, default: '' },

    },

},
{ timestamps: true }
)
module.exports = mongoose.model('User', userSchema);