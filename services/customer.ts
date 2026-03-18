import { APP_Key, BASE_API_URL } from '@/global';
import { getServerCookie } from '@/lib/server-cookies';
import { customer } from '@/types/customer';
import axios from 'axios';
type ResponseData = {
    status: boolean
    message: string
    data?: customer[]
}
export const GetCustomerApi = async (): Promise<ResponseData> => {
    try {
        const token = await getServerCookie("token");
        const response = await axios.get(`${BASE_API_URL}/customers?page=1&quantity=10&search=`, { 
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'app-key': APP_Key,
                'authorization': `Bearer ${token}`
            },
        });
        const data = response.data;
        return {
            status: true,
            message: "Customer data fetched successfully",
            data: data.data
        };
    } catch (error) {
        return {
            status: false,
            message: "Failed to fetch customer data",
        };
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
            })
        } else {
              response = await axios.patch(`${BASE_API_URL}/customers/${id}`, customerData, {
            headers: {
                "Content-Type": "application/json",
                'app-key': APP_Key,
                'authorization': `Bearer ${token}`
            }
        })
        }


        const data = response.data
        return {
            status: true,
            message: `Service ${id ? "updated" : "added"} successfully`,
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
