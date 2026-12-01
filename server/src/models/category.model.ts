
    import mongoose from "mongoose";
    const CategorySchema = new mongoose.Schema({
        name:{
            type:String,
            requried:true,
        },
        slug:{
            type:String,
            requried:true,
        },
        description:{
            type:String,
            requried:true,
        },
        image:{
            type:String,
            requried:true,
        },
        isActive:{
            type:Boolean,
            default:true,
        },
    },{timestamps:true});

    const Category =  mongoose.model("Category",CategorySchema);
    export default Category;