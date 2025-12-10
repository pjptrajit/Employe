import mongoose from "mongoose";
const {connect} = mongoose;

function connectDB(){
    try {
        connect('mongodb://localhost:27017/A5');
        console.log("Successfully connected to the database...");
    } catch (error) {
        console.log("Error in database connection : ", error);
    }

}

export default connectDB;