import { useState } from "react"
import axios from "axios"

import type { UserForm } from "../types/user_types"
import { registerUser } from "../services/user.api"
import { useNavigate } from "react-router-dom"


export default function Register() {

const navigate = useNavigate()

    const [userForm, setUserForm] = useState<UserForm>({
        fname: "",
        lname: "",
        phone : "",
        email: "",
        password: ""
    })

    const [loading, setLoading] = useState<boolean>(false)

    const saveUser = async (payload: UserForm): Promise<void> => {

                
        setLoading(true)

        try {

            const res = await registerUser(payload)

            alert(res.message)                 
            
            // save this to local storage
            localStorage.setItem("user_id", res.user_id)

            // optional reset
            setUserForm({
                fname: "",
                lname: "",
                phone: "",
                email: "",
                password: ""
            })

            setTimeout(() => {
                navigate('/verify')
            }, 2000)

        } catch (error: unknown) {

            if (axios.isAxiosError(error)) {
                console.log("Axios Error:", error.response?.data)
                alert(error.response?.data?.message || "Request failed")
            } else {
                console.log("Unknown Error:", error)
                alert("Something went wrong")
            }

        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ): Promise<void> => {

        e.preventDefault()

        if (
            !userForm.fname.trim() ||
            !userForm.lname.trim() ||
            !userForm.phone.trim() ||
            !userForm.email.trim() ||
            !userForm.password.trim()
        ) {
            alert("All inputs are required")
            return
        }

        await saveUser(userForm)
    }

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ): void => {

        const { name, value } = e.target

        setUserForm((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    return (

        <div className="h-screen w-full bg-blue-900 flex items-center justify-center">

            <form
                onSubmit={handleSubmit}
                className="bg-gray-400 flex items-center justify-center flex-col p-4 rounded gap-3 w-80"
            >

                <h3 className="text-lg font-bold">
                    Register
                </h3>

                <div className="flex flex-col gap-3 w-full">

                    <input
                        type="text"
                        placeholder="First name"
                        className="border border-gray-600 px-2 py-1 rounded text-sm"
                        name="fname"
                        value={userForm.fname}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        placeholder="Last name"
                        className="border border-gray-600 px-2 py-1 rounded text-sm"
                        name="lname"
                        value={userForm.lname}
                        onChange={handleChange}
                    />
                    <input
                        type="text"
                        placeholder="Phone"
                        className="border border-gray-600 px-2 py-1 rounded text-sm"
                        name="phone"
                        value={userForm.phone}
                        onChange={handleChange}
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        className="border border-gray-600 px-2 py-1 rounded text-sm"
                        name="email"
                        value={userForm.email}
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="border border-gray-600 px-2 py-1 rounded text-sm"
                        name="password"
                        value={userForm.password}
                        onChange={handleChange}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-green-500 hover:bg-green-600 rounded text-sm py-2 text-white disabled:opacity-50"
                    >
                        {loading ? "Saving..." : "Save"}
                    </button>

                </div>

            </form>

        </div>
    )
}