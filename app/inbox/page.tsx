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
      <div className="px-8 py-5 border-b border-border bg-card-bg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Inbox</h1>
            <p className="text-muted text-sm mt-1">
              Inbound purchase orders and quote requests
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-background rounded-lg border border-border w-64">
            <Search className="w-4 h-4 text-muted" />
            <input
              type="text"
              placeholder="Search emails..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm outline-none flex-1 text-foreground placeholder:text-muted"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-[380px] border-r border-border overflow-y-auto bg-card-bg shrink-0">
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
              <Inbox className="w-12 h-12 mb-3 opacity-30" />
              <p className="text-sm">Select an email to view</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
