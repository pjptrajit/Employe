import mongoose from "mongoose";

const{Schema, model} = mongoose;

const employeSchema = new Schema({
    first_name: String,
    last_name: String,
    address: String,
    phone: String,
    email: String,
    salary: Number

});

const Employe = model("Employe", employeSchema);

export default Employe;
