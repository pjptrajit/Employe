import Employe from '../model/employeModel.js'

export async function getEmploye(req, res){

    const getData = await Employe.find();
    res.status(200).json({message:"Employe Data", employe: getData} );
    console.log("getEmploye");
}



    // first_name: String,
    // last_name: String,
    // address: String,
    // phone: String,
    // email: String,
    // salary: Number