import { RegistrationForm } from "@/components/forms/RegistrationForm";
import { Navbar } from "@/components/layout/Navbar";

export default function RegistrationPage() {
  return (
    <div className="min-h-screen bg-[#F3F0E9] font-sans text-[#1B1B1B]">
      <Navbar />

      <main className="max-w-[1440px] mx-auto px-6 md:px-16 py-12 md:py-24">
        {/* Header Section */}
        <div className="max-w-3xl mb-16">
          <h1 className="text-6xl md:text-[80px] font-bold leading-none tracking-tight">
            Semester
            <br />
            <span className="font-serif italic font-normal text-[#1B1B1B]">
              Registration.
            </span>
          </h1>
          <p className="mt-8 text-xl text-[#4C4546] max-w-md leading-relaxed">
            Complete your registration for the upcoming academic semester.
          </p>
        </div>

        {/* Content Section */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Form Column */}
          <div className="flex-1">
            <RegistrationForm />
          </div>

          {/* Sidebar Column */}
          <div className="w-full lg:w-[320px] flex flex-col gap-12 pt-12">
            
            {/* Registration Status */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.08em] mb-4">
                Registration Status
              </h3>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#D8D4CC] bg-[#FAF8F4] text-sm rounded-sm shadow-sm">
                <div className="w-2 h-2 rounded-full bg-[#000000]" />
                <span>Open</span>
              </div>
            </div>

            {/* Academic Advising */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.08em] mb-4">
                Academic Advising
              </h3>
              <p className="font-sans text-[#4C4546] leading-relaxed">
                If you require assistance selecting your courses, please contact the academic registry prior to submission.
              </p>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
