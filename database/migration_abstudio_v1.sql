-- ============================================================
-- A&B Studio — Migración Base de Datos
-- Schema: abstudio
-- Proyecto Supabase: aybstudio
-- Versión: v1 · Noviembre 2026
-- ============================================================

-- Crear el schema
CREATE SCHEMA IF NOT EXISTS abstudio;

-- Usar el schema para todas las tablas siguientes
SET search_path TO abstudio;

-- ============================================================
-- 1. PROYECTOS / PORTAFOLIO
-- ============================================================
CREATE TABLE projects (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            TEXT NOT NULL,                          -- "Mozu QR", "Fraga Luxury Web", "Nazca 3D"
    slug            TEXT NOT NULL UNIQUE,                   -- "mozu", "fraga", "nazca"
    description     TEXT,                                   -- descripción corta para la tarjeta
    full_description TEXT,                                  -- descripción larga para página detalle
    status          TEXT NOT NULL DEFAULT 'active'
                    CHECK (status IN ('active', 'in_progress', 'archived', 'draft')),
    tech_stack      TEXT[],                                 -- ["React", "Supabase", "Vercel"]
    demo_url        TEXT,                                   -- URL de la demo pública
    client_name     TEXT,                                   -- nombre del cliente (si aplica)
    client_city     TEXT,                                   -- ciudad del cliente
    thumbnail_url   TEXT,                                   -- imagen de portada
    screenshots     TEXT[],                                 -- array de URLs de capturas
    tags            TEXT[],                                 -- ["QR", "menú digital", "restaurantes"]
    is_featured     BOOLEAN NOT NULL DEFAULT FALSE,
    display_order   INT NOT NULL DEFAULT 0,
    is_published    BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 2. PLANES Y PRECIOS
-- ============================================================
CREATE TABLE plans (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id      UUID REFERENCES projects(id) ON DELETE CASCADE,
    name            TEXT NOT NULL,                          -- "Básico", "Pro", "Enterprise"
    price_pen       NUMERIC(10,2),                         -- precio en soles; NULL = precio a consultar
    billing_cycle   TEXT NOT NULL DEFAULT 'monthly'
                    CHECK (billing_cycle IN ('monthly', 'annual', 'one_time', 'custom')),
    description     TEXT,                                   -- subtítulo del plan
    features        JSONB NOT NULL DEFAULT '[]',           -- [{"text": "5 mesas", "included": true}]
    highlight_text  TEXT,                                   -- badge, ej: "Más popular"
    is_featured     BOOLEAN NOT NULL DEFAULT FALSE,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    display_order   INT NOT NULL DEFAULT 0,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 3. INFORMACIÓN DE EMPRESA (fila única, editable desde admin)
-- ============================================================
CREATE TABLE company_info (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    mission         TEXT,
    vision          TEXT,
    purpose         TEXT,                                   -- el "para qué" más profundo
    values          JSONB NOT NULL DEFAULT '[]',           -- [{"title": "Simplicidad", "description": "..."}]
    tagline         TEXT,                                   -- frase corta para el hero
    value_prop      TEXT,                                   -- propuesta de valor completa
    whatsapp_number TEXT,                                   -- número para CTA (con código país)
    instagram_url   TEXT,
    linkedin_url    TEXT,
    email_contact   TEXT,
    seo_title       TEXT,
    seo_description TEXT,
    og_image_url    TEXT,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insertar fila inicial con datos del Contexto_Empresa.md
INSERT INTO company_info (
    mission,
    vision,
    purpose,
    values,
    tagline,
    value_prop,
    whatsapp_number
) VALUES (
    'Ser una empresa peruana que impulse la transformación digital de las pymes a través de herramientas tecnológicas simples, accesibles y con soporte cercano, permitiéndoles ordenarse, crecer y dedicar su tiempo a lo que mejor saben hacer: atender y vender.',
    'Ser reconocida como una empresa líder en el mercado latinoamericano en productos digitales para pymes, impulsando la transformación digital a través de herramientas simples, accesibles y con soporte cercano.',
    'Que la tecnología deje de ser un lujo o una amenaza para el pequeño comerciante y se convierta en su aliada diaria.',
    '[
        {"order": 1, "title": "Simplicidad", "description": "Si un dueño sin conocimientos técnicos no lo entiende en minutos, no está terminado."},
        {"order": 2, "title": "Cercanía", "description": "Soporte por WhatsApp, trato humano, respuesta rápida. Conocemos el negocio del cliente."},
        {"order": 3, "title": "Confianza", "description": "Datos seguros, respaldos, precios claros y accesibles, promesas que cumplimos."},
        {"order": 4, "title": "Honestidad", "description": "Decimos lo que es verdad, aunque no sea lo que el cliente quiere escuchar."},
        {"order": 5, "title": "Practicidad", "description": "MVP primero, lanzar rápido, mejorar con feedback real. Sin sobrediseño."},
        {"order": 6, "title": "Calidad con sentido", "description": "Cuidamos lo que el cliente ve y usa todos los días; no gastamos en lo que no mueve resultados."},
        {"order": 7, "title": "Disciplina y constancia", "description": "Trabajar en equipo de forma diaria y constante, sin excusas, para lograr nuestros objetivos."}
    ]'::JSONB,
    'Software simple para negocios peruanos',
    'Herramientas digitales que se usan desde el celular, sin complicaciones, a un precio que cualquier negocio puede pagar, con alguien real que te ayuda cuando lo necesitas.',
    '+51999999999'
);

-- ============================================================
-- 4. EQUIPO
-- ============================================================
CREATE TABLE team_members (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            TEXT NOT NULL,
    role            TEXT NOT NULL,                          -- "Fundador & CEO", "Lead Designer"
    area            TEXT,                                   -- "Diseño", "Backend", "Marketing"
    description     TEXT,
    avatar_url      TEXT,
    display_order   INT NOT NULL DEFAULT 0,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 5. LEADS / CRM BÁSICO
-- ============================================================
CREATE TABLE leads (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name           TEXT NOT NULL,
    business_name       TEXT,
    city                TEXT,
    country             TEXT NOT NULL DEFAULT 'PE',
    channel             TEXT NOT NULL DEFAULT 'whatsapp'
                        CHECK (channel IN ('whatsapp', 'instagram', 'web_form', 'referral', 'other')),
    service_interest    TEXT,                               -- "Mozu QR", "Web landing", etc.
    message             TEXT,                               -- mensaje original
    estimated_value_pen NUMERIC(10,2),                     -- valor estimado del contrato en soles
    status              TEXT NOT NULL DEFAULT 'new'
                        CHECK (status IN ('new', 'contacted', 'proposal_sent', 'won', 'lost', 'not_interested')),
    notes               TEXT,
    assigned_to         TEXT,                               -- nombre del agente/SDR asignado
    contacted_at        TIMESTAMPTZ,
    closed_at           TIMESTAMPTZ,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 6. PIPELINE SDR
-- ============================================================
CREATE TABLE pipeline_accounts (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sdr_name            TEXT NOT NULL,                      -- "Sara", "Silvia", "Sol"
    sdr_segment         TEXT NOT NULL,                      -- "peru_redesign", "peru_new", "latam"
    company_name        TEXT NOT NULL,
    city                TEXT,
    country             TEXT NOT NULL DEFAULT 'PE',
    current_web_url     TEXT,                               -- web actual (si tiene)
    has_web             BOOLEAN NOT NULL DEFAULT FALSE,
    pain_point          TEXT,                               -- dolor detectado
    proposal_type       TEXT,                               -- "Rediseño web", "Nueva web", "Mozu QR", etc.
    estimated_value     NUMERIC(10,2),
    currency            TEXT NOT NULL DEFAULT 'PEN'
                        CHECK (currency IN ('PEN', 'USD')),
    status              TEXT NOT NULL DEFAULT 'identified'
                        CHECK (status IN (
                            'identified',    -- identificada, sin contactar
                            'contacted',     -- primer contacto hecho
                            'interested',    -- respondió positivamente
                            'proposal',      -- propuesta enviada
                            'negotiation',   -- en negociación
                            'won',           -- cliente cerrado
                            'lost',          -- perdido
                            'transferred'    -- transferido a otra SDR
                        )),
    notes               TEXT,
    next_action         TEXT,
    next_action_date    DATE,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 7. CONFIGURACIÓN DEL SITIO
-- ============================================================
CREATE TABLE site_config (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key             TEXT NOT NULL UNIQUE,                   -- "maintenance_mode", "logo_url", etc.
    value           TEXT,
    description     TEXT,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Valores iniciales de configuración
INSERT INTO site_config (key, value, description) VALUES
    ('maintenance_mode', 'false', 'Activa banner de mantenimiento en el sitio público'),
    ('logo_light_url', '/assets/brand/logo-light.png', 'Logo para fondos oscuros'),
    ('logo_dark_url', '/assets/brand/logo-dark.png', 'Logo para fondos claros'),
    ('primary_color', '#10B981', 'Color primario (emerald-500)'),
    ('accent_color', '#059669', 'Color de acento'),
    ('facebook_url', '', 'URL página de Facebook'),
    ('instagram_url', '', 'URL perfil de Instagram'),
    ('linkedin_url', '', 'URL perfil de LinkedIn');

-- ============================================================
-- TRIGGERS: actualizar updated_at automáticamente
-- ============================================================
CREATE OR REPLACE FUNCTION abstudio.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_projects_updated_at
    BEFORE UPDATE ON projects
    FOR EACH ROW EXECUTE FUNCTION abstudio.update_updated_at();

CREATE TRIGGER trg_plans_updated_at
    BEFORE UPDATE ON plans
    FOR EACH ROW EXECUTE FUNCTION abstudio.update_updated_at();

CREATE TRIGGER trg_leads_updated_at
    BEFORE UPDATE ON leads
    FOR EACH ROW EXECUTE FUNCTION abstudio.update_updated_at();

CREATE TRIGGER trg_pipeline_updated_at
    BEFORE UPDATE ON pipeline_accounts
    FOR EACH ROW EXECUTE FUNCTION abstudio.update_updated_at();

-- ============================================================
-- ÍNDICES útiles
-- ============================================================
CREATE INDEX idx_projects_slug ON projects(slug);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_published ON projects(is_published);
CREATE INDEX idx_plans_project ON plans(project_id);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_created ON leads(created_at DESC);
CREATE INDEX idx_pipeline_sdr ON pipeline_accounts(sdr_name);
CREATE INDEX idx_pipeline_status ON pipeline_accounts(status);

-- ============================================================
-- RLS (Row Level Security) — para el admin panel
-- Solo usuarios autenticados pueden leer/escribir
-- El sitio público usa una clave anon con políticas de solo lectura
-- ============================================================
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE pipeline_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_config ENABLE ROW LEVEL SECURITY;

-- Lectura pública: proyectos publicados, planes activos, info empresa, equipo activo
CREATE POLICY "public_read_projects" ON projects
    FOR SELECT USING (is_published = TRUE AND status = 'active');

CREATE POLICY "public_read_plans" ON plans
    FOR SELECT USING (is_active = TRUE);

CREATE POLICY "public_read_company" ON company_info
    FOR SELECT USING (TRUE);

CREATE POLICY "public_read_team" ON team_members
    FOR SELECT USING (is_active = TRUE);

CREATE POLICY "public_read_config" ON site_config
    FOR SELECT USING (TRUE);

-- Leads: solo insertar desde el sitio público (formulario de contacto)
CREATE POLICY "public_insert_leads" ON leads
    FOR INSERT WITH CHECK (TRUE);

-- Admin: acceso total para usuarios autenticados
CREATE POLICY "admin_all_projects" ON projects
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "admin_all_plans" ON plans
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "admin_all_company" ON company_info
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "admin_all_team" ON team_members
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "admin_all_leads" ON leads
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "admin_all_pipeline" ON pipeline_accounts
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "admin_all_config" ON site_config
    FOR ALL USING (auth.role() = 'authenticated');

-- ============================================================
-- DATOS SEMILLA — Proyectos iniciales
-- ============================================================
INSERT INTO projects (name, slug, description, tech_stack, status, is_published, is_featured, display_order, tags) VALUES
(
    'Mozu QR',
    'mozu',
    'Menú QR dinámico para restaurantes y cafeterías. Actualiza tu carta en tiempo real sin cambiar el QR.',
    ARRAY['React', 'Supabase', 'Vercel', 'QR Code'],
    'active',
    TRUE,
    TRUE,
    1,
    ARRAY['QR', 'menú digital', 'restaurantes', 'cafeterías']
),
(
    'Fraga Luxury Web',
    'fraga',
    'Sitio web de lujo para Fraga Fragancias. Presencia digital premium con catálogo de productos.',
    ARRAY['HTML', 'CSS', 'JavaScript', 'Vercel'],
    'active',
    TRUE,
    FALSE,
    2,
    ARRAY['web', 'ecommerce', 'fragancias', 'lujo']
),
(
    'Nazca 3D',
    'nazca',
    'Sitio corporativo con experiencia 3D para empresa de ingeniería. Showcasing de proyectos con Three.js.',
    ARRAY['React', 'Three.js', 'Vercel', '3D'],
    'active',
    TRUE,
    FALSE,
    3,
    ARRAY['3D', 'ingeniería', 'corporativo', 'Three.js']
);

-- ============================================================
-- FIN DE MIGRACIÓN Run
-- ============================================================
