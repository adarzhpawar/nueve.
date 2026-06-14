import React from "react";
import { cn } from "@/lib/utils";
import { User } from "@/db/schema/users";

function getStatusStyle(status: string) {
  if (status === "BAD" || status === "WARNING") return "text-[#BA1A1A] border-[#D8D4CC]"; 
  return "text-[#1B1B1B] border-[#D8D4CC]";
}

function getAttendanceColor(status: string) {
  if (status === "BAD" || status === "WARNING") return "text-[#BA1A1A]";
  return "text-[#1B1B1B]";
}

interface StudentListProps {
  students: User[];
  onSelect?: (student: User) => void;
}

export function StudentList({ students, onSelect }: StudentListProps) {
  return (
    <section className="flex flex-col border-t border-[#D8D4CC]">
      {/* Table Header (Hidden on small mobile) */}
      <div className="hidden sm:grid grid-cols-12 gap-4 py-6 px-6 border-b border-[#D8D4CC] text-[12px] font-semibold tracking-[0.1em] text-[#4C4546] uppercase">
        <div className="col-span-4">Student</div>
        <div className="col-span-3">Contact</div>
        <div className="col-span-2 text-right">Attendance</div>
        <div className="col-span-2">Status</div>
        <div className="col-span-1 text-right">Action</div>
      </div>
      
      {/* Row Items */}
      {students.map((student) => (
        <div key={student.id} onClick={() => onSelect?.(student)} className="grid grid-cols-1 sm:grid-cols-12 gap-4 py-6 px-6 border-b border-[#D8D4CC] items-center bg-[#FAF8F4] transition-colors hover:bg-[#FFFFFF] cursor-pointer group">
          <div className="col-span-1 sm:col-span-4 flex flex-col gap-1">
            <span className="font-bold text-[18px] leading-[1.3] text-[#1B1B1B]">{student.name}</span>
            <span className="text-[#4C4546] text-[10px] font-semibold tracking-[0.1em] uppercase">ID: {student.id.split('-')[0]}</span>
          </div>
          <div className="col-span-1 sm:col-span-3 flex flex-col gap-1">
            <span className="text-[#1B1B1B] truncate text-[14px]">{student.email}</span>
            <span className="text-[#4C4546] text-[12px]">{student.phone}</span>
          </div>
          <div className="col-span-1 sm:col-span-2 sm:text-right">
            <span className={cn("font-serif italic text-[24px]", getAttendanceColor(student.attendanceStatus))}>{student.attendance}%</span>
          </div>
          <div className="col-span-1 sm:col-span-2">
            <span className={cn("inline-block px-2 py-1 border text-[10px] font-semibold uppercase tracking-[0.1em]", getStatusStyle(student.attendanceStatus))}>
              {student.attendanceStatus.replace("_", " ")}
            </span>
          </div>
          <div className="col-span-1 sm:col-span-1 sm:text-right">
            <button className="text-[#4C4546] hover:text-[#1B1B1B] transition-colors">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>more_horiz</span>
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
