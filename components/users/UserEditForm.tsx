"use client"

import { UpdateUserById } from "@/actions/user";
import { TUser } from "@/types/TUser";
import { useState } from "react"

type UserEditFormProps = {
    currentUser : TUser | null;
}





function UserEditForm({ currentUser }: UserEditFormProps) {
    const [firstname, setFirstName] = useState(currentUser?.firstname || "")
    const [lastname, setLastName] = useState(currentUser?.lastname || "")
    const [mobile, setMobile] = useState(currentUser?.mobile || "")

    async function handelUpdate() {
        const data = { firstname, lastname, mobile }
        const response = await UpdateUserById(currentUser?.id as string, data);

        if (!response) {
            alert("با خطا مواجه شد!")
            return;
        }

        alert("کاربر با موفقیت ویرایش شد!")
        location.href = "/admin/users"
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-blue-200 p-4 rounded-lg ">
            <h1 className="font-bold text-xl text-center col-start-1 col-end-3 ">update user </h1>
            <div>
                <label htmlFor="fertsname">first name</label>
                <input
                    className="w-full border rounded-lg py-1.5 px-3"
                    type="text"
                    id="firstname"
                    onChange={(txet) => setFirstName(txet.target.value)}
                    value={firstname}
                />
            </div>

            <div>
                <label htmlFor="lastname">last name</label>
                <input
                    className="w-full border rounded-lg py-1.5 px-3"
                    type="text"
                    id="lastname"
                    onChange={(text) => setLastName(text.target.value)}
                    value={lastname}
                />

            </div>

            <div>
                <label htmlFor="Mobile">mobile</label>
                <input
                    className="w-full border rounded-lg py-1.5 px-3"
                    type="number"
                    id="mobile"
                    onChange={(text) => setMobile(text.target.value)}
                    value={mobile}
                />
            </div>

            <div className="col-start-1 col-end-3">
                <button
                    className="bg-blue-600 text-white rounded-lg py-1.5 px-3 cursor-pointer hover:bg-blue-800 transition"
                    onClick={handelUpdate}
                >Save</button>
            </div>
        </div>
    )
}

export default UserEditForm