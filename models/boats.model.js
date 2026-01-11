import mongoose from "mongoose";
const { Schema } = mongoose;

const boatSchema = new Schema({
  boatName: {
    type: String,
    required: true, // <-- corrected
  },
  capacity: {
    type: Number,
    required: true, // <-- corrected
  },
  cabinType: {
    type: String,
    trim: true,
    enum: ["Standard", "Luxury"],
  },
  pricePerDay: {
    type: Number,
    required: true, 
  },
  details: {
    type: String,
    required: true, 
    trim: true,
  },
}, { timestamps: true }); 

const Boats = mongoose.model("Boat", boatSchema);
export default Boats;
