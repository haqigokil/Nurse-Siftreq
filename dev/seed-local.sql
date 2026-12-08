-- LOCAL PREVIEW ONLY. Dummy nurses, PIN 1111 (the last one has no PIN yet, to test first login).
-- Hashes match PIN_PEPPER=local-dev-pepper in .dev.vars. Never run this with --remote.
DELETE FROM requests;
DELETE FROM members;
DELETE FROM audit_log;
DELETE FROM settings;
INSERT INTO settings(key, value) VALUES('request_month', '2027-01');
INSERT INTO settings(key, value) VALUES('deadline', '2026-12-31');
INSERT INTO settings(key, value) VALUES('requests_open', '1');
INSERT INTO settings(key, value) VALUES('max_y_requests', '0');
INSERT INTO settings(key, value) VALUES('allowed_codes', 'Y,U,F,S');
INSERT INTO settings(key, value) VALUES('announcement', 'ローカルプレビュー用のサンプルデータです。');
INSERT INTO members(id, name, pin_hash, active, sort_order) VALUES(1, 'サンプル 花子', 'b6665421bd4451ea76f561fa2b3f845465f7064f9aae0061fc2cbca1fa5bcf31', 1, 10);
INSERT INTO members(id, name, pin_hash, active, sort_order) VALUES(2, 'サンプル 太郎', 'ce373932ea35d091807d83eda9b05a3cbf918e810c24291df6afc1dde25978ac', 1, 20);
INSERT INTO members(id, name, pin_hash, active, sort_order) VALUES(3, 'テスト 美咲', '9290436159882ea6a02b43562c45b4ba90f4c2d09f86c4f755cc54375575793e', 1, 30);
INSERT INTO members(id, name, pin_hash, active, sort_order) VALUES(4, 'テスト 健一', '5bb6c07299b871e4f5e33630836e3722e6f6aed689fc1014f1157bd332d04b97', 1, 40);
INSERT INTO members(id, name, pin_hash, active, sort_order) VALUES(5, 'デモ 由美', '', 1, 50);
INSERT INTO requests(member_id, request_date, shift_code) VALUES(1, '2027-01-05', 'Y');
INSERT INTO requests(member_id, request_date, shift_code) VALUES(1, '2027-01-12', 'U');
INSERT INTO requests(member_id, request_date, shift_code) VALUES(2, '2027-01-05', 'F');
INSERT INTO requests(member_id, request_date, shift_code) VALUES(2, '2027-01-20', 'Y');
INSERT INTO requests(member_id, request_date, shift_code) VALUES(3, '2027-01-08', 'S');
INSERT INTO requests(member_id, request_date, shift_code) VALUES(4, '2027-01-15', 'Y');
