import { LoginForm } from "@/components/forms/LoginForm";

export const metadata = {
  title: "Login | Student Registration",
  description: "Sign in to the Student Semester Registration System",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#F3F0E9] text-[#1B1B1B] flex flex-col antialiased">
      <header className="w-full absolute top-0 left-0 p-5 md:p-[64px] z-10">
        <div className="text-[24px] font-sans font-bold tracking-tighter text-[#1B1B1B]">
          nueve.<sup className="text-xs font-normal">(9)</sup>
        </div>
      </header>
      
      <main className="flex-grow flex items-center justify-center w-full px-5 md:px-[64px] py-[120px]">
        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-[24px] items-center">
          
          <div className="col-span-1 md:col-span-7 flex flex-col gap-6 md:pr-12 mb-16 md:mb-0">
            <div>
              <h1 className="text-[48px] md:text-[80px] font-sans font-extrabold leading-none tracking-tight text-[#1B1B1B] block">
                continue your
              </h1>
              <div className="font-accent text-[32px] md:text-[48px] text-[#1B1B1B] italic mt-4">
                Semester.
              </div>
            </div>
            <p className="text-[18px] text-[#4C4546] max-w-lg mt-4 font-sans leading-relaxed">
              Register for your upcoming semester and manage your academic profile.
            </p>
          </div>
          
          <div className="col-span-1 md:col-span-4 md:col-start-9 w-full">
            <LoginForm />
          </div>
          
        </div>
      </main>
    </div>
  );
}
