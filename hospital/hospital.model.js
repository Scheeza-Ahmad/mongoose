import mongoose from "mongoose"
const addressSchema=mongoose.Schema({
  city:{
    type:String,
    required:true
  },
  town:{
    type:String,
    required:true
  },
  houseNumber:{
    type:String,
    required:true
  }
})
const hospitalSchema=mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  address:{
    type:[addressSchema]
  },
  specializedIn:[
    {
      type:String
    }
  ],
},{timestamps:true})
export const Hospital=mongoose.model('Hospital',hospitalSchema)