-- Run AFTER creating the first Auth user in Supabase Dashboard.
-- Auth user email: admin01@staff.nr-attendance.invalid
-- Then run this SQL to grant the first account the admin role.
insert into public.profiles (id, username, display_name, role, is_active)
select id, 'admin01', 'ผู้ดูแลระบบ', 'admin', true
from auth.users
where email = 'admin01@staff.nr-attendance.invalid'
on conflict (id) do update
set username = excluded.username,
    display_name = excluded.display_name,
    role = 'admin',
    is_active = true;

-- Optional: add a first classroom after signing in as Admin from the app.
-- The Admin interface can create classrooms, student records, and teacher accounts.
