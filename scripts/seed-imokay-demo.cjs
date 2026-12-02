// Demo household for the portfolio captures — fictional people (Shanti Rao, her daughter Priya, her son Arjun),
// fake +91 99000 numbers, example.com emails. Uses the API's dev-only login (GET /api/auth/dev-login, disabled in
// production) and the local DATABASE_URL. Run from the imokay repo root: NODE_PATH=node_modules node seed-imokay-demo.cjs
const { Client } = require('pg');
const API = 'http://127.0.0.1:4000';
(async () => {
  const login = await (await fetch(API + '/api/auth/dev-login')).json();
  const tok = login.token, uid = login.user.id;
  const call = async (m, p, b) => { const r = await fetch(API + p, { method: m, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: b ? JSON.stringify(b) : undefined }); const t = await r.text(); console.log(m, p, r.status, t.slice(0, 120)); return t; };
  const db = new Client({ connectionString: 'postgresql://postgres:postgres@localhost:5432/imokay' }); await db.connect();
  await db.query(`UPDATE users SET name='Shanti Rao', plan_tier='FAMILY_CARE', is_active=true, morning_routine='chai', total_checkins=21, disclaimer_accepted_at=NOW() WHERE id=$1`, [uid]);
  await db.query(`INSERT INTO schedules (user_id, checkin_time, timezone) VALUES ($1,'08:30','Asia/Kolkata') ON CONFLICT (user_id) DO UPDATE SET checkin_time='08:30'`, [uid]);
  await db.query(`DELETE FROM contacts WHERE user_id=$1`, [uid]);
  await db.query(`INSERT INTO contacts (user_id,name,phone,email,relationship,priority,email_verified,wa_meals_enabled,wa_medicine_enabled,wa_report_enabled,receives_safe_msg)
    VALUES ($1,'Priya Rao','+919900000101','priya@example.com','Daughter',1,true,true,true,true,true),($1,'Arjun Rao','+919900000102','arjun@example.com','Son',2,true,true,true,true,true)`, [uid]);
  await call('POST', '/api/reminders/medicines', { time: '09:00', medicineName: 'Metformin', dosage: '500 mg' });
  await call('POST', '/api/reminders/medicines', { time: '21:00', medicineName: 'Amlodipine', dosage: '5 mg' });
  // three weeks of check-ins, server-time windows at 08:30 IST; day 9 confirmed late
  await db.query(`DELETE FROM windows WHERE user_id=$1`, [uid]);
  for (let d = 21; d >= 1; d--) {
    const late = d === 9;
    await db.query(`INSERT INTO windows (user_id, state, terminal_flag, primary_outcome, decided_at, start_time, expiry_time, timezone_snapshot, confirmed_at, confirmation_source)
      VALUES ($1,$2,true,$2,(date_trunc('day', now() AT TIME ZONE 'Asia/Kolkata') - make_interval(days=>$3) + interval '8 hours 30 minutes' + make_interval(mins=>$4)) AT TIME ZONE 'Asia/Kolkata',
      (date_trunc('day', now() AT TIME ZONE 'Asia/Kolkata') - make_interval(days=>$3) + interval '8 hours 30 minutes') AT TIME ZONE 'Asia/Kolkata',
      (date_trunc('day', now() AT TIME ZONE 'Asia/Kolkata') - make_interval(days=>$3) + interval '9 hours 30 minutes') AT TIME ZONE 'Asia/Kolkata','Asia/Kolkata',
      (date_trunc('day', now() AT TIME ZONE 'Asia/Kolkata') - make_interval(days=>$3) + interval '8 hours 30 minutes' + make_interval(mins=>$4)) AT TIME ZONE 'Asia/Kolkata','APP')`,
      [uid, late ? 'CONFIRMED_LATE' : 'CONFIRMED_ON_TIME', d, late ? 72 : 3 + (d * 7) % 25]);
  }
  await db.query(`DELETE FROM water_logs WHERE user_id=$1`, [uid]);
  await db.query(`INSERT INTO water_logs (user_id, log_date, glasses_consumed, last_drank_at) VALUES ($1, (now() AT TIME ZONE 'Asia/Kolkata')::date, 5, now())`, [uid]);
  // history rows carry their own dates; seven days of medicine confirmations (one evening dose missed)
  await db.query(`UPDATE windows SET created_at=start_time, updated_at=COALESCE(confirmed_at,start_time) WHERE user_id=$1`, [uid]);
  const meds = (await db.query('SELECT id, reminder_time FROM medicine_reminders WHERE user_id=$1', [uid])).rows;
  await db.query('DELETE FROM medicine_confirmations WHERE user_id=$1', [uid]);
  for (let d = 7; d >= 1; d--) for (const m of meds) { if (d === 4 && String(m.reminder_time).startsWith('21')) continue;
    await db.query(`INSERT INTO medicine_confirmations (reminder_id,user_id,confirmed_at,confirmed_date) VALUES ($1,$2,(date_trunc('day', now() AT TIME ZONE 'Asia/Kolkata') - make_interval(days=>$3) + $4::time + interval '6 minutes') AT TIME ZONE 'Asia/Kolkata', ((now() AT TIME ZONE 'Asia/Kolkata')::date - $3))`, [m.id, uid, d, m.reminder_time]); }
  await db.query(`INSERT INTO meal_prompts (user_id,prompt_time,label) VALUES ($1,'08:00','Breakfast'),($1,'13:00','Lunch'),($1,'20:00','Dinner')`, [uid]);
  await db.end();
})().catch(e => { console.error(e); process.exit(1); });
