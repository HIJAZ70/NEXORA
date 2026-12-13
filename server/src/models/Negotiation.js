const mongoose = require('mongoose');
const messageSchema = new mongoose.Schema({
    sender:{
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required:true
    },
    senderRole:{
        type:String,
        enum:[buyer,seller,admin],
        required:true
    },
     type:{
        type:String,
        enum:['question','answer','offer','counter-offer','system'],
        default:'question',

    },
    text:{
        type:String,
        trim:true,
        default:''
    },
    offerPrice:{
        type:Number,
        min:0
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
},
{_id:true}
);
 
const negotiationSchema = new mongoose.Schema({
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product',
        required:true
    },
    buyer:{
        type:mongoose.Types.ObjectId,
        ref:'User',
        required:true
    },
    seller:{
        type:mongoose.Types.ObjectId,
        ref:'User',
        required:true
    },
    initialPrice:{
        type:Number,
        required:true,
        min:0
    },
    currentOfferPrice:{
        type:Number,
        required:true,
        min:0
    },
    agreedPrice:{
        type:Number,
        min:0,
        default:null
    },
    status:{
        type:String,
        enum:{
        value:['open','accepted','rejected','expired','closed'],
        message:'Invalid negotiation status'
        },
        default:'open'  
    },
    messages:{
        type:[messageSchema],
        default:[],

    }
},
{timestamps:true}
);
module.exports = mongoose.model('Negotiation', negotiationSchema);