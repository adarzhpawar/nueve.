"use client";

import React, { useState, useMemo } from "react";
import { User } from "@/db/schema/users";
import { StudentList } from "@/components/students/StudentList";
import { StudentDetailPanel } from "@/components/students/StudentDetailPanel";

export function StudentsView({ initialStudents }: { initialStudents: User[] }) {
  const [selectedStudent, setSelectedStudent] = useState<User | null>(null);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("All Statuses");
  const [sortBy, setSortBy] = useState("Name (A-Z)");

  const filteredAndSortedStudents = useMemo(() => {
    let result = [...initialStudents];

    // Filter by search
    if (searchQuery.trim()) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(lowerQuery) ||
          s.id.toLowerCase().includes(lowerQuery) ||
          (s.email && s.email.toLowerCase().includes(lowerQuery))
      );
    }

    // Filter by status
    if (filterStatus !== "All Statuses") {
      let mappedStatus = "";
      if (filterStatus === "Very Good") mappedStatus = "VERY_GOOD";
      else if (filterStatus === "Good") mappedStatus = "GOOD";
      else if (filterStatus === "Warning") mappedStatus = "WARNING";
      else if (filterStatus === "Bad") mappedStatus = "BAD";
      
      if (mappedStatus) {
        result = result.filter((s) => s.attendanceStatus === mappedStatus);
      }
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === "Name (A-Z)") {
        return a.name.localeCompare(b.name);
      } else if (sortBy === "Attendance (Low-High)") {
        return a.attendance - b.attendance;
      } else if (sortBy === "Recent Registration") {
        const dateA = a.registeredAt ? new Date(a.registeredAt).getTime() : 0;
        const dateB = b.registeredAt ? new Date(b.registeredAt).getTime() : 0;
        return dateB - dateA; // Descending
      }
      return 0;
    });

    return result;
  }, [initialStudents, searchQuery, filterStatus, sortBy]);

  return (
    <main className="flex-grow w-full max-w-[1440px] mx-auto px-5 md:px-16 py-[120px] flex flex-col lg:flex-row gap-6">
      {/* Left Area: Header + Controls + List */}
      <div className={`w-full flex flex-col gap-16 transition-all duration-300 ${selectedStudent ? "lg:w-8/12" : ""}`}>
        {/* Page Header */}
        <header className="flex flex-col gap-4">
          <h1 className="text-4xl md:text-[80px] leading-[1.1] md:leading-[1.0] font-extrabold tracking-[-0.03em] md:tracking-[-0.04em] text-[#000000]">
            Student Records
          </h1>
          <p className="text-[32px] font-serif italic text-[#605E58] leading-[1.2]">
            Manage semester registrations and attendance records
          </p>
        </header>

        {/* Top Controls */}
        <section className="flex flex-col sm:flex-row gap-6 items-end">
          <div className="flex-grow flex flex-col gap-2 w-full">
            <label className="text-[12px] font-semibold tracking-[0.1em] text-[#4C4546] uppercase">Search</label>
            <div className="relative flex items-center bg-[#FAF8F4] border border-[#D8D4CC] px-4 py-3">
              <span className="material-symbols-outlined text-[#605E58] mr-2" style={{ fontVariationSettings: "'FILL' 0" }}>search</span>
              <input 
                className="bg-transparent border-none p-0 focus:ring-0 text-[#1B1B1B] w-full placeholder-[#605E58] text-[14px]" 
                placeholder="Name, ID, or Email" 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex-shrink-0 flex gap-4 w-full sm:w-auto">
            <div className="flex flex-col gap-2 w-full sm:w-40">
              <label className="text-[12px] font-semibold tracking-[0.1em] text-[#4C4546] uppercase">Filter Status</label>
              <select 
                className="bg-[#FAF8F4] border border-[#D8D4CC] px-4 py-3 text-[#1B1B1B] text-[14px] w-full appearance-none focus:ring-0 focus:border-[#000000]"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option>All Statuses</option>
                <option>Very Good</option>
                <option>Good</option>
                <option>Warning</option>
                <option>Bad</option>
              </select>
            </div>
            <div className="flex flex-col gap-2 w-full sm:w-40">
              <label className="text-[12px] font-semibold tracking-[0.1em] text-[#4C4546] uppercase">Sort By</label>
              <select 
                className="bg-[#FAF8F4] border border-[#D8D4CC] px-4 py-3 text-[#1B1B1B] text-[14px] w-full appearance-none focus:ring-0 focus:border-[#000000]"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option>Name (A-Z)</option>
                <option>Attendance (Low-High)</option>
                <option>Recent Registration</option>
              </select>
            </div>
          </div>
        </section>

        {/* Student List */}
        <StudentList students={filteredAndSortedStudents} onSelect={setSelectedStudent} />
      </div>

      {/* Right Area: Side Detail Panel */}
      <StudentDetailPanel student={selectedStudent} onClose={() => setSelectedStudent(null)} />
    </main>
  );
}
