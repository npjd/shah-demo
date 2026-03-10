import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are an AI order processing assistant for an industrial distributor. You receive raw email text containing purchase orders or quote requests and extract structured data.

Always respond with valid JSON in this exact format:
{
  "customer": "Company Name",
  "poNumber": "PO-XXXX",
  "date": "Mar 10, 2026",
  "shipTo": "Full shipping address",
  "lineItems": [
    {
      "sku": "abbreviated-sku",
      "description": "Full item description",
      "qty": 10,
      "unitPrice": 12.50,
      "total": 125.00
    }
  ],
  "subtotal": 125.00,
  "notes": "Any special notes like rush delivery, payment terms, etc."
}

Rules:
- Generate reasonable SKU abbreviations from the product names (e.g., "SV-CNMG120408" for Sandvik Coromant CNMG 120408)
- Calculate totals accurately (qty * unitPrice)
- Extract payment terms, delivery notes, and account numbers into the notes field
- If a unit price is not specified, use 0.00 and note it needs pricing in the notes
- Always return valid JSON, nothing else`;

export async function POST(request: NextRequest) {
  const { emailBody } = await request.json();

  const stream = await client.messages.stream({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2000,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `Parse the following email into a structured order:\n\n${emailBody}`,
      },
    ],
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const event of stream) {
        if (
          event.type === "content_block_delta" &&
          event.delta.type === "text_delta"
        ) {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`)
          );
        }
      }
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
