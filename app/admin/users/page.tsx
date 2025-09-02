import { GetAllUsers } from "@/actions/user"
import DeleteUserBtn from "@/components/users/DeleteUserBtn"
import Link from "next/link"


async function UsersPage() {
    const users = await GetAllUsers()



    return (
        <div className="bg-blue-600 max-w-[600px] m-auto py-0.5 mt-8 px-4 rounded-lg">
            <div className="bg-blue-100 rounded-xl shadow-lg w-full mx-auto my-12 p-8">
                <div className="flex items-center justify-between">
                    <h1 className="text-center pb-3 font-bold text-xl">users List</h1>
                    <Link href={`/admin/users/add`} className="text-amber-50 mb-6 bg-blue-600 px-3 rounded-lg font-bold text-lg transition hover:bg-blue-800">add</Link>
                </div>


                <table className="w-full text-center">

                    <thead>

                        <tr className="border">
                            <th className="border">firstname</th>
                            <th className="border">lastname</th>
                            <th className="border">mobile</th>
                            <th className="border">Actions</th>
                        </tr>

                    </thead>

                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="border">
                                <td className="border">{user.firstname}</td>
                                <td className="border">{user.lastname}</td>
                                <td className="border">{user.mobile}</td>
                                <td className="border">
                                    <Link href={`/admin/users/${user.id}`} className="px-2.5 text-white bg-blue-600 my-1.5 rounded-lg cursor-pointer mr-4">edit</Link>
                                    <DeleteUserBtn userId={user.id} />
                                </td>
                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>
        </div>
    )
}

export default UsersPage 