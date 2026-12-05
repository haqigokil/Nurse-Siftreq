import { requestPeriodBounds, requestPeriodDates, readJson, requireAdmin, ADMIN_SESSION_ERROR, validMonth, jpDayHeader, csvEscape } from "../../_lib.js";

export async function onRequestPost({ request, env }) {
  const body = await readJson(request);
  if (!(await requireAdmin(env, body))) {
    return new Response(ADMIN_SESSION_ERROR, { status: 401, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  const month = String(body.month || "");
  if (!validMonth(month)) return new Response("対象月が正しくありません。", { status: 400 });

  const [periodStart, periodEnd] = requestPeriodBounds(month);
  const [year, mon] = month.split("-").map(Number);
  const dates = requestPeriodDates(month);
  const days = dates.length;
  const members = await env.DB.prepare(
    "SELECT id, name FROM members WHERE active = 1 ORDER BY sort_order ASC, name ASC"
  ).all();
  const requests = await env.DB.prepare(
    `SELECT r.member_id, r.request_date, r.shift_code
       FROM requests r JOIN members m ON m.id = r.member_id
      WHERE m.active = 1 AND r.request_date BETWEEN ? AND ?`
  ).bind(periodStart, periodEnd).all();

  const byMember = new Map();
  for (const r of requests.results || []) {
    if (!byMember.has(r.member_id)) byMember.set(r.member_id, new Map());
    byMember.get(r.member_id).set(r.request_date, r.shift_code);
  }

  const width = 1 + days;
  const rows = [];
  const title = mon === 12 ? `スケジュール ${year}年12月1日〜${year + 1}年1月11日` : `スケジュール ${mon}月${year}年`;
  rows.push([title, ...Array(width - 1).fill("")]);
  rows.push(["名前", ...Array.from({ length: days }, (_, i) => (mon === 12 ? `${Number(dates[i].slice(5,7))}/` : "") + jpDayHeader(...dates[i].split("-").map(Number)))]);
  for (const member of members.results || []) {
    const map = byMember.get(member.id) || new Map();
    const row = [member.name];
    for (const ds of dates) {
      row.push(map.get(ds) || "");
    }
    rows.push(row);
  }

  const csv = "\uFEFF" + rows.map(row => row.map(csvEscape).join(",")).join("\r\n") + "\r\n";
  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="request_template_${month.replace('-', '_')}.csv"`,
      "cache-control": "no-store"
    }
  });
}
