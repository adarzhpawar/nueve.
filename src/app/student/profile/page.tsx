import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getStudentByEmail } from "@/services/student.service";
import { Navbar } from "@/components/layout/Navbar";
import { StudentProfileForm } from "@/components/forms/StudentProfileForm";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function StudentProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/login");
  }

  const student = await getStudentByEmail(session.user.email);

  if (!student) {
    return (
      <div className="min-h-screen bg-background text-text-primary flex items-center justify-center">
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
            Student Profile
          </h1>
          <p className="text-text-secondary mt-2 text-[16px]">
            View your personal and academic information.
          </p>
        </header>

        <section>
          <StudentProfileForm student={{
            name: student.name,
            email: student.email,
            dob: student.dob,
            phone: student.phone,
          }} />
        </section>
      </main>
    </div>
  );
}
