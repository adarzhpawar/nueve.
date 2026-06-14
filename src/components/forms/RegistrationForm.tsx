"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegistrationSchema, RegistrationInput } from "@/lib/validators";
import { TextInput } from "@/components/ui/TextInput";
import { DateInput } from "@/components/ui/DateInput";
import { NumberInput } from "@/components/ui/NumberInput";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useRouter } from "next/navigation";

import { submitRegistration } from "@/app/actions/registration";

export function RegistrationForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegistrationInput>({
    resolver: zodResolver(RegistrationSchema),
  });

  const onSubmit = async (data: RegistrationInput) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await submitRegistration(data);
      if (result.success) {
        router.push(`/student/registration/success?name=${encodeURIComponent(result.name!)}&email=${encodeURIComponent(data.email)}&semester=${encodeURIComponent(result.semester!)}`);
      } else {
        setError(result.error || "An error occurred");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-[720px] flex flex-col gap-12 bg-surface border border-border p-8 md:p-12 mt-12 rounded-sm shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
        <TextInput
          label="Full Name"
          {...register("name")}
          error={errors.name?.message}
        />
        <TextInput
          label="Email Address"
          type="email"
          {...register("email")}
          error={errors.email?.message}
        />
        <DateInput
          label="Date of Birth"
          {...register("dob")}
          error={errors.dob?.message}
        />
        <TextInput
          label="Phone Number"
          type="tel"
          {...register("phone")}
          error={errors.phone?.message}
        />
      </div>

      <div className="h-px w-full bg-border" />

      <div className="w-full md:w-1/2 md:pr-6">
        <NumberInput
          label="Previous Semester Attendance (%)"
          {...register("attendance", { valueAsNumber: true })}
          error={errors.attendance?.message}
        />
      </div>

      {error && <p className="text-error text-sm">{error}</p>}

      <PrimaryButton type="submit" disabled={isLoading} className="mt-4 w-fit px-12 py-6 text-sm tracking-[0.1em]">
        {isLoading ? "PROCESSING..." : "SUBMIT REGISTRATION \u2192"}
      </PrimaryButton>
    </form>
  );
}
