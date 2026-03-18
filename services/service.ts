import { APP_Key, BASE_API_URL } from "@/global";
import { getServerCookie } from "@/lib/server-cookies";
import { Service } from "@/types/getService";
import axios from "axios";


type ResponseData = {
  status: boolean;
  message: string;
  data?: Service[];
}

export const GetService = async (token: string): Promise<ResponseData> => {
  try {
    const token = await getServerCookie("token"); 
    console.log("data")
        const response = await axios.get(`${BASE_API_URL}/services?page=1&quantity=10`, {
      headers: {
        'Content-Type': 'application/json',
        'app-key': APP_Key,
        'Authorization': `Bearer ${token}`,
      },
    });
    const data = response.data
    return {
      status: true,
      message: "Sip Jos jos",
      data: data.data
    }
  } catch (error) {
    console.log("Error fetching services:", error);
    return {
      status: false,
      message: "Kau terlalu Nigga untuk ke Services"
    }
  }
}
export const CreateUpdateCustomer = async (id: number | undefined, customerData: { name: string, customer_number: string, phone: string, address: string, service_id: number, username: string, password: string }): Promise<ResponseData> => {
    try {
        const token = await getServerCookie("token");
        let response;
        if (id === undefined) {
             response = await axios.post(`${BASE_API_URL}/customers`, customerData, {
                headers: {
                    "Content-Type": "application/json",
                    'app-key': APP_Key,
                'authorization': `Bearer ${token}`
            }
        });
        } else {
            response = await axios.put(`${BASE_API_URL}/customers/${id}`, customerData, {
                headers: {
                    "Content-Type": "application/json",
                    'app-key': APP_Key,
                'authorization': `Bearer ${token}`
            }
        });
        }
        const data = response.data
        return {
            status: true,
            message: "Service added successfully",
            data: data.data
        }
    }
    catch (error : any) {
        return {
            status: false,
            message: `Failed to ${id ? "update" : "add"} customer. ${error.response.data.message || "Unknown error"}`,
        };
    }
}
