import { useState } from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

const Pagination = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 21;

  const pages = [1, 2, 3, 4, 5, "...", totalPages];

  const handlePageClick = (page: number | string) => {
    if (typeof page === "number") {
      setCurrentPage(page);
    }
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-[40px] mb-[80px]">
      {/* Previous button */}
      <button
        className={`flex items-center justify-center w-8 h-8 rounded-full ${
          currentPage === 1
            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            : "hover:bg-gray-100"
        }`}
        onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <IoChevronBack />
      </button>

      {/* Page numbers */}
      {pages.map((page, index) => (
        <button
          key={index}
          className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium transition ${
            currentPage === page
              ? "bg-green-500 text-white"
              : "text-gray-700 hover:bg-gray-100"
          }`}
          onClick={() => handlePageClick(page)}
        >
          {page}
        </button>
      ))}

      {/* Next button */}
      <button
        className={`flex items-center justify-center w-8 h-8 rounded-full ${
          currentPage === totalPages
            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            : "hover:bg-gray-100"
        }`}
        onClick={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <IoChevronForward />
      </button>
    </div>
  );
};

export default Pagination;
