import { Dash_Header } from "@/components/shared/header";
import { PatientTable } from "@/components/ui/table";
import { patientData } from "@/data";

const page = () => {
  return (
    <div className="mx-auto flex max-w-7xl flex-col space-y-10  py-10 bg-[#131619]">
      <Dash_Header heading={"All Patients"} />

      <PatientTable data={patientData} />
    </div>
  );
};

export default page;
