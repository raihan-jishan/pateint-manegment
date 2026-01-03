const Button = ({ children }) => {
  const primaryColor = "#24AE7C";
  return (
    <button
      type="submit"
      className={`font-montserrat   mt-4 w-full rounded-md bg-[#24AE7C] 
      hover:opacity-95 cursor-pointer  
      px-6 py-3 font-bold text-sm text-black transition-all   focus:outline-none focus:ring-2 focus:${primaryColor} focus:ring-offset-2 focus:ring-offset-[#131619]`}
    >
      {children}
    </button>
  );
};

export default Button;
