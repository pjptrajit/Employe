import Employe from "../model/employeModel.js";

async function deleteEmploy(req, res){
    const {id} = req.params;
    try {
        const deleteEmploye = await Employe.findByIdAndDelete(id);
        if(!deleteEmploye){
            return res.status(404).json({message:"Employe not found"} );
        }
        res.status(200).json({message:"Employe deleted successfully", employe: deleteEmploye});
    } catch (error) {
        res.status(500).json({message:"Error deleting employe", error:error.message} );  
    }

} 

export default deleteEmploy;