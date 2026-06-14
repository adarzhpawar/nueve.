import React from "react";

type StudentData = {
  name: string;
  email: string;
  dob: string;
  phone: string;
};

export function StudentProfileForm({ student }: { student: StudentData }) {
  return (
    <div className="flex flex-col gap-6 max-w-[720px]">
      <div>
        <label className="block text-sm font-semibold text-text-secondary mb-2 uppercase tracking-wider">Full Name</label>
        <div className="w-full h-12 px-4 border border-border bg-surface-secondary rounded-lg flex items-center text-text-primary">
          {student.name}
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-text-secondary mb-2 uppercase tracking-wider">Email Address</label>
        <div className="w-full h-12 px-4 border border-border bg-surface-secondary rounded-lg flex items-center text-text-primary">
          {student.email}
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-text-secondary mb-2 uppercase tracking-wider">Date of Birth</label>
        <div className="w-full h-12 px-4 border border-border bg-surface-secondary rounded-lg flex items-center text-text-primary">
          {student.dob}
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-text-secondary mb-2 uppercase tracking-wider">Phone Number</label>
        <div className="w-full h-12 px-4 border border-border bg-surface-secondary rounded-lg flex items-center text-text-primary">
          {student.phone}
        </div>
      </div>
    </div>
  );
}
