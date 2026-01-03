export const PageHeading = ({ label, description }) => {
  return (
    <div className="mb-4">
      <h1 className="text-3xl font-semibold md:text-4xl font-montserrat ">
        {label}
      </h1>
      <p className="mt-2 text-gray-400 ">{description}</p>
    </div>
  );
};
