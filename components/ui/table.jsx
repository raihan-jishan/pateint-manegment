"use client";
import { useState } from "react";
import { NameAvatar } from "./avatar";
import Pagination from "../helpers/pagination";

export const Patient_Tabel = ({ data = [], limit }) => {
  const visibileData = data.slice(0, limit);
  return (
    <table className="w-full text-left text-white">
      <thead className="border-b border-white/10 text-gray-400">
        <tr>
          <th className="py-4 px-2">Patient</th>
          <th className="py-4 px-2">Date</th>
          <th className="py-4 px-2">Status</th>
          <th className="py-4 px-2">Doctor</th>
          <th className="py-4 px-2 text-right">Actions</th>
        </tr>
      </thead>
      {visibileData.map((item, index) => {
        return (
          <tbody className="divide-y divide-white/5" key={index}>
            <tr className="hover:bg-white/5 transition-colors">
              <td className="py-4 px-2 font-medium gap-1 flex items-center">
                <NameAvatar name={item.name} />
                {item.name}
              </td>
              <td className="py-4 px-2 text-gray-300">{item.date}</td>
              <td className="py-4 px-2">
                <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-500">
                  {item.status}
                </span>
              </td>

              <td className="py-4 px-2 text-gray-300 flex gap-2 items-center">
                {" "}
                <NameAvatar name={item.name} /> {item.doctor}
              </td>
              <td className="py-4 px-2 text-right">
                <button className="text-green-500 hover:underline">
                  Schedule
                </button>
                <button className="ml-4 text-red-500 hover:underline">
                  Cancel
                </button>
              </td>
            </tr>
          </tbody>
        );
      })}
    </table>
  );
};

export const Doctor_Tabel = ({ data = [] }) => {
  // declare the per page diplay item
  const itemsPerPage = 5;

  const [currentPage, setCurrentPage] = useState(1);
  // Calculate the index of the first and last items
  const indexOfLastDoctor = currentPage * itemsPerPage;
  const indexOfFirstDoctor = indexOfLastDoctor - itemsPerPage;
  // slice the data array to show only the docotors for current page
  const currentDoctors = data.slice(indexOfFirstDoctor, indexOfLastDoctor);
  // calculate the total number of pages
  const totalPages = Math.ceil(data.length / itemsPerPage);
  // Handler for page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div>
      <table className="w-full text-left text-white">
        <thead className="border-b border-white/10 text-gray-400">
          <tr>
            <th className="py-4 px-2">Doctor</th>
            <th className="py-4 px-2">Specialty</th>
            <th className="py-4 px-2">Hospital</th>
            <th className="py-4 px-2">Location</th>
            <th className="py-4 px-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {currentDoctors.map((doctor, index) => {
            return (
              <tr className="hover:bg-white/5 transition-colors" key={index}>
                <td className="py-4 px-2 font-medium gap-1 flex items-center">
                  <NameAvatar name={doctor.name} />
                  {doctor.name}
                </td>
                <td className="py-4 px-2 text-gray-300">{doctor.specialty}</td>
                <td className="py-4 px-2">{doctor.hospital}</td>
                <td className="py-4 px-2">{doctor.location}</td>
                <td className="py-4 px-2 text-right">
                  <button className="text-blue-500 hover:underline">
                    View Profile
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export const PatientTable = ({ data = [] }) => {
  // declare the per page display items
  const itemsPerPage = 5;

  const [currentPage, setCurrentPage] = useState(1);
  // Calculate the index of the first and last items
  const indexOfLastPatient = currentPage * itemsPerPage;
  const indexOfFirstPatient = indexOfLastPatient - itemsPerPage;
  // slice the data array to show only the patients for the current page
  const currentPatients = data.slice(indexOfFirstPatient, indexOfLastPatient);
  // calculate the total number of pages
  const totalPages = Math.ceil(data.length / itemsPerPage);
  // Handler for page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div>
      <table className="w-full text-left text-white">
        <thead className="border-b border-white/10 text-gray-400">
          <tr>
            <th className="py-4 px-2">Patient Name</th>
            <th className="py-4 px-2">Age</th>
            <th className="py-4 px-2">Gender</th>
            <th className="py-4 px-2">Diagnosis</th>
            <th className="py-4 px-2">Doctor</th>
            <th className="py-4 px-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {currentPatients.map((patient, index) => {
            return (
              <tr className="hover:bg-white/5 transition-colors" key={index}>
                <td className="py-4 px-2 font-medium gap-1 flex items-center">
                  <NameAvatar name={patient.name} />
                  {patient.name}
                </td>
                <td className="py-4 px-2">{patient.age}</td>
                <td className="py-4 px-2">{patient.gender}</td>
                <td className="py-4 px-2 text-gray-300">{patient.diagnosis}</td>
                <td className="py-4 px-2">{patient.doctor}</td>
                <td className="py-4 px-2 text-right">
                  <button className="text-blue-500 hover:underline">
                    View Profile
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};
