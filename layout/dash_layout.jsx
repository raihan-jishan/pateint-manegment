import Dashboard_sidebar from "@/components/shared/sidebar";
const Dashboard_Layout = ({ children }) => {
  return (
    <div>
      <div className="  ">
        <Dashboard_sidebar />
        <div className="p-4 sm:ml-48">
          <div className=" p-3   ">
            <div className={`  gap-4 -mt-10`}>{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard_Layout;
