# NR Attendance — Supabase Edition

This build connects the existing NR Attendance interface to the new Supabase project.

## Project
- Project: NR-Attendance
- Project ref: `jmarevacjlqkpcifctcz`
- Region: Singapore (`ap-southeast-1`)
- Supabase URL and publishable key are configured in `js/script.js`.
- No service-role key is included in the website.

## Features in this build
- Username-style login without requiring a real email address.
- Student self-registration with student code + one-time invitation code.
- Student-only personal attendance history and summary.
- Admin-managed classrooms, student roster, teacher accounts, and signup codes.
- Teacher access limited to assigned classrooms.
- Attendance records stored centrally in PostgreSQL.
- Row Level Security policies for student, teacher, and admin access.
- CSV export and browser Print / Save as PDF.

## First-time Admin bootstrap (required once)
1. Open the Supabase project dashboard and go to **Authentication → Users**.
2. Create the first user with email `admin01@staff.nr-attendance.invalid`, set a strong password, and mark/confirm the user as confirmed. This is a synthetic sign-in identifier; it is not a mailbox and must not be used for email delivery.
3. Open **SQL Editor** and run `database/INITIAL_ADMIN_SETUP.sql`.
4. Open the website, choose account type **ผู้ดูแลระบบ**, and sign in with username `admin01` and the password you created.
5. In **รายงาน → จัดการห้องเรียนและบัญชีครู**, create classrooms first, then add teacher accounts and assign their classrooms.
6. In **นักเรียน**, add each student and assign a classroom. Use **รหัสสมัคร** on that student's row to generate a one-time signup code (valid for 7 days). Give the code to that student privately.

## Student registration and login
- Student selects **สมัครสมาชิก**.
- Student enters the registered student code, the one-time code supplied by school staff, a password of at least 10 characters. The student code is used automatically as the login username.
- The student signs in using the **student code** and password (choose account type นักเรียน).
- Student can see only their own attendance history. The registration endpoint verifies the one-time code and marks it as redeemed.

## Teacher accounts
- Only Admin can create teacher accounts from the app.
- Teacher signs in using the assigned username and initial password (choose account type ครู).
- The teacher can access only classrooms assigned during account creation.
- Share initial passwords privately. Teachers are required to change their password at first sign-in; the app now saves this through the authenticated `change-own-password` Edge Function so the prompt does not repeat on every login.
- After a successful student registration, the app returns to the login panel and pre-fills the student code.

## Important notes
- The `student-register`, `create-staff-account`, and `change-own-password` Edge Functions are deployed in the Supabase project.
- The `student-register` function has JWT verification disabled intentionally because it serves unauthenticated student registration; it requires a valid, unredeemed, unexpired one-time signup code and uses a server-side service key. Do not remove that validation.
- The `create-staff-account` function requires a valid signed-in Admin session.
- The website only contains the publishable key. Never put the service-role key in browser code or a public repository.
- The schema and RLS policies are already applied to the Supabase project.
- Existing LocalStorage records from the Week 9 ZIP are not automatically imported. Export/clean the old records and re-enter the official roster in the Admin interface before live use.
- Use HTTPS hosting. Supabase data features require an internet connection; cached page assets alone do not make attendance entry work offline.

## User manual (Thai)
- Full guide: `docs/คู่มือการใช้งาน_NR_Attendance.md`
- Browser/print-friendly guide: `docs/คู่มือการใช้งาน_NR_Attendance.html`
- Open the HTML guide in a browser and use Print → Save as PDF if a PDF copy is needed.
