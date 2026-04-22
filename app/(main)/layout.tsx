import { MainNav } from "@/components/layout/MainNav";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen pb-24 md:pb-0 md:pl-64">
      <MainNav />
      <div className="max-w-5xl mx-auto">{children}</div>
    </div>
  );
}
