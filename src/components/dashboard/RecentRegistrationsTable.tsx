import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

export type RegistrationData = {
  id: string;
  name: string;
  email: string | null;
  attendance: number;
  registeredAt: Date | null;
  attendanceStatus: string;
};

function getStatusStyles(status: string) {
  switch (status) {
    case "GOOD":
      return "border-[#7E7576] text-[#1B1B1B]";
    case "WARNING":
      return "border-[#7E7576] text-[#605E58]";
    case "LOW":
      return "border-[#BA1A1A] text-[#BA1A1A]";
    default:
      return "border-[#7E7576] text-[#1B1B1B]";
  }
}

function getAttendanceColor(status: string) {
  if (status === "LOW") return "text-[#BA1A1A]";
  return "text-[#1B1B1B]";
}

export function RecentRegistrationsTable({ registrations }: { registrations: RegistrationData[] }) {
  return (
    <div className="w-full">
      <div className="flex justify-between items-end border-b border-[#D8D4CC] pb-4 mb-6">
        <h2 className="font-bold text-[24px] leading-[1.3] tracking-[0.05em] text-[#1B1B1B]">Recent Registrations</h2>
        <Link 
          href="/teacher/students" 
          className="text-[12px] font-semibold tracking-[0.1em] text-[#4C4546] hover:text-[#1B1B1B] uppercase flex items-center gap-2 transition-colors"
        >
          View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#D8D4CC]">
              <th className="text-[12px] tracking-[0.1em] text-[#4C4546] font-normal py-6 px-6 uppercase">Name</th>
              <th className="text-[12px] tracking-[0.1em] text-[#4C4546] font-normal py-6 px-6 uppercase hidden sm:table-cell">Email</th>
              <th className="text-[12px] tracking-[0.1em] text-[#4C4546] font-normal py-6 px-6 uppercase text-right">Attendance</th>
              <th className="text-[12px] tracking-[0.1em] text-[#4C4546] font-normal py-6 px-6 uppercase hidden md:table-cell">Date</th>
              <th className="text-[12px] tracking-[0.1em] text-[#4C4546] font-normal py-6 px-6 uppercase text-right">Status</th>
            </tr>
          </thead>
          <tbody className="text-[14px]">
            {registrations.map((reg) => (
              <tr key={reg.id} className="border-b border-[#D8D4CC] hover:bg-white transition-colors group cursor-pointer">
                <td className="py-6 px-6 text-[#1B1B1B] font-medium">{reg.name}</td>
                <td className="py-6 px-6 text-[#4C4546] hidden sm:table-cell">{reg.email}</td>
                <td className={cn("py-6 px-6 text-right font-serif text-[18px]", getAttendanceColor(reg.attendanceStatus))}>
                  {reg.attendance}%
                </td>
                <td className="py-6 px-6 text-[#4C4546] hidden md:table-cell">
                  {reg.registeredAt ? format(reg.registeredAt, "MMM d, yyyy") : "N/A"}
                </td>
                <td className="py-6 px-6 text-right">
                  <span className={cn("inline-block border px-2 py-1 text-[12px] font-semibold tracking-[0.1em]", getStatusStyles(reg.attendanceStatus))}>
                    {reg.attendanceStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
