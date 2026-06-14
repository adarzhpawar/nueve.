"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { LoginSchema, LoginInput } from "@/lib/validators";
import { TextInput } from "@/components/ui/TextInput";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SecondaryButton } from "@/components/ui/SecondaryButton";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/student/dashboard";
  const [error, setError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginInput) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email: data.email,
        password: data.password,
      });

      if (result?.error) {
        setError("Invalid email or password");
      } else {
        // Fetch session to determine role-based redirect
        const sessionRes = await fetch("/api/auth/session");
        const session = await sessionRes.json();
        
        if (session?.user?.role === "ADMIN") {
          router.push("/teacher/dashboard");
        } else {
          router.push(callbackUrl);
        }
        router.refresh();
      }
    } catch (err) {
      setError("An unexpected error occurred");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white border border-border rounded-xl p-8 md:p-10 shadow-sm transition-all duration-500 hover:shadow-md">
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-error text-error text-sm rounded-md">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-8">
        <TextInput
          label="Email"
          type="email"
          required
          {...register("email")}
          error={errors.email?.message}
          disabled={isLoading}
        />

        <TextInput
          label="Password"
          type="password"
          required
          {...register("password")}
          error={errors.password?.message}
          disabled={isLoading}
        />

        <div className="flex flex-col gap-4 mt-6">
          <PrimaryButton type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Login"}
          </PrimaryButton>
          <SecondaryButton type="button" className="w-full" onClick={() => router.push('/student/registration')} disabled={isLoading}>
            Register
          </SecondaryButton>
        </div>
      </form>
    </div>
  );
}
