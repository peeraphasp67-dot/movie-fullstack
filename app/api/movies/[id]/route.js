import { db } from "../../../utils/db";


export async function GET(request, { params }) {
  const [rows] = await db.query("SELECT * FROM movies WHERE id = ?", [params.id]);

  if (rows.length === 0) {
    return new Response(JSON.stringify({ message: "Not found" }), { status: 404 });
  }

  return new Response(JSON.stringify(rows[0]), {
    headers: { "Content-Type": "application/json" },
  });
}
