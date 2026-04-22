"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "登入失敗");
    } finally {
      setLoading(false);
    }
  };

  const enterAsGuest = () => {
    router.push("/dashboard");
  };

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold mb-1">重返道場</h1>
      <p className="text-sm text-ink-400 mb-6">繼續你的修行之路</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="dao@xiuzhen.com"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">密碼</Label>
          <Input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>

        {error && (
          <div className="text-sm text-dansha-500 bg-dansha-500/10 rounded-md px-3 py-2">
            {error}
          </div>
        )}

        <Button type="submit" variant="gold" size="lg" className="w-full" disabled={loading}>
          {loading ? "登入中…" : "登入"}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-ink-400">
        <div className="flex-1 h-px bg-[var(--border)]" />
        <span>或</span>
        <div className="flex-1 h-px bg-[var(--border)]" />
      </div>

      <Button
        onClick={enterAsGuest}
        variant="secondary"
        size="lg"
        className="w-full"
      >
        訪客模式試玩（前 3 關）
      </Button>

      <p className="mt-6 text-center text-sm text-ink-400">
        尚未入門？{" "}
        <Link href="/signup" className="text-gold-500 hover:underline font-medium">
          申請入門弟子
        </Link>
      </p>
    </div>
  );
}
