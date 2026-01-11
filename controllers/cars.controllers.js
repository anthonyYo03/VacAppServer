import Cars from "../models/cars.model.js";

async function GetCars(req,res) {
try{
    const cars=await Cars.find({});
    res.status(200).send(cars);
}
    catch(error){
        res.status(500).send({message:"Cannot Fetch Cars"})
    }
}

export default GetCars;