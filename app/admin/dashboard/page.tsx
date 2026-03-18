import GetMeApi from "@/services/getMe"
import { GetMe } from "@/types/getMe"


const DashboardPage = async() => {
  let name='';
  let role='';
  const response = await GetMeApi() ;
  if (!response.status) {
    console.log('You must login nigga');
  }else{
    name = response.data?.name||'';
    role = response.data?.user.role||'';
  }
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-black">Admin Dashboard</h1>
      <p className="text-black">Welcome to the admin dashboard.</p>
      <div className="border border-gray-700 rounded-md p-2 text-black">
        <div className="">Name</div>
        <div className="">{name}</div>
        <div className="">Roleapp/admin/dashboard/layout.tsx</div>
        <div className="">{role}</div>
      </div>
    </div>
  )
}
export default DashboardPage