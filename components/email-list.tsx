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
      {emails.map((email) => (
        <button
          key={email.id}
          onClick={() => onSelect(email)}
          className={`text-left px-4 py-3.5 border-b border-border transition-colors ${
            selectedId === email.id
              ? "bg-blue-50 border-l-2 border-l-blue-500"
              : "hover:bg-gray-50 border-l-2 border-l-transparent"
          }`}
        >
          <div className="flex items-center gap-2 mb-1">
            {!email.read && (
              <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
            )}
            <span
              className={`text-sm truncate ${
                !email.read ? "font-semibold text-foreground" : "text-foreground"
              }`}
            >
              {email.from}
            </span>
            <span className="text-[11px] text-muted ml-auto shrink-0">
              {email.date.split(",")[0].replace("2026 ", "")}
            </span>
          </div>
          <p
            className={`text-[13px] truncate ${
              !email.read ? "font-medium text-foreground" : "text-foreground/80"
            }`}
          >
            {email.subject}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-xs text-muted truncate flex-1">
              {email.body.slice(0, 80)}...
            </p>
            {email.hasAttachment && (
              <Paperclip className="w-3 h-3 text-muted shrink-0" />
            )}
          </div>
        </button>
      ))}
    </div>
  );
}
