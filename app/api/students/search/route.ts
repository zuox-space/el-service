// app/api/students/search/route.ts
export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from "next/server";

import { getSessionAccess } from "@/lib/access/server";
import { query } from "@/lib/mysql_db";


export async function GET(req: NextRequest) {
    // Поиск ученика нужен для фиксации нарушения любому сотруднику.
    const access = await getSessionAccess();
    if (!access) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { searchParams } = new URL(req.url);
        const search = (searchParams.get("q") || "").trim();
        const limit = parseInt(searchParams.get("limit") || "20");

        if (search.length < 2) {
            return NextResponse.json([]);
        }

        const pattern = `%${search}%`;
        const prefix = `${search}%`;

        // Сначала точное совпадение по фамилии/ФИО, затем фамилии и имена,
        // которые начинаются с запроса, и только потом вхождения внутри строки.
        // Иначе на короткую фамилию лимит 20 заполнялся случайными совпадениями.
        const students = await query<{
            aisId: string;
            name: string;
            className: string;
        }>(`
      SELECT 
        aisId,
        CONCAT(lastName, ' ', firstName) AS name,
        className 
      FROM students 
      WHERE archive = 0 
      AND (LOWER(firstName) LIKE LOWER(?) OR LOWER(lastName) LIKE LOWER(?))
      ORDER BY
        CASE
          WHEN LOWER(lastName) = LOWER(?) THEN 0
          WHEN LOWER(CONCAT(lastName, ' ', firstName)) = LOWER(?) THEN 0
          WHEN LOWER(firstName) = LOWER(?) THEN 1
          WHEN LOWER(lastName) LIKE LOWER(?) THEN 1
          WHEN LOWER(firstName) LIKE LOWER(?) THEN 1
          ELSE 2
        END,
        lastName,
        firstName
      LIMIT ?
    `, [pattern, pattern, search, search, search, prefix, prefix, limit]);

        return NextResponse.json(students);
    } catch (error) {
        console.error("Error searching students:", error);
        return NextResponse.json([]);
    }
}
