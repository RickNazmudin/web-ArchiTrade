import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#09090b] text-white selection:bg-appPrimary/30 selection:text-white">
      {children}
    </div>
  );
}
