import React from "react";
import { cn } from "@/lib/utils";

type AttendanceBadgeProps = {
  status: "VERY_GOOD" | "GOOD" | "WARNING" | "BAD" | string;
};

export function AttendanceBadge({ status }: AttendanceBadgeProps) {
  const getStyles = () => {
    switch (status) {
      case "VERY_GOOD":
        return "border-[#2E7D32] text-[#2E7D32] bg-[#2E7D32]/10";
      case "GOOD":
        return "border-[#2E7D32] text-[#2E7D32] bg-[#2E7D32]/10";
      case "WARNING":
        return "border-[#F9A825] text-[#F9A825] bg-[#F9A825]/10";
      case "BAD":
        return "border-[#BA1A1A] text-[#BA1A1A] bg-[#BA1A1A]/10";
      default:
        return "border-[#7E7576] text-[#7E7576] bg-[#7E7576]/10";
    }
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border uppercase tracking-wider",
        getStyles()
      )}
    >
      {status.replace("_", " ")}
    </span>
  );
}
