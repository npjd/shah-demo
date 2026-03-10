"use client";

import { useState } from "react";
import { Sparkles, Loader2, Paperclip, Clock } from "lucide-react";
import type { Email, ParsedOrder } from "@/lib/types";
import ParsedOrderForm from "./parsed-order-form";

interface EmailViewerProps {
  email: Email;
}

export default function EmailViewer({ email }: EmailViewerProps) {
  const [parsing, setParsing] = useState(false);
  const [parsedOrder, setParsedOrder] = useState<ParsedOrder | null>(null);
  const [rawStream, setRawStream] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleParse = async () => {
    setParsing(true);
    setParsedOrder(null);
    setRawStream("");
    setError(null);

    try {
      const res = await fetch("/api/parse-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailBody: email.body }),
      });

      if (!res.ok) throw new Error("API request failed");

      const reader = res.body?.getReader();
      if (!reader) throw new Error("No response stream");

      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") break;

            try {
              const parsed = JSON.parse(data);
              if (parsed.text) {
                accumulated += parsed.text;
                setRawStream(accumulated);
              }
            } catch {
              // skip malformed chunks
            }
          }
        }
      }

      const jsonMatch = accumulated.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const order: ParsedOrder = JSON.parse(jsonMatch[0]);
        setParsedOrder(order);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to parse order");
    } finally {
      setParsing(false);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Email Header */}
      <div className="border-b border-border px-6 py-4">
        <h2 className="text-base font-bold text-foreground">{email.subject}</h2>
        <div className="flex items-center gap-3 mt-2.5">
          <div className="w-7 h-7 rounded bg-accent/10 flex items-center justify-center text-accent text-[10px] font-bold">
            {email.from
              .split(" ")
              .map((w) => w[0])
              .join("")}
          </div>
          <div>
            <p className="text-[13px] font-medium text-foreground">{email.from}</p>
            <p className="text-[11px] text-muted">{email.fromEmail}</p>
          </div>
          <div className="ml-auto flex items-center gap-1 text-[11px] text-muted tabular-nums">
            <Clock className="w-3 h-3" />
            {email.date}
          </div>
        </div>
        {email.hasAttachment && (
          <div className="mt-2.5 flex items-center gap-2 px-2.5 py-1.5 bg-surface rounded border border-border w-fit">
            <Paperclip className="w-3 h-3 text-muted" />
            <span className="text-[11px] text-foreground font-medium">
              {email.attachmentName}
            </span>
          </div>
        )}
      </div>

      {/* Email Body */}
      <div className="px-6 py-4">
        <pre className="whitespace-pre-wrap text-[13px] text-foreground/80 font-sans leading-relaxed">
          {email.body}
        </pre>
      </div>

      {/* AI Parse Section */}
      <div className="px-6 py-4 border-t border-border">
        {!parsedOrder && !parsing && (
          <button
            onClick={handleParse}
            className="px-4 py-2 rounded bg-accent hover:bg-accent-hover text-white font-semibold text-[13px] transition-colors flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Parse with AI
          </button>
        )}

        {parsing && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-accent">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-[13px] font-semibold">
                Extracting order data...
              </span>
            </div>
            {rawStream && (
              <pre className="text-[11px] font-mono text-muted bg-surface rounded-lg p-4 max-h-48 overflow-auto border border-border">
                {rawStream}
              </pre>
            )}
          </div>
        )}

        {error && (
          <div className="p-3 bg-danger-light border border-red-200 rounded-lg">
            <p className="text-[13px] text-danger">{error}</p>
            <button
              onClick={handleParse}
              className="mt-1.5 text-[11px] text-danger underline font-medium"
            >
              Try again
            </button>
          </div>
        )}

        {parsedOrder && <ParsedOrderForm order={parsedOrder} />}
      </div>
    </div>
  );
}
