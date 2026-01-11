import mongoose from "mongoose";
const {Schema}=mongoose


const carSchema = new Schema(
  {
    brand: {
      type: String,
      required: true,
      trim: true,
    },
    model: {
      type: String,
      required: true,
      trim: true,
    },
    pricePerDay: {
      type: Number,
      required: true,
      min: 0,
    },
    fuelType: {
      type: String,
      required: true,
      enum: ["Gasoline", "Diesel", "Electric", "Hybrid"], // optional restriction
    },
    details: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
)



const Cars=mongoose.model('Car',carSchema);
export default Cars;