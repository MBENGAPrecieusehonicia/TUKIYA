-- =====================================================
-- ARCHITECTURE COMPLÈTE BASE DE DONNÉES TUKIYA
-- École Publique Akournam 2 A - Année 2025-2026
-- =====================================================

-- 1. FONCTION UTILITAIRE POUR UPDATED_AT
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 2. TABLE ACADEMIC_CALENDAR
CREATE TABLE IF NOT EXISTS public.academic_calendar (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date DATE NOT NULL UNIQUE,
    is_school_day BOOLEAN NOT NULL DEFAULT true,
    day_type TEXT NOT NULL CHECK (day_type IN ('normal', 'holiday', 'event', 'exam')),
    description TEXT,
    academic_year TEXT NOT NULL DEFAULT '2025-2026',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. TABLE GABONESE_NAMES
CREATE TABLE IF NOT EXISTS public.gabonese_names (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    gender TEXT NOT NULL CHECK (gender IN ('M', 'F')),
    region TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. TABLE CLASSES
CREATE TABLE IF NOT EXISTS public.classes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    level TEXT NOT NULL CHECK (level IN ('CP1', 'CP2', 'CE1', 'CE2', 'CM1', 'CM2')),
    teacher_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    academic_year TEXT NOT NULL DEFAULT '2025-2026',
    max_students INTEGER DEFAULT 30,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. TABLE SUBJECTS
CREATE TABLE IF NOT EXISTS public.subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    level TEXT NOT NULL CHECK (level IN ('CP', 'CE1', 'CE2', 'CM1', 'CM2')),
    coefficient INTEGER NOT NULL DEFAULT 1 CHECK (coefficient > 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. TABLE STUDENTS (avec modifications)
DO $$
BEGIN
    -- Créer la table si elle n'existe pas
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'students') THEN
        CREATE TABLE public.students (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            first_name TEXT NOT NULL,
            last_name TEXT NOT NULL,
            date_of_birth DATE NOT NULL,
            gender TEXT NOT NULL CHECK (gender IN ('M', 'F')),
            class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
            parent_name TEXT,
            parent_phone TEXT,
            address TEXT,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );
    END IF;
    
    -- Ajouter les nouvelles colonnes si elles n'existent pas
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'students' AND column_name = 'user_id') THEN
        ALTER TABLE public.students ADD COLUMN user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'students' AND column_name = 'gabonese_first_name') THEN
        ALTER TABLE public.students ADD COLUMN gabonese_first_name TEXT;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'students' AND column_name = 'gabonese_last_name') THEN
        ALTER TABLE public.students ADD COLUMN gabonese_last_name TEXT;
    END IF;
END $$;

-- 7. TABLE ATTENDANCE (avec modifications)
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'attendance') THEN
        CREATE TABLE public.attendance (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
            class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
            date DATE NOT NULL,
            status TEXT NOT NULL CHECK (status IN ('present', 'absent', 'late')),
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(student_id, date)
        );
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'attendance' AND column_name = 'comment') THEN
        ALTER TABLE public.attendance ADD COLUMN comment TEXT;
    END IF;
END $$;

-- 8. TABLE EVALUATIONS
CREATE TABLE IF NOT EXISTS public.evaluations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
    teacher_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    evaluation_type TEXT NOT NULL CHECK (evaluation_type IN ('devoir', 'composition', 'interrogation')),
    score NUMERIC(4,2) NOT NULL CHECK (score >= 0 AND score <= 20),
    max_score NUMERIC(4,2) NOT NULL DEFAULT 20,
    date DATE NOT NULL,
    trimester INTEGER NOT NULL CHECK (trimester IN (1, 2, 3)),
    academic_year TEXT NOT NULL DEFAULT '2025-2026',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. TABLE REPORT_CARDS
CREATE TABLE IF NOT EXISTS public.report_cards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
    trimester INTEGER NOT NULL CHECK (trimester IN (1, 2, 3)),
    academic_year TEXT NOT NULL DEFAULT '2025-2026',
    overall_average NUMERIC(4,2) DEFAULT 0 CHECK (overall_average >= 0 AND overall_average <= 20),
    rank INTEGER,
    teacher_comment TEXT,
    director_comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, trimester, academic_year)
);

-- 10. TABLE REPORT_CARD_SUBJECTS
CREATE TABLE IF NOT EXISTS public.report_card_subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    report_card_id UUID NOT NULL REFERENCES public.report_cards(id) ON DELETE CASCADE,
    subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
    average NUMERIC(4,2) NOT NULL CHECK (average >= 0 AND average <= 20),
    appreciation TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(report_card_id, subject_id)
);

