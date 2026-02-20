import mongoose from "mongoose"
const orderItemsSchema=new mongoose.Schema({
  productId:{//aik unique product ki id generate hoti hai har aik product ka corrresponding
    type:mongoose.Schema.Types.ObjectId,
    ref:'Product'
  },
  quantity:{
    type:Number,
    required:true
  }
})
const orderSchema=new mongoose.Schema({
  orderPrice:{
    type:Number,
    default:0,
    required:true
  },
  customer:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User'
  },
  orderItems:{
    type:[orderItemsSchema]
  },
  address:{
    type:String,
    required:true
  },
  status:{
    type:String,
    enum:['Pending','Cnacelled','Delivered'],//enum ka matlab yeh hai ka sirf inhi main sa choose kar sakta hain
    default:'Pending'
  }



},{timestamps:true})
export const Order=mongoose.model('Order',orderSchema)