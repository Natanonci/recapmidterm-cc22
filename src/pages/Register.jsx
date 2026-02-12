import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'

function Register() {

    const [formData, setFormData] = useState({
        username: "",
        password: "",
        email: "",
        phone: "",
    })

    const inputStyle = "border p-0.5 px-2 border-black rounded-md opacity-75 placeholder-gray-400"
    const navigate = useNavigate()

    const hdlChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        console.log(name, value)
    }

    const hdlSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post('https://jsonplaceholder.typicode.com/posts',
                formData,
            )
            console.log("Register successfully", res.data)
            toast.success("ลงทะเบียนสำเร็จ!!")
            navigate('/post')
        } catch (error) {
            console.log("เกิดข้อผิดพลาด")
            toast.error("ลงทะเบียนผิดพลาด!!")
        }
    }


    return (
        <div className='min-h-screen bg-gray-300 flex justify-center items-center'>
            <form onSubmit={hdlSubmit} className='bg-gray-200 p-6 rounded-md w-full max-w-md flex flex-col shadow-2xl'>
                <h2 className='text-center text-orange-300 border rounded-md bg-gray-500 p-2 font-bold'>Create Account</h2>

                <label htmlFor='' className='text-orange-400 font-bold'>username :</label>
                <input type="text"
                    className={inputStyle}
                    name="username"
                    placeholder='username'
                    onChange={hdlChange}
                    value={formData.username}
                ></input>

                <label htmlFor='' className='text-orange-400 font-bold'>password :</label>
                <input type="password"
                    className={inputStyle}
                    name="password"
                    placeholder='password'
                    onChange={hdlChange}
                    value={formData.password}
                ></input>

                <label htmlFor='' className='text-orange-400 font-bold'>email :</label>
                <input type="email"
                    className={inputStyle}
                    name="email"
                    placeholder='example@mail.com'
                    onChange={hdlChange}
                    value={formData.email}
                ></input>

                <label htmlFor='' className='text-orange-400 font-bold'>phone :</label>
                <input type="text"
                    className={inputStyle}
                    name="phone"
                    placeholder='081-xxx-xxxx'
                    onChange={hdlChange}
                    value={formData.phone}
                ></input>

                <button className='text-orange-300 font-bold cursor-pointer mt-5 border-1 p-1.5 bg-gray-500 hover:bg-amber-500 rounded-4xl duration-500 hover:translate-y-0.5 hover:text-white'>Register</button>
            </form>
        </div>
    )
}

export default Register

