import { useState } from 'react';
import { useEffect } from 'react';
import { Bounce, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export const Employe = () => {

    const [employe, setEmploye] = useState([]);
    const [name, setName] = useState([]);
    const [lastName, setlastName] = useState([]);
    const [address, setAddress] = useState([]);
    const [phone, setPhone] = useState([]);
    const [email, setEmail] = useState([]);
    const [salary, setSalary] = useState([]);

    const navigate = useNavigate();

    async function fetchEmploye() {
        try {
            let res = await fetch("http://localhost:9000/api/employe/getEmploye");
            res = await res.json();
            console.log(res.employe);
            setEmploye(res.employe);
        } catch (Error) {
            console.log("Error fetching employe data", Error);
        }
    }
    async function createEmploye() {

        try {

            let res = await fetch("http://localhost:9000/api/employe/createEmploye", {
                method: "POST",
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
            });
            res = await res.json();
            //console.log(res);
            setName("");
            setlastName("");
            setAddress("");
            setPhone("");
            setEmail("");
            setSalary("");
            fetchEmploye();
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
            fetchEmploye();

        } catch (error) {
            console.log("Error creating employe", error);
        }

    }

    async function deleteEmploye(id) {
        try {
            let res = await fetch(`http://localhost:9000/api/employe/deleteEmploye/${id}`, {
                method: "DELETE"
            });
            res = await res.json();
            toast.success(`${res.employe.first_name} ${res.employe.last_name} ${res.message} `, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });
            fetchEmploye();

        } catch (error) {
            console.log("Error deleting employe", error);
        }
    }

    useEffect(() => {
        fetchEmploye();
    }, [])
    return (
        <div className='w-full  p-4 '>
            <div>
                <form
                    className='w-full p-4 border'
                    onSubmit={(event) => {
                        event.preventDefault();
                        createEmploye();

                    }}
                >
                    <h2 className='text-xl font-bold mb-4 md:text-2xl text-center'>Add Employee</h2>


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
                                Save
                            </button>
                        </div>



                    </div>


                </form>
            </div>
            <h2 className="text-xl md:text-2xl font-bold mb-4 mt-4 text-center">Employee List</h2>
            <div className='overflow-auto h-[50vh] md:h-[30vh] bg-white border  '>
                <table className='max-w-full border-collapse text-sm md:text-base m-auto'>
                    <thead className='bg-gray-100 border'>
                        <tr>
                            <th className='p-2 border'>SN</th>
                            <th className='p-2 border'>ID</th>
                            <th className='p-2 border'>Name</th>
                            <th className='p-2 border'>Last Name</th>
                            <th className='p-2 border'>Address</th>
                            <th className='p-2 border'>Phone</th>
                            <th className='p-2 border'>Email</th>
                            <th className='p-2 border'>Salary</th>
                            <th className='p-2 border'>Action</th>
                        </tr>
                    </thead>
                    <tbody>

                        {
                            employe?.length > 0 ? (

                                employe.map((emp, index) => (
                                    <tr key={index} className="hover:bg-gray-200 transition">
                                        <td className='p-2 border text-center'>{index + 1}</td>
                                        <td className='p-2 border'>{emp._id}</td>
                                        <td className='p-2 border'>{emp.first_name}</td>
                                        <td className='p-2 border'>{emp.last_name}</td>
                                        <td className='p-2 border'>{emp.address}</td>
                                        <td className='p-2 border'>{emp.phone}</td>
                                        <td className='p-2 border'>{emp.email}</td>
                                        <td className='p-2 border'>{emp.salary}</td>
                                        <td className='flex p-2 border text-center'>
                                            <button className='bg-blue-500 text-white px-2 py-1 rounded mr-2' onClick={()=>{navigate('/editEmploye',{state:emp})}}>Edit</button>
                                            <button className='bg-red-500 text-white px-2 py-1 rounded' onClick={() => { deleteEmploye(emp._id) }}>Delete</button>
                                        </td>
                                    </tr>
                                ))

                            ) : (
                                <tr>
                                    <td colSpan="9" className='p-4 text-center'>No Employe Found</td>
                                </tr>
                            )
                        }


                    </tbody>
                </table>
            </div>
        </div>
    )
}


