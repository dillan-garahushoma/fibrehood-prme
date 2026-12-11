import { processLead } from "../../src/lib/leadValidation.js";

const SALES_EMAIL = "sales@fibrehood.co.zw";
const MAX_BODY_BYTES = 32_000;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

export async function onRequestPost({ request, env }) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) return json({ error: "This enquiry is too large. Please shorten the message and try again." }, 413);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "We couldn’t read the enquiry. Please check the form and try again." }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "Please submit a valid enquiry." }, 400);
  }

  const result = processLead(body);
  if (!result.ok) return json({ error: result.error }, result.status);
  if (!env.RESEND_API_KEY || !env.FIBREHOOD_FROM_EMAIL) {
    return json({ error: "Online enquiries are temporarily unavailable. Please email sales@fibrehood.co.zw." }, 503);
  }

  const { record, reference } = result;
  const isPartner = record.message?.startsWith("Partnership enquiry");
  const recipient = isPartner ? SALES_EMAIL : (env.FIBREHOOD_LEADS_EMAIL || SALES_EMAIL);
  const subject = `${isPartner ? "Partnership enquiry" : "Website enquiry"} · ${record.name} · ${reference}`;
  const rows = Object.entries({
    Name: record.name,
    Email: record.email,
    Phone: record.phone,
    Address: record.address,
    Organisation: record.organisation,
    "Partner type": record.partner_type,
    "Homes or units": record.homes_units,
    "Selected plan": record.selected_plan,
    Source: record.source,
    Message: record.message,
    Reference: reference,
    "Submitted at": result.submittedAt,
  }).filter(([, value]) => value);
  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n\n");
  const html = `<div>${rows.map(([label, value]) => `<p><strong>${escapeHtml(label)}:</strong><br>${escapeHtml(value).replace(/\n/g, "<br>")}</p>`).join("")}</div>`;

  let mailResponse;
  try {
    mailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.FIBREHOOD_FROM_EMAIL,
        to: [recipient],
        ...(record.email ? { reply_to: record.email } : {}),
        subject,
        text,
        html,
      }),
    });
  } catch {
    return json({ error: "We couldn’t send your enquiry just now. Please try again or email sales@fibrehood.co.zw." }, 502);
  }

  if (!mailResponse.ok) {
    return json({ error: "We couldn’t send your enquiry just now. Please try again or email sales@fibrehood.co.zw." }, 502);
  }

  return json({ ok: true, reference, submittedAt: result.submittedAt });
}
