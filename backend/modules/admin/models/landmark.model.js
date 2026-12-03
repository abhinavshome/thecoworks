import mongoose from "mongoose";

const LandmarkSchema  = new mongoose.Schema({
    city:{
        type:String,
        required:true,
        trim:true
    },
    landmark:{
        type:String,
        required:true,
        trim:true
    }
},
{
    timestamps:true
});

const Landmark = mongoose.model("Landmark",LandmarkSchema);
export default Landmark;