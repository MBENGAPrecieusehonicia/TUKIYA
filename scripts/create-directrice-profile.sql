-- Script pour créer le profil de la directrice CHANGAUT M Prudence
-- Email: honiciaprecieuse@gmail.com
-- Mot de passe: 123456789
-- Rôle: Directrice
-- Téléphone: +241 66 03 29 68

-- Étape 1: Créer l'utilisateur dans auth.users avec un UUID spécifique
INSERT INTO auth.users (
  id,
  instance_id,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  raw_app_meta_data,
  raw_user_meta_data,
  is_super_admin,
  role
) VALUES (
  gen_random_uuid(),
  '00000000-0000-0000-0000-000000000000',
  'honiciaprecieuse@gmail.com',
  crypt('123456789', gen_salt('bf')),
  now(),
  now(),
  now(),
  '{"provider": "email", "providers": ["email"]}',
  '{"full_name": "CHANGAUT M Prudence"}',
  false,
  'authenticated'
) ON CONFLICT (email) DO NOTHING;

-- Étape 2: Créer le profil correspondant dans la table profiles
INSERT INTO profiles (
  id,
  email,
  full_name,
  role,
  phone,
  created_at,
  updated_at
) VALUES (
  (SELECT id FROM auth.users WHERE email = 'honiciaprecieuse@gmail.com'),
  'honiciaprecieuse@gmail.com',
  'CHANGAUT M Prudence',
  'directrice',
  '+241 66 03 29 68',
  now(),
  now()
) ON CONFLICT (id) DO UPDATE SET
  full_name = EXCLUDED.full_name,
  role = EXCLUDED.role,
  phone = EXCLUDED.phone,
  updated_at = now();

-- Vérification: Afficher le profil créé
SELECT 
  p.id,
  p.email,
  p.full_name,
  p.role,
  p.phone,
  p.created_at
FROM profiles p
WHERE p.email = 'honiciaprecieuse@gmail.com';
