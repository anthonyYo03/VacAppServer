import Planes from "../models/planes.model.js";

async function GetPlanes(req,res) {
    
    try {
        const planes=await Planes.find({});
        res.status(200).send(planes);
    } catch (error) {
   res.status(500).send({message:"Cannot Fetch Planes"})
    }
}
export default GetPlanes;