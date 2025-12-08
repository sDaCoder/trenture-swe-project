"use client"

import axios from "axios"
import { useEffect } from "react"
import { toast } from "sonner"

const page = () => {

    useEffect(() => {
        const getUserInfo = async () => {
            try {
                const res = await axios.get('/api/users/profile')
                console.log(res.data);
            } catch (error: any) {
                toast.error(error.message)
                console.log(error);
            }
        }
        getUserInfo()
    }, [])

    return (
        <div className="flex items-center justify-center h-screen w-full">
            <h1>User Profile</h1>
        </div>
    )
}

export default page