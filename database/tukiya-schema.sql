-- Base de données Tukiya - École Publique Akournam 2 A
-- Schéma complet pour la gestion éducative

-- Extension pour les UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table des utilisateurs Tukiya
CREATE TABLE users (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'director', 'teacher', 'student')),
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_login TIMESTAMP,
  
  -- Métadonnées Tukiya
  created_by UUID REFERENCES users(id),
  school_id UUID, -- Pour extension multi-écoles
  
  -- Index pour performance
  CONSTRAINT users_username_check CHECK (length(username) >= 3),
  CONSTRAINT users_email_check CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Table des écoles (pour extension future)
CREATE TABLE schools (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  code VARCHAR(20) UNIQUE NOT NULL,
  address TEXT,
  phone VARCHAR(20),
  email VARCHAR(100),
  director_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  
  -- Spécifique au Gabon
  province VARCHAR(50),
  department VARCHAR(50),
  city VARCHAR(50) DEFAULT 'Libreville'
);

-- Insérer l'école Akournam 2 A
INSERT INTO schools (name, code, address, city, province) VALUES 
('École Publique Akournam 2 A', 'AKOURNAM2A', 'Quartier Akournam, Libreville', 'Libreville', 'Estuaire');

-- Table des classes
CREATE TABLE classes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(10) NOT NULL, -- CP1, CP2, CE1, etc.
  level INTEGER NOT NULL CHECK (level BETWEEN 1 AND 6),
  teacher_id UUID REFERENCES users(id),
  school_id UUID REFERENCES schools(id),
  academic_year VARCHAR(20) NOT NULL,
  max_students INTEGER DEFAULT 30,
  created_at TIMESTAMP DEFAULT NOW(),
  
  -- Contrainte unique par école et année
  UNIQUE(name, school_id, academic_year)
);

-- Table des élèves (informations spécifiques)
CREATE TABLE students (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  class_id UUID REFERENCES classes(id),
  student_number VARCHAR(20) UNIQUE, -- Numéro matricule
  date_of_birth DATE,
  place_of_birth VARCHAR(100),
  parent_name VARCHAR(100),
  parent_phone VARCHAR(20),
  parent_email VARCHAR(100),
  address TEXT,
  enrollment_date DATE DEFAULT CURRENT_DATE,
  
  -- Informations gabonaises
  nationality VARCHAR(50) DEFAULT 'Gabonaise',
  birth_certificate_number VARCHAR(50),
  
  -- Statut
  status VARCHAR(20) DEFAULT 'enrolled' CHECK (status IN ('enrolled', 'transferred', 'graduated', 'dropped')),
  
  created_at TIMESTAMP DEFAULT NOW()
);

-- Table des enseignants (informations spécifiques)
CREATE TABLE teachers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  employee_id VARCHAR(20) UNIQUE,
  specialization VARCHAR(100),
  hire_date DATE,
  qualification VARCHAR(100), -- Diplôme
  experience_years INTEGER DEFAULT 0,
  
  -- Informations administratives
  salary DECIMAL(10,2),
  contract_type VARCHAR(50) DEFAULT 'permanent',
  
  created_at TIMESTAMP DEFAULT NOW()
);

-- Table des matières
CREATE TABLE subjects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(20) UNIQUE NOT NULL,
  description TEXT,
  level_min INTEGER DEFAULT 1,
  level_max INTEGER DEFAULT 6,
  coefficient DECIMAL(3,2) DEFAULT 1.0,
  
  -- Spécifique au système gabonais
  is_core BOOLEAN DEFAULT true, -- Matière fondamentale
  
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insérer les matières du système gabonais
INSERT INTO subjects (name, code, level_min, level_max, is_core) VALUES 
('Français', 'FR', 1, 6, true),
('Mathématiques', 'MATH', 1, 6, true),
('Lecture', 'LECT', 1, 3, true),
('Écriture', 'ECR', 1, 3, true),
('Calcul', 'CALC', 1, 3, true),
('Éveil', 'EVEIL', 1, 3, true),
('Histoire-Géographie', 'HISTGEO', 4, 6, true),
('Sciences Naturelles', 'SN', 4, 6, true),
('Éducation Civique', 'EC', 1, 6, true),
('Éducation Physique', 'EPS', 1, 6, false),
('Arts Plastiques', 'ART', 1, 6, false),
('Musique', 'MUS', 1, 6, false);

