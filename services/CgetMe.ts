import { BASE_API_URL } from "@/global";
import { getServerCookie } from "@/lib/server-cookies";
import { Data } from "@/types/CgetMe";
import axios from "axios";

type ResponseData = {
    status: boolean;
    message: string;
    data?: Data;
}

const GetMeApi = async (): Promise<ResponseData> => { 
  try {
    const token = await getServerCookie("token");
    console.log(token)
    const response = await axios.get(`${BASE_API_URL}/customers/me`, {
      headers: {
        "Content-Type": "application/json",
        "app-key": "17a24ca5129ed12cb206d8fa9e4ddd55b41c3252",
        Authorization : `Bearer ${token}`,
      }
    });
    const data = response.data;
    return {
      status: true,
      message: "Mantap jiwa sukses bang",
      data: data.data,
    };
  } catch (error) {
    return {
      status: false,
      message: "Nigga error",
    };
  }
}
  
export default GetMeApi;