import { db } from "../../utils/db";





export async function GET(request) {
  const [rows] = await db.query('SELECT * FROM movies');
  return Response.json(rows);
}
