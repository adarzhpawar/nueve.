import React from "react";
import { cn } from "@/lib/utils";

type TeacherStatCardProps = {
  title: string;
  value: string | number;
  iconName: string;
  index: string;
  isError?: boolean;
};

export function TeacherStatCard({ title, value, iconName, index, isError = false }: TeacherStatCardProps) {
  const textColorClass = isError ? "text-[#BA1A1A]" : "text-[#4C4546]";
  const iconColorClass = isError ? "text-[#BA1A1A]" : "text-[#7E7576]";

  return (
    <div className="bg-[#FAF8F4] border border-[#D8D4CC] p-6 flex flex-col justify-between aspect-square md:aspect-auto md:h-48 group hover:bg-white transition-colors duration-300">
      <div className="flex justify-between items-start">
        <span className={cn("text-[12px] leading-none tracking-[0.1em] font-semibold uppercase", textColorClass)}>
          {title}
        </span>
        <span className={cn("material-symbols-outlined", iconColorClass)}>
          {iconName}
        </span>
      </div>
      <div>
        <span className="text-[48px] leading-[1.1] tracking-[-0.03em] font-extrabold text-[#1B1B1B]">
          {value}
        </span>
      </div>
    </div>
  );
}
