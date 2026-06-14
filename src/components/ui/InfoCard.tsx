import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

type InfoCardProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export function InfoCard({ title, children, className }: InfoCardProps) {
  return (
    <div className={cn("p-6 border border-border bg-surface shadow-sm rounded-lg flex flex-col gap-4", className)}>
      <h3 className="text-[14px] font-semibold text-text-muted tracking-wider uppercase">
        {title}
      </h3>
      <div className="flex flex-col gap-3">
        {children}
      </div>
    </div>
  );
}
