import { useState, useRef } from "react"
import type { FormEvent } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

import type { OtpNumber } from "../types/otp_types"
import { verifyOtp } from "../services/otp.api"

const OTP_FIELDS = ["num1", "num2", "num3", "num4"] as const

type OtpFormState = Record<typeof OTP_FIELDS[number], string>

export default function Verify() {

    const navigate = useNavigate()

    const [otpForm, setOtpForm] = useState<OtpFormState>({
        num1: "",
        num2: "",
        num3: "",
        num4: "",
    })

    const [loading, setLoading] = useState(false)

    const inputRefs = useRef<(HTMLInputElement | null)[]>([])
    const formRef = useRef<HTMLFormElement>(null)

  

    const checkOtp = async (code: OtpNumber): Promise<void> => {
        
        
        const user_id = localStorage.getItem("user_id")
        if (!user_id) {
            throw new Error("User Id not found")
        }
       
        setLoading(true)
        try {
            const res = await verifyOtp(user_id, code)
            alert(res.message)
            setOtpForm({ num1: "", num2: "", num3: "", num4: "" })
            navigate("/login")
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

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const allFilled = OTP_FIELDS.every((key) => otpForm[key] !== "")
        if (!allFilled) {
            alert("All inputs required!")
            return
        }

        const code = {
            num1: otpForm.num1.trim(),
            num2: otpForm.num2.trim(),
            num3: otpForm.num3.trim(),
            num4: otpForm.num4.trim(),
        }

        await checkOtp(code)
    }

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>,
        index: number
    ) => {
        const { name, value } = e.target

        if (!/^\d?$/.test(value)) return

        const updatedForm = { ...otpForm, [name]: value }
        setOtpForm(updatedForm)

        if (value) {
            if (index < OTP_FIELDS.length - 1) {
                inputRefs.current[index + 1]?.focus()
            } else {
                // Last digit — defer submit to let React flush state first
                const allFilled = OTP_FIELDS.every((key) => updatedForm[key] !== "")
                if (allFilled) {
                    setTimeout(() => formRef.current?.requestSubmit(), 0)
                }
            }
        }
    }

    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number
    ) => {
        if (e.key === "Backspace" && !otpForm[OTP_FIELDS[index]] && index > 0) {
            inputRefs.current[index - 1]?.focus()
        }
    }

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-blue-900 via-blue-700 to-indigo-900 flex items-center justify-center p-4">
            <div className="bg-white shadow-2xl rounded-3xl w-full max-w-md p-8 flex flex-col items-center gap-6">

                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-800">Verify OTP</h2>
                    <p className="text-gray-500 mt-2 text-sm">
                        Enter the 4-digit code sent to your email/WhatsApp
                    </p>
                </div>

                <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="flex flex-col items-center gap-6 w-full"
                >
                    <div className="flex items-center justify-center gap-3 w-full">
                        {OTP_FIELDS.map((name, index) => (
                            <input
                                key={name}
                                ref={(el) => { inputRefs.current[index] = el }}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                name={name}
                                value={otpForm[name]}
                                onChange={(e) => handleChange(e, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                autoFocus={index === 0}
                                className="
                                    w-14 h-14
                                    text-center
                                    text-xl font-bold
                                    rounded-2xl
                                    border border-gray-300
                                    bg-gray-100
                                    focus:ring-2 focus:ring-blue-500
                                    focus:outline-none
                                "
                            />
                        ))}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="
                            w-full bg-blue-600 hover:bg-blue-700
                            text-white font-semibold py-3 rounded-2xl
                            transition-all shadow-md
                            disabled:opacity-50
                        "
                    >
                        {loading ? "Verifying..." : "Verify Code"}
                    </button>
                </form>

                <p className="text-sm text-gray-500">
                    Didn't receive the code?
                    <span className="text-blue-600 font-medium cursor-pointer ml-1 hover:underline">
                        Resend
                    </span>
                </p>

            </div>
        </div>
    )
}