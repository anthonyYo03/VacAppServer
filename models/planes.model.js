import mongoose from "mongoose"; 
const { Schema } = mongoose;

const planesSchema = new Schema({
  airline: {
    type: String,
    required: true,
    trim: true,
  },
  flightNumber: {
    type: String,
    required: true,
    trim: true,
  },
  duration: {
    type: String,
    required: true,
    trim: true,
  },
  stops: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  details: {
    type: String,
    required: true,
    trim: true,
  },
}, { timestamps: true }); 

const Planes = mongoose.model("Plane", planesSchema);
export default Planes;