-- Table des présences
CREATE TABLE attendance (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  class_id UUID REFERENCES classes(id),
  teacher_id UUID REFERENCES teachers(id),
  date DATE NOT NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('present', 'absent', 'late', 'excused')),
  arrival_time TIME,
  departure_time TIME,
  comment TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  created_by UUID REFERENCES users(id),
  
  -- Contrainte unique par élève et date
  UNIQUE(student_id, date)
);

-- Table des évaluations
CREATE TABLE evaluations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  teacher_id UUID REFERENCES teachers(id),
  subject_id UUID REFERENCES subjects(id),
  class_id UUID REFERENCES classes(id),
  
  -- Détails de l'évaluation
  evaluation_type VARCHAR(50) NOT NULL, -- Contrôle, Devoir, Examen
  title VARCHAR(200),
  description TEXT,
  
  -- Système de notation gabonais par paliers
  level VARCHAR(20) CHECK (level IN ('Très Bien', 'Bien', 'Assez Bien', 'Passable', 'Insuffisant')),
  score DECIMAL(5,2),
  max_score DECIMAL(5,2) DEFAULT 20,
  
  -- Période
  date DATE NOT NULL,
  trimester INTEGER CHECK (trimester IN (1, 2, 3)),
  academic_year VARCHAR(20) NOT NULL,
  
  -- Commentaires
  teacher_comment TEXT,
  
  created_at TIMESTAMP DEFAULT NOW(),
  created_by UUID REFERENCES users(id)
);

-- Table des bulletins
CREATE TABLE report_cards (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  class_id UUID REFERENCES classes(id),
  trimester INTEGER NOT NULL CHECK (trimester IN (1, 2, 3)),
  academic_year VARCHAR(20) NOT NULL,
  
  -- Commentaires
  general_comment TEXT,
  teacher_comment TEXT,
  director_comment TEXT,
  
  -- Statistiques
  total_absences INTEGER DEFAULT 0,
  total_school_days INTEGER DEFAULT 0,
  attendance_rate DECIMAL(5,2),
  
  -- Métadonnées
  generated_at TIMESTAMP DEFAULT NOW(),
  generated_by UUID REFERENCES users(id),
  
  -- Contrainte unique
  UNIQUE(student_id, trimester, academic_year)
);

-- Table des notes de bulletin (détail par matière)
CREATE TABLE report_card_grades (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  report_card_id UUID REFERENCES report_cards(id) ON DELETE CASCADE,
  subject_id UUID REFERENCES subjects(id),
  
  -- Notes et appréciations
  average_score DECIMAL(5,2),
  level VARCHAR(20) CHECK (level IN ('Très Bien', 'Bien', 'Assez Bien', 'Passable', 'Insuffisant')),
  teacher_comment TEXT,
  
  -- Statistiques de la classe
  class_average DECIMAL(5,2),
  rank_in_class INTEGER,
  
  created_at TIMESTAMP DEFAULT NOW()
);

-- Table des logs système Tukiya
CREATE TABLE system_logs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  action VARCHAR(100) NOT NULL,
  table_name VARCHAR(50),
  record_id UUID,
  old_values JSONB,
  new_values JSONB,
  
  -- Informations techniques
  ip_address INET,
  user_agent TEXT,
  session_id VARCHAR(100),
  
  -- Métadonnées Tukiya
  school_id UUID REFERENCES schools(id),
  severity VARCHAR(20) DEFAULT 'info' CHECK (severity IN ('debug', 'info', 'warning', 'error', 'critical')),
  
  created_at TIMESTAMP DEFAULT NOW()
);

