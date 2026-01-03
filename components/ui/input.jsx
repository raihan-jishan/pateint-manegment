import { ChevronDown } from "lucide-react";
import { Calendar } from "lucide-react";
import { Search } from "lucide-react";
import Image from "next/image";

export const Input = ({ icon, type, id, placeholder }) => {
  return (
    <div
      className={`group flex items-center gap-3 rounded-md border border-gray-700 bg-[#1A1D21] px-4 py-3 focus-within:border-[#24AE7C] transition-colors`}
    >
      {icon}
      <input
        type={type}
        id={id}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm font-medium placeholder:text-gray-500 focus:outline-none"
      />
    </div>
  );
};
export const ListInput = () => {
  return (
    <>
      {" "}
      <div className="relative flex items-center w-full bg-[#161b22] border border-gray-700 rounded-lg p-2 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
        {/* Search Icon */}
        <Search className="w-5 h-5 text-gray-500 ml-2" />

        {/* Selected Doctor "Pill" */}
        <div className="flex items-center bg-[#21262d] border border-gray-600 rounded-md px-2 py-1 ml-3 cursor-pointer hover:bg-[#30363d]">
          <Image
            src="https://randomuser.me/api/portraits/men/98.jpg"
            alt="Doctor"
            width={100}
            height={50}
            className="w-5 h-5 rounded-full object-cover mr-2"
          />
          <span className="text-gray-200 text-sm font-medium whitespace-nowrap">
            Dr. Adam Smith
          </span>
        </div>

        {/* Spacer to push chevron to the right */}
        <div className="grow"></div>

        {/* Dropdown Chevron */}
        <ChevronDown className="w-5 h-5 text-gray-500 mr-2 cursor-pointer" />
      </div>
    </>
  );
};

export const DatePicker = () => {
  return (
    <>
      <div className="relative flex items-center w-full bg-[#161b22] border border-gray-700 rounded-lg p-2 focus-within:ring-1 focus-within:ring-blue-500 transition-all group">
        {/* Calendar Icon */}
        <Calendar className="w-5 h-5 text-gray-500 ml-2 group-focus-within:text-blue-500" />

        {/* The Actual Input */}
        <input
          type="date"
          className="bg-transparent w-full text-gray-200 text-sm p-2 outline-none appearance-none cursor-pointer scheme-dark"
          style={{
            WebkitAppearance: "none",
          }}
          aria-label="Select your appointment date"
        />

        {/* Custom arrow/indicator if needed, or rely on browser default */}
      </div>
    </>
  );
};

export const RadioInput = ({ label }) => {
  return (
    <div className="flex items-center justify-center ps-4   bg-neutral-primary-soft rounded-base   ">
      <input
        id="bordered-radio-1"
        type="radio"
        value=""
        name="bordered-radio"
        className="w-4 h-3 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
      />
      <label
        htmlFor="bordered-radio-1"
        className="w-full py-4 select-none ms-2 text-sm font-medium text-heading"
      >
        {label}
      </label>
    </div>
  );
};
