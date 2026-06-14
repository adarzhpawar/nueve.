import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getStudentByEmail } from "@/services/student.service";
import { Navbar } from "@/components/layout/Navbar";
import { InfoCard } from "@/components/ui/InfoCard";
import { AttendanceBadge } from "@/components/ui/AttendanceBadge";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function StudentDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/login");
  }

  const student = await getStudentByEmail(session.user.email);

  if (!student) {
    return (
      <div className="min-h-screen bg-[#F3F0E9] text-[#1B1B1B] flex items-center justify-center">
        Error loading student data.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text-primary pb-24">
      <Navbar />
      <main className="max-w-[1440px] mx-auto px-6 lg:px-16 pt-12 flex flex-col gap-12">
        <header>
          <h1 className="text-[48px] font-serif text-text-primary leading-tight">
            Student Dashboard
          </h1>
          <p className="text-text-secondary mt-2 text-[16px]">
            Welcome back, {student.name}.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <InfoCard title="Registration Status">
            <div className="flex items-center gap-3">
              <span className="text-[32px] font-bold text-success">Registered</span>
            </div>
            <p className="text-text-secondary">Semester: {student.semester}</p>
          </InfoCard>

          <InfoCard title="Attendance">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-4">
                <span className="text-[48px] font-bold leading-none">{student.attendance}%</span>
              </div>
              <div>
                <AttendanceBadge status={student.attendanceStatus} />
              </div>
            </div>
          </InfoCard>
        </div>
      </main>
    </div>
  );
}