-- Table des paramètres système
CREATE TABLE system_settings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  key VARCHAR(100) UNIQUE NOT NULL,
  value TEXT,
  description TEXT,
  category VARCHAR(50) DEFAULT 'general',
  is_public BOOLEAN DEFAULT false,
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  updated_by UUID REFERENCES users(id)
);

-- Insérer les paramètres par défaut de Tukiya
INSERT INTO system_settings (key, value, description, category, is_public) VALUES 
('app_name', 'Tukiya', 'Nom de l''application', 'general', true),
('app_version', '1.0.0', 'Version de l''application', 'general', true),
('school_name', 'École Publique Akournam 2 A', 'Nom de l''école', 'school', true),
('academic_year', '2025-2026', 'Année scolaire actuelle', 'school', true),
('max_students_per_class', '30', 'Nombre maximum d''élèves par classe', 'school', false),
('attendance_required_days', 'monday,tuesday,wednesday,thursday,friday', 'Jours obligatoires', 'attendance', false),
('evaluation_levels', 'Très Bien,Bien,Assez Bien,Passable,Insuffisant', 'Paliers d''évaluation', 'evaluation', true),
('trimester_1_start', '2025-09-01', 'Début 1er trimestre', 'calendar', true),
('trimester_1_end', '2025-12-13', 'Fin 1er trimestre', 'calendar', true),
('trimester_2_start', '2026-01-12', 'Début 2ème trimestre', 'calendar', true),
('trimester_2_end', '2026-03-27', 'Fin 2ème trimestre', 'calendar', true),
('trimester_3_start', '2026-04-13', 'Début 3ème trimestre', 'calendar', true),
('trimester_3_end', '2026-06-26', 'Fin 3ème trimestre', 'calendar', true);

-- Index pour optimiser les performances
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);
CREATE INDEX idx_users_school ON users(school_id);
CREATE INDEX idx_students_class ON students(class_id);
CREATE INDEX idx_attendance_date ON attendance(date);
CREATE INDEX idx_attendance_student ON attendance(student_id);
CREATE INDEX idx_evaluations_student ON evaluations(student_id);
CREATE INDEX idx_evaluations_date ON evaluations(date);
CREATE INDEX idx_evaluations_trimester ON evaluations(trimester);
CREATE INDEX idx_system_logs_user ON system_logs(user_id);
CREATE INDEX idx_system_logs_date ON system_logs(created_at);

-- Fonctions utilitaires

-- Fonction pour calculer l'âge
CREATE OR REPLACE FUNCTION calculate_age(birth_date DATE)
RETURNS INTEGER AS $$
BEGIN
  RETURN EXTRACT(YEAR FROM AGE(birth_date));
END;
$$ LANGUAGE plpgsql;

-- Fonction pour convertir score en niveau
CREATE OR REPLACE FUNCTION score_to_level(score DECIMAL, max_score DECIMAL DEFAULT 20)
RETURNS VARCHAR(20) AS $$
DECLARE
  percentage DECIMAL;
BEGIN
  IF score IS NULL OR max_score IS NULL OR max_score = 0 THEN
    RETURN NULL;
  END IF;
  
  percentage := (score / max_score) * 100;
  
  CASE 
    WHEN percentage >= 90 THEN RETURN 'Très Bien';
    WHEN percentage >= 75 THEN RETURN 'Bien';
    WHEN percentage >= 60 THEN RETURN 'Assez Bien';
    WHEN percentage >= 50 THEN RETURN 'Passable';
    ELSE RETURN 'Insuffisant';
  END CASE;
END;
$$ LANGUAGE plpgsql;

