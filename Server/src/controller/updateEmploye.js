import Employe from "../model/employeModel.js";

async function updateEmploye(req, res) {
  const { id } = req.params;
  const { first_name, last_name, address, phone, email, salary } = req.body;
                    //   first_name: name,
                    // last_name: lastName,
                    // address: address,
                    // phone: phone,
                    // email: email,
                    // salary: salary
    // first_name: String,
    // last_name: String,
    // address: String,
    // phone: String,
    // email: String,
    // salary: Number

  try {
    const updatedData = await Employe.findByIdAndUpdate(
      { _id: id },
      {
        first_name: first_name,
        last_name: last_name,
        address: address,
        phone: phone,
        email: email,
        salary: salary,
      }, 
      { new: true }
    );
    res.status(200).json({ message: "Employe updated successfully", employe: updatedData });
    console.log("succesfull from server");
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating employe", error: error.message });
  }
}
export default updateEmploye;
