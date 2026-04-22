import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Link href="/" className="block text-center mb-8">
          <div className="font-serif text-3xl font-black">修真問道</div>
          <div className="text-xs tracking-[0.3em] text-gold-500 mt-1">
            XIUZHEN ACADEMY
          </div>
        </Link>
        <div className="paper-texture rounded-2xl border border-[var(--border)] shadow-xl p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
