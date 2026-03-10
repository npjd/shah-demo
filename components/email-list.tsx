"use client";

import { Paperclip } from "lucide-react";
import type { Email } from "@/lib/types";

interface EmailListProps {
  emails: Email[];
  selectedId: string | null;
  onSelect: (email: Email) => void;
}

export default function EmailList({
  emails,
  selectedId,
  onSelect,
}: EmailListProps) {
  return (
    <div className="flex flex-col">
      {emails.map((email) => {
        const isSelected = selectedId === email.id;
        return (
          <button
            key={email.id}
            onClick={() => onSelect(email)}
            className={`text-left px-4 py-3 border-b border-border transition-colors ${
              isSelected
                ? "bg-accent-light/60 border-l-[3px] border-l-accent"
                : "hover:bg-surface/60 border-l-[3px] border-l-transparent"
            }`}
          >
            <div className="flex items-center gap-2 mb-0.5">
              {!email.read && (
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              )}
              <span
                className={`text-[13px] truncate ${
                  !email.read ? "font-semibold text-foreground" : "text-foreground/80"
                }`}
              >
                {email.from}
              </span>
              <span className="text-[10px] text-muted ml-auto shrink-0 tabular-nums">
                {email.date.split(",")[0].replace("2026 ", "")}
              </span>
            </div>
            <p
              className={`text-[12px] truncate ${
                !email.read ? "font-medium text-foreground" : "text-foreground/70"
              }`}
            >
              {email.subject}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-[11px] text-muted truncate flex-1">
                {email.body.slice(0, 70)}...
              </p>
              {email.hasAttachment && (
                <Paperclip className="w-3 h-3 text-muted/50 shrink-0" />
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
