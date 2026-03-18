"use client"
import Link from "next/link";
import { BASE_API_URL } from "@/global";
import { storeCookie } from "@/lib/client-cookies"
import axios from "axios";
import Image from "next/image"
import { useRouter } from "next/navigation"
import { FormEvent, useState } from "react"
import { ToastContainer, toast } from "react-toastify"

type responseLogin = {
  success: boolean;
  message: string;
  token?: string;
  role?: string;
}

const Loginpage = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault()
      const url = `${BASE_API_URL}/auth`
      const payload = JSON.stringify({ username, password })
      const response = await axios.post(url, payload, {

        headers: {
          "Content-Type": "application/json",
          "app-key": "17a24ca5129ed12cb206d8fa9e4ddd55b41c3252"
        }

      })
      const data: responseLogin = response.data
      if (data.success == true) {
        const role = data.role
        if (role === `CUSTOMER`) {
          toast(data.message, { hideProgressBar: true, containerId: `toastLogin`, type: "success", autoClose: 2000 })
          storeCookie("token", data.token||'')
          storeCookie("role", data.role||'')
          setTimeout(() => router.replace(`/customer/dashboard`), 1000)
        } else {
          toast('You are not Customer Nigga', { hideProgressBar: true, containerId: `toastLogin`, type: "warning", autoClose: 2000 })
        }
      }
      else toast(data.message, { hideProgressBar: true, containerId: `toastLogin`, type: "warning" })
    } catch (error) {
      console.log(error);
      toast(`Something wrong`, { hideProgressBar: true, containerId: `toastLogin`, type: "error" })
    }
  }


  return (
    <div className="flex items-center justify-center h-screen bg-gray-200">
      <ToastContainer containerId={`toastLogin`} />
      <div className=" w-90 p-12 bg-white rounded-3xl shadow-md">
        <h1 className="text-3xl font-bold mb-8 text-center text-black">Customer Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="text-gray-700 text-sm font-bold mb-2">
              Username
            </label>
            <input
              className="border rounded w-full py-2 px-3 text-gray-700"
              id="username"
              name="username"
              type="text"
              onChange={e => setUsername(e.target.value)}
            />
          </div>
          <div className="mb-5">
            <label className="text-gray-700 text-sm font-bold mb-2">
              Password
            </label>
            <input
              className="border rounded w-full py-2 px-3 text-gray-700 mb-3"
              id="password"
              name="password"
              type="password"
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <div className="flex items-center justify-center">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-28 rounded"
              type="submit"
            >
              Login
            </button>

          </div>
        </form>
      </div>
    </div>
  )
};

export default Loginpage;