-- 11. TABLE EVENTS
CREATE TABLE IF NOT EXISTS public.events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    date DATE NOT NULL,
    time TIME,
    class_id UUID REFERENCES public.classes(id) ON DELETE CASCADE,
    event_type TEXT NOT NULL CHECK (event_type IN ('exam', 'meeting', 'holiday', 'activity')),
    created_by UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 12. FONCTIONS DE VALIDATION
CREATE OR REPLACE FUNCTION public.validate_attendance_comment()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'absent' AND (NEW.comment IS NULL OR NEW.comment = '') THEN
        RAISE EXCEPTION 'Un commentaire est obligatoire pour les absences';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 13. FONCTIONS DE SÉCURITÉ RLS
CREATE OR REPLACE FUNCTION public.get_current_user_role()
RETURNS TEXT AS $$
    SELECT role FROM public.profiles WHERE id = auth.uid();
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE id = auth.uid() AND role = 'admin'
    );
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.is_directrice()
RETURNS BOOLEAN AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE id = auth.uid() AND role IN ('admin', 'directrice')
    );
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.is_enseignant()
RETURNS BOOLEAN AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE id = auth.uid() AND role IN ('admin', 'directrice', 'enseignant')
    );
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- 14. FONCTION DE CALCUL DE MOYENNE
CREATE OR REPLACE FUNCTION public.calculate_report_card_average()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.report_cards 
    SET overall_average = (
        SELECT COALESCE(
            SUM(rcs.average * s.coefficient)::numeric / NULLIF(SUM(s.coefficient), 0),
            0
        )
        FROM public.report_card_subjects rcs
        JOIN public.subjects s ON rcs.subject_id = s.id
        WHERE rcs.report_card_id = COALESCE(NEW.report_card_id, OLD.report_card_id)
    )
    WHERE id = COALESCE(NEW.report_card_id, OLD.report_card_id);
    
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- 15. ACTIVATION RLS
ALTER TABLE public.academic_calendar ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gabonese_names ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.evaluations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.report_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.report_card_subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- 16. POLITIQUES RLS (suppression sécurisée et recréation)
-- Academic Calendar
DROP POLICY IF EXISTS "Tous peuvent consulter le calendrier" ON public.academic_calendar;
DROP POLICY IF EXISTS "Admin/Directrice peuvent gérer le calendrier" ON public.academic_calendar;

CREATE POLICY "Tous peuvent consulter le calendrier" 
ON public.academic_calendar FOR SELECT 
USING (true);

CREATE POLICY "Admin/Directrice peuvent gérer le calendrier" 
ON public.academic_calendar FOR ALL 
USING (public.is_directrice());

-- Gabonese Names
DROP POLICY IF EXISTS "Tous peuvent consulter les noms gabonais" ON public.gabonese_names;
DROP POLICY IF EXISTS "Admin peut gérer les noms gabonais" ON public.gabonese_names;

CREATE POLICY "Tous peuvent consulter les noms gabonais" 
ON public.gabonese_names FOR SELECT 
USING (true);

CREATE POLICY "Admin peut gérer les noms gabonais" 
ON public.gabonese_names FOR ALL 
USING (public.is_admin());

-- Classes
DROP POLICY IF EXISTS "Enseignants voient leurs classes" ON public.classes;
DROP POLICY IF EXISTS "Admin/Directrice gèrent les classes" ON public.classes;

CREATE POLICY "Enseignants voient leurs classes" 
ON public.classes FOR SELECT 
USING (
    public.is_directrice() OR 
    teacher_id = auth.uid()
);

CREATE POLICY "Admin/Directrice gèrent les classes" 
ON public.classes FOR ALL 
USING (public.is_directrice());

-- Students
DROP POLICY IF EXISTS "Enseignants voient élèves de leurs classes" ON public.students;
DROP POLICY IF EXISTS "Admin/Directrice gèrent les élèves" ON public.students;
DROP POLICY IF EXISTS "Apprenants voient leur profil" ON public.students;

CREATE POLICY "Enseignants voient élèves de leurs classes" 
ON public.students FOR SELECT 
USING (
    public.is_directrice() OR 
    class_id IN (SELECT id FROM public.classes WHERE teacher_id = auth.uid()) OR
    user_id = auth.uid()
);

