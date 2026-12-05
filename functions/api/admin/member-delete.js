import { json, readJson, requireAdmin, ADMIN_SESSION_ERROR, audit } from "../../_lib.js";

// Permanently deletes one staff profile and all of its requests (admin only).
// The audit_log history is kept on purpose.
async function handleRequest({ request, env }) {
  const body = await readJson(request);
  if (!(await requireAdmin(env, body))) return json({ ok: false, error: ADMIN_SESSION_ERROR }, 401);

  const id = Number(body.id);
  if (!Number.isInteger(id) || id <= 0) return json({ ok: false, error: "削除するスタッフを選択してください。" }, 400);

  const member = await env.DB.prepare("SELECT id, name FROM members WHERE id = ?").bind(id).first();
  if (!member) return json({ ok: false, error: "スタッフが見つかりません。すでに削除されている可能性があります。" }, 404);

  const confirmName = String(body.confirmName || "").trim();
  if (confirmName !== member.name) return json({ ok: false, error: "確認用の名前が一致しません。" }, 400);

  const count = await env.DB.prepare("SELECT COUNT(*) AS n FROM requests WHERE member_id = ?").bind(id).first();
  await env.DB.batch([
    env.DB.prepare("DELETE FROM requests WHERE member_id = ?").bind(id),
    env.DB.prepare("DELETE FROM settings WHERE key IN (?, ?)").bind(`member_codes:${id}`, `member_pin_identity:${id}`),
    env.DB.prepare("DELETE FROM members WHERE id = ?").bind(id)
  ]);
  await audit(env, "ADMIN", "member_delete", JSON.stringify({ id, name: member.name, deletedRequests: Number(count?.n || 0) }));
  return json({ ok: true, name: member.name, deletedRequests: Number(count?.n || 0) });
}

export async function onRequestPost(context) {
  try {
    return await handleRequest(context);
  } catch (e) {
    console.error("functions/api/admin/member-delete.js", e);
    return json({ ok: false, error: "サーバーエラー", detail: e?.message || String(e) }, 500);
  }
}
