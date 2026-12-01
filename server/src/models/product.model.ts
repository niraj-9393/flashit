import mongoose from "mongoose"
import Category from "./category.model"

const ProductSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    price:{
        type:Number,
        required:true
    },
    descriptions:{
        type:String,
        required:true,
    },
    stock:{
        type:Number,
        required:true,
    },
    rating:{
        type:Number,
        default:0.0,
    },
    isActive:{
        type:Boolean,
        default:false,
    },
    imgae:{
        type:[String],
        default:[],
    },
    Categorys:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category",
        requried:true,
    }
})