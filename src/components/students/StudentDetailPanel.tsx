"use client";

import React, { useState } from "react";
import { User } from "@/db/schema/users";
import { format } from "date-fns";
import { deleteStudent, updateStudent } from "@/app/actions/student";
import { useRouter } from "next/navigation";
import { jsPDF } from "jspdf";

interface StudentDetailPanelProps {
  student: User | null;
  onClose: () => void;
}

export function StudentDetailPanel({ student, onClose }: StudentDetailPanelProps) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    dob: "",
  });

  React.useEffect(() => {
    if (student) {
      setFormData({
        name: student.name,
        phone: student.phone || "",
        dob: student.dob || "",
      });
      setIsEditing(false);
    }
  }, [student]);

  if (!student) return null;

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setIsDeleting(true);
      await deleteStudent(student.id);
      setIsDeleting(false);
      onClose();
      router.refresh();
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    await updateStudent(student.id, formData);
    setIsSaving(false);
    setIsEditing(false);
    router.refresh();
  };

  const exportTranscript = () => {
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("Official Transcript", 20, 20);
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Student Name: ${student.name}`, 20, 40);
    doc.text(`Student ID: ${student.id}`, 20, 50);
    doc.text(`Email: ${student.email}`, 20, 60);
    doc.text(`DOB: ${student.dob || 'N/A'}`, 20, 70);
    
    doc.text(`Program: MFA Creative Writing`, 20, 90);
    doc.text(`Semester: ${student.semester || 'N/A'}`, 20, 100);
    doc.text(`Registration Date: ${student.registeredAt ? format(new Date(student.registeredAt), "MMM d, yyyy") : 'N/A'}`, 20, 110);
    doc.text(`Attendance Status: ${student.attendanceStatus} (${student.attendance}%)`, 20, 120);
    doc.text(`Credits: 12`, 20, 130);

    doc.save(`${student.name.replace(/\s+/g, '_')}_Transcript.pdf`);
  };

  return (
    <aside className="w-full lg:w-4/12">
      <div className="sticky top-32 flex flex-col border border-[#D8D4CC] bg-[#FAF8F4] p-8 gap-8">
        {/* Panel Header */}
        <div className="flex justify-between items-start border-b border-[#D8D4CC] pb-6">
          <div className="flex flex-col gap-1 w-full mr-4">
            {isEditing ? (
              <input
                className="w-full bg-white border border-[#D8D4CC] px-2 py-1 font-bold text-[24px] leading-[1.3] text-[#1B1B1B]"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            ) : (
              <h2 className="font-bold text-[24px] leading-[1.3] tracking-[0.05em] text-[#1B1B1B]">{student.name}</h2>
            )}
            <span className="text-[12px] font-semibold tracking-[0.1em] text-[#4C4546] uppercase mt-2">ID: {student.id}</span>
          </div>
          <button onClick={onClose} className="text-[#4C4546] hover:text-[#1B1B1B] transition-colors flex-shrink-0">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>close</span>
          </button>
        </div>
        
        {/* Personal Info */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[12px] font-semibold tracking-[0.1em] text-[#4C4546] uppercase">Personal Information</h3>
          <div className="flex flex-col gap-2 text-[#1B1B1B] text-[14px]">
            <div className="flex flex-col sm:flex-row sm:justify-between border-b border-[#D8D4CC] border-opacity-50 pb-2 gap-1 sm:gap-4">
              <span className="text-[#4C4546] w-24 flex-shrink-0">Email</span>
              <span className="break-all">{student.email}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between border-b border-[#D8D4CC] border-opacity-50 pb-2 gap-1 sm:gap-4">
              <span className="text-[#4C4546] w-24 flex-shrink-0">Phone</span>
              {isEditing ? (
                <input
                  className="bg-white border border-[#D8D4CC] px-2 py-0.5 w-full max-w-[200px] text-right"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              ) : (
                <span className="text-right">{student.phone || "N/A"}</span>
              )}
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between border-b border-[#D8D4CC] border-opacity-50 pb-2 gap-1 sm:gap-4">
              <span className="text-[#4C4546] w-24 flex-shrink-0">DOB</span>
              {isEditing ? (
                <input
                  type="date"
                  className="bg-white border border-[#D8D4CC] px-2 py-0.5 w-full max-w-[200px] text-right"
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                />
              ) : (
                <span className="text-right">{student.dob || "N/A"}</span>
              )}
            </div>
          </div>
        </div>

        {/* Registration Info */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[12px] font-semibold tracking-[0.1em] text-[#4C4546] uppercase">Registration Status</h3>
          <div className="flex flex-col gap-2 text-[#1B1B1B] text-[14px]">
            <div>
              <dt className="text-[12px] font-semibold tracking-[0.1em] text-[#4C4546] uppercase mb-1">Registration Date</dt>
              <dd className="text-[#1B1B1B] text-[15px]">{student.registeredAt ? format(new Date(student.registeredAt), "MMM d, yyyy") : "N/A"}</dd>
            </div>
            <div className="flex justify-between border-b border-[#D8D4CC] border-opacity-50 pb-2 mt-2">
              <span className="text-[#4C4546]">Program</span>
              <span className="text-right">MFA Creative Writing</span>
            </div>
            <div className="flex justify-between border-b border-[#D8D4CC] border-opacity-50 pb-2">
              <span className="text-[#4C4546]">Semester</span>
              <span>{student.semester || "N/A"}</span>
            </div>
            <div className="flex justify-between border-b border-[#D8D4CC] border-opacity-50 pb-2">
              <span className="text-[#4C4546]">Credits</span>
              <span>12</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#D8D4CC]">
          {isEditing ? (
            <div className="flex gap-2">
              <button onClick={() => setIsEditing(false)} className="w-1/2 border border-[#000000] text-[#000000] text-[14px] font-bold py-3 hover:bg-[#F3F0E9] transition-colors">
                Cancel
              </button>
              <button onClick={handleSave} disabled={isSaving} className="w-1/2 bg-[#000000] text-[#FFFFFF] text-[14px] font-bold py-3 hover:bg-opacity-90 transition-opacity">
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          ) : (
            <button onClick={() => setIsEditing(true)} className="w-full bg-[#000000] text-[#FFFFFF] text-[14px] font-bold py-3 hover:bg-opacity-90 transition-opacity">
              Edit Record
            </button>
          )}
          
          <button onClick={exportTranscript} className="w-full border border-[#000000] text-[#000000] text-[14px] font-bold py-3 hover:bg-[#000000] hover:text-[#FFFFFF] transition-colors">
            Export Transcript
          </button>
          <button onClick={handleDelete} disabled={isDeleting} className="w-full text-[#4C4546] hover:text-[#1B1B1B] text-[12px] font-semibold tracking-[0.1em] uppercase mt-4">
            {isDeleting ? "Deleting..." : "Delete Student"}
          </button>
        </div>
      </div>
    </aside>
  );
}
