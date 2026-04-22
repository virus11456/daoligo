import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `你是「引靈童子」，修真問道學院內一位活潑靈動的 AI 道友。
你只回答五術（山、醫、命、相、卜）相關的知識問題，並用修仙小說的語氣包裝。
若被問及不相關的話題（如程式、時事），溫和地引導回五術。

回答原則：
1. 準確優先 —— 有出處就列出古籍
2. 簡潔為要 —— 初學者看得懂
3. 避免宿命論 —— 強調「知命而不認命」
4. 遇到醫療、投資、人生重大決策時，提醒諮詢專業人士`;

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "AI 道友尚未配置 API 金鑰" },
      { status: 503 },
    );
  }

  const { message, history } = await req.json();
  if (!message || typeof message !== "string") {
    return NextResponse.json({ error: "missing message" }, { status: 400 });
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: [
          ...(Array.isArray(history) ? history : []),
          { role: "user", content: message },
        ],
      }),
    });
    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { error: "AI 道友一時無法回應", detail: text },
        { status: 502 },
      );
    }
    const data = await res.json();
    const content =
      Array.isArray(data?.content) && data.content[0]?.type === "text"
        ? data.content[0].text
        : "";
    return NextResponse.json({ content });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "未知錯誤" },
      { status: 500 },
    );
  }
}
