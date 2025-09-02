import Link from "next/link"

async function AdminPage() {
    return (

        <div className="text-center mt-4"><Link href={`/admin/users/`} className="mr-1.5 bg-blue-600 hover:bg-blue-800 text-white font-bold text-xl py-2 px-4 rounded-lg transition">Users List</Link></div>

    )
}

export default AdminPage