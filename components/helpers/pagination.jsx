const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };
  return (
    <div className="flex justify-between items-center mt-4">
      <button
        className="text-white py-2 px-4 bg-gray-700 rounded hover:bg-gray-600"
        onClick={handlePrev}
        disabled={currentPage === 1}
      >
        Page {currentPage} of {totalPages}
      </button>
      <button
        className="text-white py-2 px-4 bg-gray-700 rounded hover:bg-gray-600"
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
