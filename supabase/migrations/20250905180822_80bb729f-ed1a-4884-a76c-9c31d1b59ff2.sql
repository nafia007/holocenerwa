-- Grant admin role to the specified email if the user exists and not already admin
insert into public.user_roles (user_id, role)
select u.id, 'admin'::user_role
from auth.users u
where u.email = 'nafiakocks76@gmail.com'
  and not exists (
    select 1 from public.user_roles ur
    where ur.user_id = u.id and ur.role = 'admin'::user_role
  );