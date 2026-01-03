import { Dash_Header } from "@/components/shared/header";
import Dashboard_Layout from "@/layout/dash_layout";

const page = () => {
  return (
    <Dashboard_Layout>
      <div className="mx-auto flex max-w-7xl flex-col space-y-10 px-6 py-10 bg-[#131619] min-h-screen text-white">
        <Dash_Header
          heading={"Profile"}
          description={"Manage your personal information and account security."}
          hideDate
        />

        {/* Profile Header Card */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#1A1D21] p-8">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
            <div className="relative">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
                alt="Admin Avatar"
                className="h-24 w-24 rounded-full border-2 border-[#24AE7C]  p-1 object-cover bg-[#0D0F10]"
              />
              <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-[#1A1D21] bg-[#24AE7C]"></span>
            </div>

            <div className="flex-1 space-y-1 text-center md:text-left">
              <h2 className="text-2xl font-bold tracking-tight">Alex Rivera</h2>
              <p className="text-sm text-gray-400">
                System Administrator •{" "}
                <span className="text-[#04e190]">Active</span>
              </p>
              <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
                <button className="rounded-full bg-[#1fcd8d] px-4 py-2 text-sm font-semibold text-black hover:bg-[#1fcd8de5] transition-all cursor-pointer">
                  Update Photo
                </button>
                <button className="  border border-white/10 bg-white/5 px-4 py-2 rounded-full text-sm font-semibold hover:bg-white/10 transition-all">
                  View Public Profile
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Information Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Account Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#1A1D21] p-6">
              <h3 className="mb-6 text-lg font-semibold border-b border-white/5 pb-4">
                Personal Information
              </h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Full Name</label>
                  <p className="font-medium">Alex Rivera</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Email Address</label>
                  <p className="font-medium">alex.rivera@admin.com</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Phone Number</label>
                  <p className="font-medium">+1 (555) 000-0000</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Timezone</label>
                  <p className="font-medium">GMT -5 (EST)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Security & Stats Sidebar */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#1A1D21] p-6">
              <h3 className="mb-4 text-lg font-semibold">Security Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">
                    2FA Authentication
                  </span>
                  <span className="rounded bg-green-500/10 px-2 py-1 text-xs text-green-500">
                    Enabled
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Last Login</span>
                  <span className="text-sm">2 hours ago</span>
                </div>
                <button className="w-full mt-2 rounded-lg border border-red-500/20 py-2 text-sm text-red-500 hover:bg-red-500/10 transition-all">
                  Reset Password
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Dashboard_Layout>
  );
};

export default page;
