import { Dash_Header } from "@/components/shared/header";
import Button from "@/components/ui/button";
import { Doctor_Tabel } from "@/components/ui/table";

import { doctors } from "@/data";

const page = () => {
  return (
    <div className="mx-auto flex max-w-7xl flex-col space-y-10  py-10 bg-[#131619]">
      <div className="flex items-center justify-between">
        <Dash_Header heading={"All Doctors"} hideDate />
        <div className="w-[10%]">
          <Button>Add Doctor</Button>
        </div>
      </div>

      <Doctor_Tabel data={doctors} />
    </div>
  );
};

export default page;