CREATE POLICY "Admin/Directrice gèrent les élèves" 
ON public.students FOR ALL 
USING (public.is_directrice());

-- Subjects
DROP POLICY IF EXISTS "Tous peuvent voir les matières" ON public.subjects;
DROP POLICY IF EXISTS "Admin/Directrice gèrent les matières" ON public.subjects;

CREATE POLICY "Tous peuvent voir les matières" 
ON public.subjects FOR SELECT 
USING (public.is_enseignant());

CREATE POLICY "Admin/Directrice gèrent les matières" 
ON public.subjects FOR ALL 
USING (public.is_directrice());

-- Attendance
DROP POLICY IF EXISTS "Enseignants gèrent présences de leurs classes" ON public.attendance;
DROP POLICY IF EXISTS "Apprenants voient leurs présences" ON public.attendance;

CREATE POLICY "Enseignants gèrent présences de leurs classes" 
ON public.attendance FOR ALL 
USING (
    public.is_directrice() OR 
    class_id IN (SELECT id FROM public.classes WHERE teacher_id = auth.uid())
);

CREATE POLICY "Apprenants voient leurs présences" 
ON public.attendance FOR SELECT 
USING (
    student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid())
);

-- Evaluations
DROP POLICY IF EXISTS "Enseignants gèrent évaluations de leurs classes" ON public.evaluations;
DROP POLICY IF EXISTS "Apprenants voient leurs évaluations" ON public.evaluations;

CREATE POLICY "Enseignants gèrent évaluations de leurs classes" 
ON public.evaluations FOR ALL 
USING (
    public.is_directrice() OR 
    teacher_id = auth.uid()
);

CREATE POLICY "Apprenants voient leurs évaluations" 
ON public.evaluations FOR SELECT 
USING (
    student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid())
);

-- Report Cards
DROP POLICY IF EXISTS "Enseignants voient bulletins de leurs classes" ON public.report_cards;
DROP POLICY IF EXISTS "Admin/Directrice gèrent les bulletins" ON public.report_cards;
DROP POLICY IF EXISTS "Apprenants voient leurs bulletins" ON public.report_cards;

CREATE POLICY "Enseignants voient bulletins de leurs classes" 
ON public.report_cards FOR SELECT 
USING (
    public.is_directrice() OR 
    class_id IN (SELECT id FROM public.classes WHERE teacher_id = auth.uid())
);

CREATE POLICY "Admin/Directrice gèrent les bulletins" 
ON public.report_cards FOR ALL 
USING (public.is_directrice());

CREATE POLICY "Apprenants voient leurs bulletins" 
ON public.report_cards FOR SELECT 
USING (
    student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid())
);

-- Report Card Subjects
DROP POLICY IF EXISTS "Accès via bulletin parent" ON public.report_card_subjects;
DROP POLICY IF EXISTS "Admin/Directrice gèrent détails bulletins" ON public.report_card_subjects;

CREATE POLICY "Accès via bulletin parent" 
ON public.report_card_subjects FOR SELECT 
USING (
    report_card_id IN (
        SELECT id FROM public.report_cards 
        WHERE 
            public.is_directrice() OR 
            class_id IN (SELECT id FROM public.classes WHERE teacher_id = auth.uid()) OR
            student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid())
    )
);

CREATE POLICY "Admin/Directrice gèrent détails bulletins" 
ON public.report_card_subjects FOR ALL 
USING (public.is_directrice());

-- Events
DROP POLICY IF EXISTS "Tous voient les événements de leurs classes" ON public.events;
DROP POLICY IF EXISTS "Enseignants créent événements pour leurs classes" ON public.events;
DROP POLICY IF EXISTS "Admin/Directrice gèrent tous les événements" ON public.events;

CREATE POLICY "Tous voient les événements de leurs classes" 
ON public.events FOR SELECT 
USING (
    public.is_directrice() OR 
    class_id IN (SELECT id FROM public.classes WHERE teacher_id = auth.uid()) OR
    class_id IN (SELECT class_id FROM public.students WHERE user_id = auth.uid())
);

CREATE POLICY "Enseignants créent événements pour leurs classes" 
ON public.events FOR INSERT 
WITH CHECK (
    public.is_directrice() OR 
    class_id IN (SELECT id FROM public.classes WHERE teacher_id = auth.uid())
);

CREATE POLICY "Admin/Directrice gèrent tous les événements" 
ON public.events FOR ALL 
USING (public.is_directrice());

