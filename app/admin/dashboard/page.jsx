import { Dash_Header } from "@/components/shared/header";
import { StatCard } from "@/components/ui/card";
import   { Patient_Tabel } from "@/components/ui/table";
import { patients } from "@/data";
import Dashboard_Layout from "@/layout/dash_layout";
import { TriangleAlert } from "lucide-react";
import { Hourglass } from "lucide-react";
import { CalendarCheck2 } from "lucide-react";
import Link from "next/link";

const page = () => {
  return (
    <Dashboard_Layout>
      <div className="mx-auto flex max-w-7xl flex-col space-y-14 px-6 py-10 bg-[#131619]">
        <Dash_Header
          heading={"Welcome, Admin 👋 "}
          description={" Start the day by managing new appointments."}
        />

        <section className="grid w-full grid-cols-1 gap-5 sm:grid-cols-3">
          <StatCard
            type={"appointments"}
            count={94}
            label={"Total number of scheduled appointments"}
            icon={<CalendarCheck2 size={30} className="text-yellow-500" />}
          />

          <StatCard
            type={"pending"}
            count={32}
            label={"Total number of pending appointment"}
            icon={<Hourglass size={30} className="text-green-300" />}
          />

          <StatCard
            type={"cancelled"}
            count={56}
            label={"Total number of Cancelled appointments"}
            icon={<TriangleAlert className="text-red-400" size={30} />}
          />
        </section>
        <Link href={'/admin/all-appoitments'} className="flex items-end justify-end text-gray-400  hover:text-gray-300 cursor-pointer">
          Browse all
        </Link>
        <section className="rounded-xl border border-white/10 bg-[#1A1D21] p-5 -mt-10">
          <div className="overflow-x-auto">
            <Patient_Tabel data={patients} limit={2} />
          </div>
        </section>
      </div>
    </Dashboard_Layout>
  );
};

export default page;
