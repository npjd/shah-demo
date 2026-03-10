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
      <div className="border-b border-border px-6 py-4">
        <h2 className="text-lg font-semibold text-foreground">{email.subject}</h2>
        <div className="flex items-center gap-3 mt-2">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold">
            {email.from
              .split(" ")
              .map((w) => w[0])
              .join("")}
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">{email.from}</p>
            <p className="text-xs text-muted">{email.fromEmail}</p>
          </div>
          <div className="ml-auto flex items-center gap-1 text-xs text-muted">
            <Clock className="w-3 h-3" />
            {email.date}
          </div>
        </div>
        {email.hasAttachment && (
          <div className="mt-3 flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-md border border-border w-fit">
            <Paperclip className="w-3.5 h-3.5 text-muted" />
            <span className="text-xs text-foreground font-medium">
              {email.attachmentName}
            </span>
          </div>
        )}
      </div>

      <div className="px-6 py-4">
        <pre className="whitespace-pre-wrap text-sm text-foreground/80 font-sans leading-relaxed">
          {email.body}
        </pre>
      </div>

      <div className="px-6 py-4 border-t border-border">
        {!parsedOrder && !parsing && (
          <button
            onClick={handleParse}
            className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Parse with AI
          </button>
        )}

        {parsing && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-blue-600">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm font-medium">
                AI is extracting order data...
              </span>
            </div>
            {rawStream && (
              <pre className="text-xs font-mono text-muted bg-gray-50 rounded-lg p-4 max-h-48 overflow-auto border border-border">
                {rawStream}
              </pre>
            )}
          </div>
        )}

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700">{error}</p>
            <button
              onClick={handleParse}
              className="mt-2 text-xs text-red-600 underline"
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
