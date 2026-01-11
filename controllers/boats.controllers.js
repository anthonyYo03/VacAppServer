import Boats from "../models/boats.model.js";

async function GetBoats(req,res) {

try {
    const boats=await Boats.find({});
    res.status(200).send(boats);
}

catch (error) {
 res.status(500).send({message:"Cannot Fetch Boats"});
}
    
}
export default GetBoats;