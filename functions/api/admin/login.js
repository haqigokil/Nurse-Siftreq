import { json, readJson, checkAdminPin, createAdminToken, audit } from "../../_lib.js";

// Exchanges the admin PIN for a short-lived session token. The PIN is not sent again after this.
export async function onRequestPost({ request, env }) {
  try {
    const body = await readJson(request);
    if (!checkAdminPin(env, String(body.adminPin || ""))) return json({ ok: false, error: "管理PINが違います。" }, 401);
    const session = await createAdminToken(env);
    await audit(env, "ADMIN", "admin_login");
    return json({ ok: true, ...session });
  } catch (e) {
    console.error("functions/api/admin/login.js", e);
    return json({ ok: false, error: "サーバーエラー" }, 500);
  }
}
