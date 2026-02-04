import { google } from "googleapis";

export async function POST(req) {
  const body = await req.json();

  const auth = new google.auth.GoogleAuth({
    credentials: JSON.parse(process.env.GOOGLE_SERVICE_KEY),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range: "A:D",
    valueInputOption: "RAW",
    requestBody: {
      values: [[
        body.name,
        body.email,
        body.clinique,
        body.message
      ]],
    },
  });

  return new Response(JSON.stringify({ success: true }), { status: 200 });
}

