import React from "react";
import Navbar from "./Navbar";

const Teaching = () => {
  const courses = [
    {
      name: "Science and Engineering of Materials",
      credits: "1 credit",
      suitableFor: "UG",
    },
    {
      name: "Polymers",
      credits: "1 credit, 3 credit",
      suitableFor: "UG",
    },
    {
      name: "Structural and Functional Polymers",
      credits: "1 credit, 3 credit",
      suitableFor: "UG, PG",
    },
    {
      name: "Soft Matter Science",
      credits: "1 credit, 3 credit",
      suitableFor: "UG, PG",
    },
    {
      name: "Nature Inspired Materials Engineering",
      credits: "1 credit, 2 credit",
      suitableFor: "UG, PG",
    },
    {
      name: "Hierarchical & Supramolecular Materials",
      credits: "1 credit",
      suitableFor: "UG, PG",
    },
    {
      name: "Antifouling and Antimicrobial Materials (TBI)",
      credits: "1 credit",
      suitableFor: "UG, PG",
    },
    {
      name: "Life Cycle Assessment (TBI)",
      credits: "1 credit",
      suitableFor: "UG, PG",
    },
  ];

  return (
    <div>
      <Navbar />

      <div className="w-[92%] sm:w-[85%] max-w-7xl mx-auto mt-10 sm:mt-12 mb-16">
        {/* Page Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#b33c00] mb-8 sm:mb-10">
          Teaching
        </h1>

        {/* Responsive Table Wrapper */}
        <div className="overflow-x-auto rounded-lg shadow-lg">
          <table className="min-w-full bg-white text-sm sm:text-base">
            <thead className="bg-[#2bbbad] text-white">
              <tr>
                <th className="px-4 sm:px-6 py-3 text-left whitespace-nowrap">
                  Course
                </th>
                <th className="px-4 sm:px-6 py-3 text-center whitespace-nowrap">
                  Credits
                </th>
                <th className="px-4 sm:px-6 py-3 text-center whitespace-nowrap">
                  Suitable for
                </th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {courses.map((course, idx) => (
                <tr key={idx} className="hover:bg-gray-100 transition-colors">
                  <td className="px-4 sm:px-6 py-4 whitespace-normal">
                    {course.name}
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-center whitespace-nowrap">
                    {course.credits}
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-center whitespace-nowrap">
                    {course.suitableFor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Hint */}
        <p className="text-center text-gray-600 mt-4 text-sm sm:hidden">
          ↔️ Swipe left/right to view the full table
        </p>
      </div>
    </div>
  );
};

export default Teaching;
