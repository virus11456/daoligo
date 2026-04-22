"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const [daoName, setDaoName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      setError("請先閱讀並同意使用條款");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { dao_name: daoName } },
      });
      if (error) throw error;
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "註冊失敗");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center space-y-4">
        <div className="font-brush text-3xl text-gold-500">入門禮成</div>
        <p className="text-sm text-ink-400 leading-relaxed">
          已發送驗證信至 <span className="text-gold-500 font-medium">{email}</span>
          <br />請至信箱點擊連結完成入門儀式。
        </p>
        <Link
          href="/login"
          className="inline-block mt-4 text-gold-500 hover:underline font-medium"
        >
          前往登入 →
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold mb-1">入門弟子</h1>
      <p className="text-sm text-ink-400 mb-6">起一道號，始修行</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="daoName">道號</Label>
          <Input
            id="daoName"
            required
            value={daoName}
            onChange={(e) => setDaoName(e.target.value)}
            placeholder="清風散人"
            maxLength={20}
          />
          <p className="text-[10px] text-ink-400">可隨時修改，上限 20 字</p>
        </div>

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
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="至少 6 字元"
          />
        </div>

        <label className="flex items-start gap-2 text-xs text-ink-400 leading-relaxed">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5"
          />
          <span>
            我已閱讀並同意：本 App 僅為文化教育用途，不構成醫療、投資、人生決策建議。所有內容涉及傳統文化觀點，使用者應自行判斷。
          </span>
        </label>

        {error && (
          <div className="text-sm text-dansha-500 bg-dansha-500/10 rounded-md px-3 py-2">
            {error}
          </div>
        )}

        <Button type="submit" variant="gold" size="lg" className="w-full" disabled={loading}>
          {loading ? "入門中…" : "正式入門"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-400">
        已有道號？{" "}
        <Link href="/login" className="text-gold-500 hover:underline font-medium">
          登入道場
        </Link>
      </p>
    </div>
  );
}
