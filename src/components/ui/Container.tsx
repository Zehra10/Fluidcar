import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const Container = ({ className, ...props }: ComponentProps<"div">) => (
  <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12", className)} {...props} />
);
