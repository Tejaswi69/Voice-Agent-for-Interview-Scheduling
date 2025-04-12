import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-gradient-to-black from-red-50 via-orange-700 to-yellow-50">
      <div className="min-h-screen bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 p-6">
        <div className="bg-green-50 bg-opacity/90 backdrop-blur-md rounded-xl shadow-xl p-10 max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="flex justify-center mb-6">
              <div className="bg-indigo-200 rounded-full p-4 shadow-lg">
                <svg
                  className="h-12 w-12 text-indigo-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
            </div>
            <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight mb-3">
              Welcome to{" "}
              <span className="text-indigo-700">Interactly Dashboard</span>
            </h1>
            <p className="text-gray-600 text-lg">
              Streamline your interview scheduling with voice-powered tools
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Jobs */}
            <Link
              to="/job"
              className="bg-white hover:bg-indigo-100 transition-all duration-300 shadow-md border border-gray-200 p-6 rounded-xl text-center group"
            >
              <div className="flex justify-center mb-3">
                <div className="bg-blue-200 rounded-full p-3 group-hover:bg-blue-300 transition-colors">
                  <svg
                    className="h-6 w-6 text-blue-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="font-semibold text-gray-800 group-hover:text-indigo-700">
                Jobs
              </h3>
              <p className="text-sm text-gray-500 mt-1">Manage job postings</p>
            </Link>

            {/* Candidates */}
            <Link
              to="/candidate"
              className="bg-white hover:bg-green-100 transition-all duration-300 shadow-md border border-gray-200 p-6 rounded-xl text-center group"
            >
              <div className="flex justify-center mb-3">
                <div className="bg-green-200 rounded-full p-3 group-hover:bg-green-300 transition-colors">
                  <svg
                    className="h-6 w-6 text-green-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="font-semibold text-gray-800 group-hover:text-green-700">
                Candidates
              </h3>
              <p className="text-sm text-gray-500 mt-1">Manage candidates</p>
            </Link>

            {/* Appointments */}
            <Link
              to="/appointment"
              className="bg-white hover:bg-purple-100 transition-all duration-300 shadow-md border border-gray-200 p-6 rounded-xl text-center group"
            >
              <div className="flex justify-center mb-3">
                <div className="bg-purple-200 rounded-full p-3 group-hover:bg-purple-300 transition-colors">
                  <svg
                    className="h-6 w-6 text-purple-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="font-semibold text-gray-800 group-hover:text-purple-700">
                Appointments
              </h3>
              <p className="text-sm text-gray-500 mt-1">Schedule interviews</p>
            </Link>

            {/* Voice Agent */}
            <Link
              to="/conversation"
              className="bg-white hover:bg-pink-100 transition-all duration-300 shadow-md border border-gray-200 p-6 rounded-xl text-center group"
            >
              <div className="flex justify-center mb-3">
                <div className="bg-pink-200 rounded-full p-3 group-hover:bg-pink-300 transition-colors">
                  <svg
                    className="h-6 w-6 text-pink-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="font-semibold text-gray-800 group-hover:text-pink-700">
                Voice Agent
              </h3>
              <p className="text-sm text-gray-500 mt-1">Interview simulation</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