-- Fonction pour calculer le taux de présence
CREATE OR REPLACE FUNCTION calculate_attendance_rate(student_uuid UUID, start_date DATE, end_date DATE)
RETURNS DECIMAL AS $$
DECLARE
  total_days INTEGER;
  present_days INTEGER;
BEGIN
  SELECT COUNT(*) INTO total_days
  FROM attendance 
  WHERE student_id = student_uuid 
    AND date BETWEEN start_date AND end_date;
    
  SELECT COUNT(*) INTO present_days
  FROM attendance 
  WHERE student_id = student_uuid 
    AND date BETWEEN start_date AND end_date
    AND status IN ('present', 'late');
    
  IF total_days = 0 THEN
    RETURN 0;
  END IF;
  
  RETURN ROUND((present_days::DECIMAL / total_days::DECIMAL) * 100, 2);
END;
$$ LANGUAGE plpgsql;

-- Triggers pour mise à jour automatique

-- Trigger pour updated_at sur users
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at 
  BEFORE UPDATE ON users 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_system_settings_updated_at 
  BEFORE UPDATE ON system_settings 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- Vues utiles

-- Vue des élèves avec informations complètes
CREATE VIEW v_students_complete AS
SELECT 
  s.id,
  s.student_number,
  u.full_name,
  u.email,
  u.phone,
  s.date_of_birth,
  calculate_age(s.date_of_birth) as age,
  s.parent_name,
  s.parent_phone,
  s.parent_email,
  c.name as class_name,
  c.level as class_level,
  t_user.full_name as teacher_name,
  s.enrollment_date,
  s.status,
  s.created_at
FROM students s
JOIN users u ON s.user_id = u.id
JOIN classes c ON s.class_id = c.id
LEFT JOIN teachers t ON c.teacher_id = t.user_id
LEFT JOIN users t_user ON t.user_id = t_user.id
WHERE u.status = 'active';

-- Vue des statistiques par classe
CREATE VIEW v_class_statistics AS
SELECT 
  c.id as class_id,
  c.name as class_name,
  c.level,
  c.academic_year,
  COUNT(s.id) as total_students,
  t_user.full_name as teacher_name,
  AVG(calculate_age(s.date_of_birth)) as average_age
FROM classes c
LEFT JOIN students s ON c.id = s.class_id AND s.status = 'enrolled'
LEFT JOIN teachers t ON c.teacher_id = t.user_id
LEFT JOIN users t_user ON t.user_id = t_user.id
GROUP BY c.id, c.name, c.level, c.academic_year, t_user.full_name;

-- Commentaires sur les tables
COMMENT ON TABLE users IS 'Utilisateurs du système Tukiya (admins, directeurs, enseignants, élèves)';
COMMENT ON TABLE schools IS 'Établissements scolaires gérés par Tukiya';
COMMENT ON TABLE classes IS 'Classes de l''école (CP1, CP2, CE1, etc.)';
COMMENT ON TABLE students IS 'Informations spécifiques aux élèves';
COMMENT ON TABLE teachers IS 'Informations spécifiques aux enseignants';
COMMENT ON TABLE subjects IS 'Matières enseignées selon le programme gabonais';
COMMENT ON TABLE attendance IS 'Présences et absences des élèves';
COMMENT ON TABLE evaluations IS 'Évaluations et notes des élèves';
COMMENT ON TABLE report_cards IS 'Bulletins scolaires par trimestre';
COMMENT ON TABLE system_logs IS 'Journaux d''activité du système Tukiya';
COMMENT ON TABLE system_settings IS 'Paramètres de configuration de Tukiya';

-- Permissions par défaut (à adapter selon vos besoins)
-- Ces commandes seront exécutées après création des rôles utilisateurs

-- GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO tukiya_admin;
-- GRANT SELECT, INSERT, UPDATE ON students, attendance, evaluations TO tukiya_teacher;
-- GRANT SELECT ON students, classes, subjects TO tukiya_director;
