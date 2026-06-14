import { getDashboardMetrics, getRecentRegistrations } from "@/services/analytics.service";
import { TeacherNavbar } from "@/components/layout/TeacherNavbar";
import { TeacherStatCard } from "@/components/dashboard/TeacherStatCard";
import { RecentRegistrationsTable } from "@/components/dashboard/RecentRegistrationsTable";
import { ExportReportButton } from "@/components/dashboard/ExportReportButton";

export const dynamic = "force-dynamic";

export default async function TeacherDashboardPage() {
  const metrics = await getDashboardMetrics();
  const recentRegistrations = await getRecentRegistrations(5);

  return (
    <div className="min-h-screen bg-[#F3F0E9] text-[#1B1B1B] pb-24 flex flex-col font-sans">
      <TeacherNavbar />
      
      <main className="flex-grow w-full max-w-[1440px] mx-auto px-5 md:px-16 py-[120px] flex flex-col gap-[120px]">
        {/* Header Section */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-8">
            <span className="text-[32px] font-serif text-[#605E58] italic mb-4 block leading-[1.2]">
              Fall Semester 2026
            </span>
            <h1 className="text-4xl md:text-[80px] leading-[1.1] md:leading-[1.0] font-extrabold tracking-[-0.03em] md:tracking-[-0.04em] text-[#000000] uppercase">
              Academic Overview
            </h1>
          </div>
          <div className="md:col-span-4 flex md:justify-end mt-8 md:mt-0">
            <ExportReportButton metrics={metrics} recentRegistrations={recentRegistrations} />
          </div>
        </section>

        {/* Statistics Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <TeacherStatCard 
            title="Registered Today" 
            value={metrics.registrationsToday} 
            iconName="person_add" 
            index="01" 
          />
          <TeacherStatCard 
            title="Total Students" 
            value={metrics.totalStudents} 
            iconName="groups" 
            index="02" 
          />
          <TeacherStatCard 
            title="Low Attendance" 
            value={metrics.lowAttendanceStudents} 
            iconName="warning" 
            index="03" 
            isError={true}
          />
          <TeacherStatCard 
            title="Avg Attendance" 
            value={`${metrics.averageAttendance}%`} 
            iconName="trending_up" 
            index="04" 
          />
        </section>

        {/* Activity Layout */}
        <section className="w-full">
          <RecentRegistrationsTable registrations={recentRegistrations} />
        </section>
      </main>

    </div>
  );
}