-- 17. TRIGGERS (avec vérification d'existence)
-- Attendance comment validation
DROP TRIGGER IF EXISTS attendance_comment_validation ON public.attendance;
CREATE TRIGGER attendance_comment_validation
    BEFORE INSERT OR UPDATE ON public.attendance
    FOR EACH ROW
    EXECUTE FUNCTION public.validate_attendance_comment();

-- Report card average calculation
DROP TRIGGER IF EXISTS recalculate_report_average ON public.report_card_subjects;
CREATE TRIGGER recalculate_report_average
    AFTER INSERT OR UPDATE OR DELETE ON public.report_card_subjects
    FOR EACH ROW
    EXECUTE FUNCTION public.calculate_report_card_average();

-- Updated_at triggers
DROP TRIGGER IF EXISTS update_academic_calendar_updated_at ON public.academic_calendar;
CREATE TRIGGER update_academic_calendar_updated_at
    BEFORE UPDATE ON public.academic_calendar
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_classes_updated_at') THEN
        CREATE TRIGGER update_classes_updated_at
            BEFORE UPDATE ON public.classes
            FOR EACH ROW
            EXECUTE FUNCTION public.update_updated_at_column();
    END IF;
END $$;

DROP TRIGGER IF EXISTS update_students_updated_at ON public.students;
CREATE TRIGGER update_students_updated_at
    BEFORE UPDATE ON public.students
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- 18. DONNÉES INITIALES - NOMS GABONAIS
INSERT INTO public.gabonese_names (first_name, last_name, gender, region) VALUES
-- Noms masculins
('Anicet', 'MBOUMBA', 'M', 'Haut-Ogooué'),
('Bertrand', 'NDONG', 'M', 'Woleu-Ntem'),
('Christian', 'OBIANG', 'M', 'Estuaire'),
('Daniel', 'MICKALA', 'M', 'Ngounié'),
('Edgard', 'ADIAHENO', 'M', 'Ogooué-Maritime'),
('François', 'ESSONO', 'M', 'Woleu-Ntem'),
('Georges', 'MOUDOUMA', 'M', 'Ogooué-Lolo'),
('Hugues', 'NGUEMA', 'M', 'Woleu-Ntem'),
('Ignace', 'MOUSSA', 'M', 'Ogooué-Ivindo'),
('Jean-Baptiste', 'NZAMBA', 'M', 'Moyen-Ogooué'),
-- Noms féminins
('Albertine', 'MBOUMBA', 'F', 'Haut-Ogooué'),
('Brigitte', 'NDONG', 'F', 'Woleu-Ntem'),
('Christine', 'OBIANG', 'F', 'Estuaire'),
('Denise', 'MICKALA', 'F', 'Ngounié'),
('Edwige', 'ADIAHENO', 'F', 'Ogooué-Maritime'),
('Françoise', 'ESSONO', 'F', 'Woleu-Ntem'),
('Georgette', 'MOUDOUMA', 'F', 'Ogooué-Lolo'),
('Hélène', 'NGUEMA', 'F', 'Woleu-Ntem'),
('Irène', 'MOUSSA', 'F', 'Ogooué-Ivindo'),
('Jeanne', 'NZAMBA', 'F', 'Moyen-Ogooué'),
-- Noms traditionnels
('Akendeng', 'ELLA', 'M', 'Estuaire'),
('Allogho', 'ONDO', 'M', 'Woleu-Ntem'),
('Mintsa', 'MBA', 'F', 'Estuaire'),
('Nzang', 'AYONG', 'M', 'Woleu-Ntem'),
('Ovono', 'MENDAME', 'M', 'Estuaire')
ON CONFLICT DO NOTHING;

-- 19. CALENDRIER ACADÉMIQUE 2025-2026
INSERT INTO public.academic_calendar (date, is_school_day, day_type, description, academic_year) VALUES
-- Septembre 2025 - Rentrée
('2025-09-01', true, 'event', 'Rentrée scolaire 2025-2026', '2025-2026'),
('2025-09-02', true, 'normal', 'Premier jour de cours', '2025-2026'),
-- Octobre 2025
('2025-10-17', false, 'holiday', 'Fête Nationale du Gabon', '2025-2026'),
-- Décembre 2025 - Vacances
('2025-12-20', false, 'holiday', 'Début vacances de Noël', '2025-2026'),
('2025-12-25', false, 'holiday', 'Noël', '2025-2026'),
-- Janvier 2026
('2026-01-01', false, 'holiday', 'Nouvel An', '2025-2026'),
('2026-01-05', true, 'event', 'Reprise des cours', '2025-2026'),
-- Mars 2026
('2026-03-12', false, 'holiday', 'Fête de la Rénovation', '2025-2026'),
-- Avril 2026
('2026-04-17', false, 'holiday', 'Vendredi Saint', '2025-2026'),
('2026-04-20', false, 'holiday', 'Lundi de Pâques', '2025-2026'),
-- Mai 2026
('2026-05-01', false, 'holiday', 'Fête du Travail', '2025-2026'),
('2026-05-29', false, 'holiday', 'Ascension', '2025-2026'),
-- Août 2026
('2026-08-17', false, 'holiday', 'Fête de l''Indépendance', '2025-2026')
ON CONFLICT (date) DO NOTHING;

-- 20. MATIÈRES PAR NIVEAU
INSERT INTO public.subjects (code, name, level, coefficient) VALUES
-- CP (Cours Préparatoire)
('FR-CP', 'Français', 'CP', 3),
('MAT-CP', 'Mathématiques', 'CP', 3),
('EDC-CP', 'Éducation Civique', 'CP', 1),
('HG-CP', 'Histoire-Géographie', 'CP', 1),
('SVT-CP', 'Sciences', 'CP', 2),
('EPS-CP', 'Éducation Physique', 'CP', 1),
('ART-CP', 'Arts Plastiques', 'CP', 1),
-- CE1 (Cours Élémentaire 1)
('FR-CE1', 'Français', 'CE1', 3),
('MAT-CE1', 'Mathématiques', 'CE1', 3),
('EDC-CE1', 'Éducation Civique', 'CE1', 1),
('HG-CE1', 'Histoire-Géographie', 'CE1', 1),
('SVT-CE1', 'Sciences', 'CE1', 2),
('EPS-CE1', 'Éducation Physique', 'CE1', 1),
('ART-CE1', 'Arts Plastiques', 'CE1', 1),
-- CE2 (Cours Élémentaire 2)
('FR-CE2', 'Français', 'CE2', 3),
('MAT-CE2', 'Mathématiques', 'CE2', 3),
('EDC-CE2', 'Éducation Civique', 'CE2', 1),
('HG-CE2', 'Histoire-Géographie', 'CE2', 2),
('SVT-CE2', 'Sciences', 'CE2', 2),
('EPS-CE2', 'Éducation Physique', 'CE2', 1),
('ART-CE2', 'Arts Plastiques', 'CE2', 1),
-- CM1 (Cours Moyen 1)
('FR-CM1', 'Français', 'CM1', 4),
('MAT-CM1', 'Mathématiques', 'CM1', 4),
('EDC-CM1', 'Éducation Civique', 'CM1', 2),
('HG-CM1', 'Histoire-Géographie', 'CM1', 2),
('SVT-CM1', 'Sciences', 'CM1', 2),
('EPS-CM1', 'Éducation Physique', 'CM1', 1),
('ART-CM1', 'Arts Plastiques', 'CM1', 1),
-- CM2 (Cours Moyen 2)
('FR-CM2', 'Français', 'CM2', 4),
('MAT-CM2', 'Mathématiques', 'CM2', 4),
('EDC-CM2', 'Éducation Civique', 'CM2', 2),
('HG-CM2', 'Histoire-Géographie', 'CM2', 2),
('SVT-CM2', 'Sciences', 'CM2', 2),
('EPS-CM2', 'Éducation Physique', 'CM2', 1),
('ART-CM2', 'Arts Plastiques', 'CM2', 1)
ON CONFLICT (code) DO NOTHING;

-- 21. INDEX POUR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_academic_calendar_date ON public.academic_calendar(date);
CREATE INDEX IF NOT EXISTS idx_academic_calendar_year ON public.academic_calendar(academic_year);
CREATE INDEX IF NOT EXISTS idx_students_class_id ON public.students(class_id);
CREATE INDEX IF NOT EXISTS idx_students_user_id ON public.students(user_id);
CREATE INDEX IF NOT EXISTS idx_attendance_student_date ON public.attendance(student_id, date);
CREATE INDEX IF NOT EXISTS idx_evaluations_student_subject ON public.evaluations(student_id, subject_id);
CREATE INDEX IF NOT EXISTS idx_gabonese_names_gender ON public.gabonese_names(gender);
CREATE INDEX IF NOT EXISTS idx_subjects_level ON public.subjects(level);

-- 22. VÉRIFICATION FINALE
SELECT 'Architecture de base de données Tukiya créée avec succès!' as status;
