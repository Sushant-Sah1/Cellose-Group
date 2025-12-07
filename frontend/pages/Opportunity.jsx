import React from "react";
import Navbar from "./Navbar";

const Opportunity = () => {
  const opportunityList = [
    "Internships",
    "e-Internships (especially during this pandemic)",
    "External bachelor and master projects",
    "PhD",
    "Post-Doctoral Fellow",
    "Project Staff",
  ];

  return (
    <div>
      <Navbar />

      <div className="w-[92%] sm:w-[85%] max-w-6xl m-auto mt-10 sm:mt-12 mb-16">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#b33c00] mb-8 sm:mb-10">
          Opportunities
        </h1>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <div className="flex justify-center">
            <img
              src="https://people.iith.ac.in/mudrika/img/Opportunities.png"
              alt="Opportunities at Cellulose Group"
              className="rounded-2xl shadow-md max-h-[360px] sm:max-h-[420px] object-cover w-full md:w-auto"
            />
          </div>

          {/* Right Content */}
          <div className="space-y-6 px-2 text-center md:text-left">
            <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
              If you believe{" "}
              <span className="italic">‘materials enable better life’</span>,
              <br />
              we invite you to apply with us @ <b>Cellulose Group</b>.
            </p>

            <div>
              <h2 className="font-semibold text-gray-800 mb-3 text-lg">
                We can work together through:
              </h2>

              <ol className="list-decimal pl-6 space-y-2 text-gray-700 text-sm sm:text-base leading-relaxed">
                {opportunityList.map((opt, idx) => (
                  <li key={idx}>{opt}</li>
                ))}
              </ol>
            </div>

            <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
              You may reach us at{" "}
              <a
                href="mailto:cellulosegroup@iith.ac.in"
                className="text-[#2bbbad] underline"
              >
                cellulosegroup@iith.ac.in
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Opportunity;
