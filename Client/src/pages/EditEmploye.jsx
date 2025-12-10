import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

function EditEmploye() {

    // const [employe, setEmploye] = useState([]);
    const location = useLocation();
    const navigate = useNavigate();
    console.log(location);
    const [name, setName] = useState(location.state?.first_name);
    const [lastName, setlastName] = useState(location.state?.last_name);
    const [address, setAddress] = useState(location.state?.address);
    const [phone, setPhone] = useState(location.state?.phone);
    const [email, setEmail] = useState(location.state?.email);
    const [salary, setSalary] = useState(location.state?.salary);

  

    const updateEmploye = async () => {
        try {

            let res = await fetch(`http://localhost:9000/api/employe/updateEmploye/${location.state?._id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    first_name: name,
                    last_name: lastName,
                    address: address,
                    phone: phone,
                    email: email,
                    salary: salary
                })
            })

            if (res.ok) {
                toast.success(`${res.employe.first_name} ${res.employe.last_name} ${res.message} `, {
                    position: "top-center",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    transition: Bounce,
                });
            }
            fetchEmploye();
        } catch (error) {
            console.log("Error updating employe:", error);
        }

    }

    return (
        <div>
            <div>
                <form
                    className='w-full p-4 border'
                    onSubmit={(event) => {
                        event.preventDefault();
                        updateEmploye();
                        navigate('/employe');

                    }}
                >
                    <h2 className='text-xl font-bold mb-4 md:text-2xl text-center'>Update Employee</h2>


                    <div className='md:w-[50vw] m-auto md:space-y-5'>
                        <div className='flex flex-col text-sm md:flex-row gap-4 md:text-lg' >

                            {/* First Name */}
                            <div className='flex-1'>
                                <label className='' >Name</label>
                                <br />
                                <input
                                    type="text"
                                    name="first_name"
                                    required
                                    className='w-full outline-none p-2 border'
                                    value={name}
                                    onChange={(event) => {
                                        setName(event.target.value);
                                    }}
                                />
                            </div>

                            {/* Last Name */}
                            <div className='flex-1'>
                                <label>Last Name</label>
                                <br />
                                <input
                                    type="text"
                                    name="last_name"
                                    required
                                    className='w-full outline-none p-2 border'
                                    value={lastName}
                                    onChange={(event) => {
                                        setlastName(event.target.value);
                                    }}
                                />
                            </div>

                            {/* Address */}
                            <div className='flex-1'>
                                <label >Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    required
                                    className='w-full outline-none p-2 border'
                                    value={address}
                                    onChange={(event) => {
                                        setAddress(event.target.value);
                                    }}
                                />
                            </div>
                        </div>
                        <div className='flex flex-col text-sm md:flex-row gap-4 md:text-lg' >
                            {/* Phone */}
                            <div className='flex-1'>
                                <label>Phone</label>
                                <input
                                    type="text"
                                    name="phone"
                                    required
                                    className='w-full outline-none p-2 border'
                                    value={phone}
                                    onChange={(event) => {
                                        setPhone(event.target.value);
                                    }}
                                />
                            </div>
                            {/* Email */}
                            <div className='flex-1'>
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className='w-full outline-none p-2 border'
                                    value={email}
                                    onChange={(event) => {
                                        setEmail(event.target.value);
                                    }}
                                />
                            </div>

                            {/* Salary */}
                            <div className='flex-1'>
                                <label>Salary</label>
                                <input
                                    type="number"
                                    name="salary"
                                    required
                                    className='w-full outline-none p-2 border'
                                    value={salary}
                                    onChange={(event) => {
                                        setSalary(event.target.value);
                                    }}
                                />
                            </div>
                        </div>
                        {/* Buttons */}
                        <div className='flex gap-5'>
                            {/* <button
                                type="button"
                                className=" flex-1 px-4 py-2 bg-gray-400 text-white rounded"
                            >
                                Cancel
                            </button> */}

                            <button
                                type="submit"
                                className="flex-1 px-4 py-2 mt-5 bg-blue-600 text-white rounded"
                            >
                                Update
                            </button>
                        </div>



                    </div>


                </form>
            </div>
        </div>
    )
}

export default EditEmploye