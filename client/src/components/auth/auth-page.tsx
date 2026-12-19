import { Store } from "lucide-react";
import { Merriweather } from "next/font/google";

import { cn } from "@/lib/utils";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
});

type AuthPageProps = {
  subtitle: string;
  children: React.ReactNode;
};

// shared layout for business login + signup... icon, logo, name, subtitle, then the form
export default function AuthPage({ subtitle, children }: AuthPageProps) {
  return (
    <div
      className={cn(
        "flex min-h-dvh flex-col items-center justify-center gap-10 bg-white px-6 py-10 text-black",
        merriweather.className,
      )}
    >
      <div className="flex flex-col items-center gap-4">
        <Store className="h-12 w-12" strokeWidth={1.5} />
        <div className="flex items-center gap-5">
          {/* placeholder until we have a logo */}
          <div className="h-[72px] w-[72px] rounded-lg bg-neutral-300" />
          <h1 className="text-[60px] font-bold leading-[76px]">Shelf Life</h1>
        </div>
        <h2 className="text-[22px] font-bold leading-[22px]">{subtitle}</h2>
      </div>
      {children}
    </div>
  );
}
