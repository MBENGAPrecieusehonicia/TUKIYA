-- Création de la table roles pour gérer les rôles utilisateur de manière centralisée
CREATE TABLE IF NOT EXISTS public.roles (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    display_name TEXT NOT NULL,
    description TEXT,
    permissions JSONB DEFAULT '[]'::jsonb,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Insertion des rôles par défaut du système éducatif gabonais
INSERT INTO public.roles (name, display_name, description, permissions) VALUES
('admin', 'Administrateur', 'Administrateur système avec tous les droits', '["manage_users", "manage_classes", "manage_students", "manage_teachers", "manage_evaluations", "manage_attendance", "generate_reports", "manage_system"]'::jsonb),
('directrice', 'Directrice', 'Directrice de l''établissement avec droits de gestion', '["manage_classes", "manage_students", "manage_teachers", "view_evaluations", "manage_attendance", "generate_reports", "manage_events"]'::jsonb),
('enseignant', 'Enseignant', 'Enseignant avec droits sur ses classes', '["view_students", "manage_evaluations", "manage_attendance", "view_reports", "manage_events"]'::jsonb),
('apprenant', 'Apprenant', 'Élève avec droits de consultation', '["view_own_evaluations", "view_own_attendance", "view_own_reports"]'::jsonb);

-- Ajout d'une contrainte de clé étrangère sur la table profiles pour référencer les rôles
ALTER TABLE public.profiles 
ADD CONSTRAINT fk_profiles_role 
FOREIGN KEY (role) REFERENCES public.roles(name) 
ON UPDATE CASCADE ON DELETE RESTRICT;

-- Création d'un index sur la colonne name pour optimiser les requêtes
CREATE INDEX IF NOT EXISTS idx_roles_name ON public.roles(name);
CREATE INDEX IF NOT EXISTS idx_roles_active ON public.roles(is_active);

-- Activation de RLS (Row Level Security) sur la table roles
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;

-- Politique RLS : seuls les admins peuvent modifier les rôles
CREATE POLICY "Admins can manage roles" ON public.roles
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE profiles.id = auth.uid() 
            AND profiles.role = 'admin'
        )
    );

-- Politique RLS : tous les utilisateurs authentifiés peuvent lire les rôles
CREATE POLICY "Authenticated users can view roles" ON public.roles
    FOR SELECT USING (auth.role() = 'authenticated');

-- Fonction pour mettre à jour automatiquement updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger pour mettre à jour automatiquement updated_at sur la table roles
CREATE TRIGGER update_roles_updated_at 
    BEFORE UPDATE ON public.roles 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
