"use client";

import { useState } from "react";
import { Inbox, Search } from "lucide-react";
import { emails } from "@/lib/mock-data";
import type { Email } from "@/lib/types";
import EmailList from "@/components/email-list";
import EmailViewer from "@/components/email-viewer";

export default function InboxPage() {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = emails.filter(
    (e) =>
      e.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.from.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border bg-card-bg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted mb-0.5">
              Inbound
            </p>
            <h1 className="text-xl font-bold text-foreground">Inbox</h1>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-background rounded border border-border w-60 focus-within:border-accent/40 transition-colors">
            <Search className="w-3.5 h-3.5 text-muted" />
            <input
              type="text"
              placeholder="Search emails..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-[13px] outline-none flex-1 text-foreground placeholder:text-muted/60"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 overflow-hidden">
        <div className="w-[360px] border-r border-border overflow-y-auto bg-card-bg shrink-0">
          <EmailList
            emails={filtered}
            selectedId={selectedEmail?.id ?? null}
            onSelect={setSelectedEmail}
          />
        </div>

        <div className="flex-1 overflow-y-auto bg-background">
          {selectedEmail ? (
            <EmailViewer key={selectedEmail.id} email={selectedEmail} />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-muted">
              <Inbox className="w-10 h-10 mb-2 opacity-20" />
              <p className="text-[13px]">Select an email to view</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
