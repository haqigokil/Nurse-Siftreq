import { json, readJson, requireAdmin, ADMIN_SESSION_ERROR, makeStaffPinHash, audit } from "../../_lib.js";

async function handleRequest({ request, env }) {
  try {
    const body = await readJson(request);

    if (!(await requireAdmin(env, body))) {
      return json({ ok: false, error: ADMIN_SESSION_ERROR }, 401);
    }
    if (!env.DB) {
      return json({ ok: false, error: "D1 binding DB がありません。Repair_Backend.bat を実行してください。" }, 503);
    }
    if (!env.PIN_PEPPER) {
      return json({ ok: false, error: "PIN_PEPPER が設定されていません。" }, 503);
    }

    const items = Array.isArray(body.members) ? body.members : [];
    if (!items.length) return json({ ok: false, error: "メンバーがありません。" }, 400);

    let saved = 0;
    for (let i = 0; i < items.length; i++) {
      const name = String(items[i]?.name || "").trim();
      const pin = String(items[i]?.pin || "").trim();
      if (!name || pin.length < 4) continue;

      const hash = await makeStaffPinHash(env, name, pin);
      await env.DB.prepare(
        `INSERT INTO members(name, pin_hash, active, sort_order)
         VALUES(?, ?, 1, ?)
         ON CONFLICT(name) DO UPDATE SET
           pin_hash=excluded.pin_hash,
           active=1,
           sort_order=excluded.sort_order,
           updated_at=CURRENT_TIMESTAMP`
      ).bind(name, hash, i + 1).run();
      saved++;
    }

    await audit(env, "ADMIN", "bulk_members", String(saved));
    return json({ ok: true, saved });
  } catch (e) {
    return json({
      ok: false,
      error: "スタッフ登録処理でエラーが発生しました。",
      detail: String(e?.message || e)
    }, 500);
  }
}

export async function onRequestPost(context) {
  try {
    return await handleRequest(context);
  } catch (e) {
    console.error("functions/api/admin/bulk-members.js", e);
    return json({
      ok: false,
      error: "サーバーエラー",
      detail: e?.message || String(e)
    }, 500);
  }
}
