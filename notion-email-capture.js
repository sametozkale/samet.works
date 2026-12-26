/**
 * Append a captured email to the samet.works Notion database.
 * Env: NOTION_API_KEY, NOTION_EMAIL_DATABASE_ID (optional NOTION_API_VERSION).
 */

const NOTION_EMAIL_SOURCES = {
  designEngineeringDownload: "Design engineering download",
  newsletter: "Newsletter",
  general: "General signup",
};

function notionConfigured() {
  return Boolean(
    process.env.NOTION_API_KEY && process.env.NOTION_EMAIL_DATABASE_ID
  );
}

function normalizeDatabaseId(raw) {
  const id = String(raw || "").trim();
  if (!id) return "";
  if (id.includes("-")) return id;
  if (id.length !== 32) return id;
  return (
    id.slice(0, 8) +
    "-" +
    id.slice(8, 12) +
    "-" +
    id.slice(12, 16) +
    "-" +
    id.slice(16, 20) +
    "-" +
    id.slice(20)
  );
}

async function saveEmailToNotion(email, sourceName) {
  if (!notionConfigured()) {
    return { ok: false, skipped: true, reason: "not_configured" };
  }

  const databaseId = normalizeDatabaseId(process.env.NOTION_EMAIL_DATABASE_ID);
  const notionVersion =
    process.env.NOTION_API_VERSION || "2022-06-28";
  const body = {
    parent: { database_id: databaseId },
    properties: {
      Email: {
        title: [{ text: { content: String(email).slice(0, 2000) } }],
      },
      Source: {
        select: { name: sourceName },
      },
    },
  };

  const response = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + process.env.NOTION_API_KEY,
      "Notion-Version": notionVersion,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(
      "Notion API " + response.status + ": " + text.slice(0, 500)
    );
  }

  return { ok: true };
}

module.exports = {
  NOTION_EMAIL_SOURCES,
  notionConfigured,
  saveEmailToNotion,
};