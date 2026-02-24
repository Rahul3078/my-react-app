import { LogIn } from 'lucide-react'
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Login from './Login'
import axios from "axios"
const Signup = () => {
    let apiurl = import.meta.env.VITE_API_URL

    const [formData, setformData] = useState({
        username: "",
        email: "",
        password: "",
        confirm_password: "",
        fcim_id: "",
        country_name: ""


    })
    let navigate = useNavigate();

    async function submit(e) {
        e.preventDefault()

        let data = {
            userName: formData.username,
            email: formData.email,
            password: formData.password,
            conformPassword: formData.confirm_password,
            fcmId: formData.fcim_id,
            countryName: formData.country_name
        }


        await axios.post(`${apiurl}signup`, data)
            .then((result) => {
                console.log(result.data.message)
                alert(result.data.message)
                if (result.data.result) {
                    setTimeout(() => {
                        navigate("/login")
                    }, 1000);
                }

            }).catch((err) => {

                alert(err.response.data.message)
            });

    }



    function handleChange(e) {
        let name = e.target.name;
        let value = e.target.value;
        setformData((prev) => ({ ...prev, [name]: value }))
    }

    return (
        <div id='center'>
            <div id='signup'>
                <form onSubmit={submit} id='signform'>
                    <div id='middile'>
                        <h2 id='signh2'>Signup </h2>
                        <h4 id='signh4'>Create An Account</h4>
                        <p>Create an account to enjoy all the services</p>
                    </div>
                    <label htmlFor="">Username</label>
                    <input type="text" name="username" value={formData.username} onChange={handleChange} placeholder='enter your Username' />
                    <label htmlFor="">Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder='Enter your email' />
                    <label htmlFor="">Password</label>
                    <input type="number" name="password" value={formData.password} onChange={handleChange} placeholder='enter your Password' />
                    <label htmlFor="">Confirm Password</label>
                    <input type="" name="confirm_password" value={formData.confirm_password} onChange={handleChange} placeholder='enter confirm password' />
                    <label htmlFor="">FCIM Id</label>
                    <input type="number" name="fcim_id" value={formData.fcim_id} onChange={handleChange} placeholder='enter code' />
                    <label htmlFor="">Country Name</label>
                    <input type="text" name="country_name" value={formData.country_name} onChange={handleChange} placeholder='enter country name' />

                    <button id='signbtn' type='submit' style={{ width: "50%" }} >Submit Form</button>
                    <p id='signpara'>Already have an account? <Link to="/login" > sign in</Link> </p>
                    <p>current values: {formData.username} {formData.email} {formData.password} {formData.confirm_password} {formData.fcim_id} {formData.country_code}    </p>
                </form>
            </div>
        </div>
    )
}

export default Signup
