import { Dash_Header } from "@/components/shared/header";
import  { Patient_Tabel } from "@/components/ui/table";
import { patients } from "@/data";

const page = () => {
  return (
    <div className="mx-auto flex max-w-7xl flex-col space-y-10  py-10 bg-[#131619]">
      <Dash_Header heading={'All Appoitments'}  />
      <Patient_Tabel  data={patients}/>
    </div>
  );
};

export default page;
