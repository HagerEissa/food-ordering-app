const mongoose = require('mongoose');

const productSchema =new mongoose.Schema({
    name: {
        en: {
        type: String,
        required: true,
      },
      ar: {
        type: String,
        required: true,
      },
    },
    desc:{
        en: {
        type: String,
        required: true,
      },
      ar: {
        type: String,
        required: true,
      },
    },
    shortDesc:{
        en: String,
        ar: String,
    }
    ,price:{
        type: Number,
        min: 0
    }
    ,discount:{
        type:Number,
        default:0
    },
    imgURL:{
        type:String,
        required:true,
    },
    categoryId :{
            type:mongoose.Schema.Types.ObjectId,
            ref:'categories',
            required:true,
        },
    stock: {
        type: Number,
        required: true,
        min: 0,
        default: 0    
    },
    isnew:{
        type:Boolean,
        default:false
    },
    },{
        timestamps:true
    })


//MODEL ->instance                      'products'-> name of collection in database
module.exports = mongoose.model('products',productSchema)


