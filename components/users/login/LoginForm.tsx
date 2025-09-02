"use client"

import { CreateCookie } from "@/actions/cookie"
import { LoginAction } from "@/actions/login"
import { useState } from "react"

function LoginForm() {

    const [mobile, setmobile] = useState("")
    const [password, setpassword] = useState("")


    async function handelLogin() {
        const response = await LoginAction(mobile, password)


        if (!response) {
            alert("خطایی رخ داد ! بعدا تلاش کنید.")
            return;
        }

        if (response.succsess === false) {

            alert(response.message)

            return;
        }

        if (!response.code) {
            alert(response.message)
            return;
        }


        await CreateCookie(response.code);

        location.href = "/admin"
    }

    return (
        <div className="space-y-6 bg-blue-100 p-3 rounded-lg">
            <div className="flex flex-col">

                <label htmlFor="">Mobile</label>
                <input type="text" id="mobile" onChange={(txet) => setmobile(txet.target.value)} className="border py-1.5 px px-3 rounded-lg bg-blue-100" />

            </div>
            <div className="flex flex-col">
                <label htmlFor="">Password</label>
                <input type="text" id="password" onChange={(txet) => setpassword(txet.target.value)} className="border py-1.5 px px-3 rounded-lg bg-blue-100" />
            </div>
            <div className="text-center">
                <button onClick={handelLogin} className="bg-blue-600 py-2 px-4 rounded-lg text-center cursor-pointer w-33 transition hover:bg-blue-800 text-white ">

                    login
                </button>
            </div>
        </div>
    )
}

export default LoginForm