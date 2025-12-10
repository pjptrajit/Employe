import Employe from "../model/employeModel.js";

export async function createEmploye(req, res){

    const{first_name, last_name, address, phone, email, salary} = req.body;
    const newEmploye =await Employe.create({
        first_name: first_name,
        last_name: last_name,
        address: address,
        phone: phone,
        email: email,
        salary: salary
    });
    res.status(201).json({message:"Employe Created", employe: newEmploye} );
    
}