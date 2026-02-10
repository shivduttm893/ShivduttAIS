import React from 'react';

export const Icons = {
    Edit: () => (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
    ),
    Info: () => (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
    ),
    Close: () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    ),
    Home: () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
    ),
    Mail: () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
    ),
    Help: () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
    ),
    Search: () => (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
    ),
    Menu: () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
    ),
    Globe: () => (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
    ),
    Sort: () => (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="7 15 12 20 17 15"></polyline><polyline points="7 9 12 4 17 9"></polyline></svg>
    ),
    Clear: () => (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    )
};

export type Language = 'en' | 'fr' | 'es';

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    page_title_label: "Topic Profile Page",
    pse_spoc_label: "PSE SPOC",
    spoc_tooltip: "Regional coordination contact person.",
    section_1_title: "I. Update PSE Division Information",
    section_2_title: "II. Update PSE Project Information",
    field_overview: "Private Sector Overview",
    field_overview_tooltip: "Regional economic landscape assessment.",
    field_results: "Additional results enabled by the private sector",
    field_results_tooltip: "Achievements and partnership figures.",
    field_activities: "Planned PSE Activities",
    field_activities_tooltip: "Strategic operational roadmap.",
    next_step_btn: ">> Next: Update Project Information (3 Projects)",
    sidebar_title: "Project Support",
    system_homepage: "System Homepage",
    switch_lang: "Switch Language",
    modified_by: "Topic profile modified",
    by: "by",
    footer_copy: "© 2026 Region Alpha Portal – Engagement with the Private Sector.",
    legal: "Legal",
    responsible: "Responsible for this page is:",
    last_modified: "Last modified:",
    save: "Save",
    cancel: "Cancel",
    ok: "OK",
    select_contact: "Select Contact",
    showing: "Showing",
    of: "of",
    contacts: "Contacts",
    search_all: "Search All",
    search_name: "Search Name",
    initials: "Initials",
    institution: "Institution",
    division: "Division",
    add_new_contact: "Add New Contact",
    create_contact: "Create Contact",
    create_or_select: "Create or select contact",
    enter_name_placeholder: "Enter name/email here....",
    copy_to: "Copy to Annex2 2025",
    words: "Words",
    hist_annex_desc: "Private Sector overview (which private sector actors are relevant in terms of the envisaged outcomes of our projects?), our specific demand for private sector engagement (what specifically do we need / want from private sector actors?), strategic potential for additional results (what has the private sector to offer?).",
    no_results: "No results found for your search.",
    edit_title: "Edit Page Title",
    info_content: "Information Content"
  },
  fr: {
    page_title_label: "Page de profil du sujet",
    pse_spoc_label: "PSE SPOC",
    spoc_tooltip: "Personne de contact pour la coordination régionale.",
    section_1_title: "I. Mettre à jour les informations de la division PSE",
    section_2_title: "II. Mettre à jour les informations du projet PSE",
    field_overview: "Aperçu du secteur privé",
    field_overview_tooltip: "Évaluation du paysage économique régional.",
    field_results: "Résultats additionnels permis par le secteur privé",
    field_results_tooltip: "Réalisations et chiffres des partenariats.",
    field_activities: "Activités PSE prévues",
    field_activities_tooltip: "Feuille de route opérationnelle stratégique.",
    next_step_btn: ">> Suivant : Mettre à jour les informations sur le projet (3 projets)",
    sidebar_title: "Soutien au projet",
    system_homepage: "Accueil du système",
    switch_lang: "Changer de langue",
    modified_by: "Profil du sujet modifié le",
    by: "par",
    footer_copy: "© 2026 Region Alpha Portal – Engagement avec le secteur privé.",
    legal: "Mentions légales",
    responsible: "Le responsable de cette page est :",
    last_modified: "Dernière modification :",
    save: "Enregistrer",
    cancel: "Annuler",
    ok: "OK",
    select_contact: "Sélectionner un contact",
    showing: "Affichage de",
    of: "sur",
    contacts: "contacts",
    search_all: "Rechercher tout",
    search_name: "Rechercher un nom",
    initials: "Initiales",
    institution: "Institution",
    division: "Division",
    add_new_contact: "Ajouter un nouveau contact",
    create_contact: "Créer un contact",
    create_or_select: "Créer ou sélectionner un contact",
    enter_name_placeholder: "Entrez le nom/email ici....",
    copy_to: "Copier vers l'Annex2 2025",
    words: "Mots",
    hist_annex_desc: "Aperçu du secteur privé (quels acteurs du secteur privé sont pertinents au regard des résultats escomptés de nos projets ?), notre demande spécifique d'engagement du secteur privé (qu'attendons-nous spécifiquement des acteurs du secteur privé ?), potentiel stratégique pour des résultats supplémentaires (qu'est-ce que le secteur privé a à offrir ?).",
    no_results: "Aucun résultat trouvé pour votre recherche.",
    edit_title: "Modifier le titre de la page",
    info_content: "Contenu de l'information"
  },
  es: {
    page_title_label: "Página de perfil del tema",
    pse_spoc_label: "PSE SPOC",
    spoc_tooltip: "Persona de contacto para la coordinación regional.",
    section_1_title: "I. Actualizar la información de la división PSE",
    section_2_title: "II. Actualizar la información del proyecto PSE",
    field_overview: "Descripción del sector privado",
    field_overview_tooltip: "Evaluación del panorama económico regional.",
    field_results: "Resultados adicionales facilitados por el sector privado",
    field_results_tooltip: "Logros y cifras de las asociaciones.",
    field_activities: "Actividades de PSE planificadas",
    field_activities_tooltip: "Hoja de ruta operativa estratégica.",
    next_step_btn: ">> Siguiente: Actualizar la información del proyecto (3 proyectos)",
    sidebar_title: "Soporte al proyecto",
    system_homepage: "Página principal del sistema",
    switch_lang: "Cambiar idioma",
    modified_by: "Perfil del tema modificado el",
    by: "por",
    footer_copy: "© 2026 Region Alpha Portal – Compromiso con el sector privado.",
    legal: "Legal",
    responsible: "El responsable de esta página es:",
    last_modified: "Última modificación:",
    save: "Guardar",
    cancel: "Cancelar",
    ok: "Aceptar",
    select_contact: "Seleccionar contacto",
    showing: "Mostrando",
    of: "de",
    contacts: "contactos",
    search_all: "Buscar todo",
    search_name: "Buscar nombre",
    initials: "Iniciales",
    institution: "Institución",
    division: "División",
    add_new_contact: "Añadir nuevo contacto",
    create_contact: "Crear contacto",
    create_or_select: "Crear o seleccionar contacto",
    enter_name_placeholder: "Ingrese nombre/correo aquí....",
    copy_to: "Copiar al Anexo2 2025",
    words: "Palabras",
    hist_annex_desc: "Descripción general del sector privado (¿qué actores del sector privado son relevantes en términos de los resultados previstos de nuestros proyectos?), nuestra demanda específica de participación del sector privado (¿qué necesitamos/queremos específicamente de los actores del sector privado?), potencial estratégico para resultados adicionales (¿qué tiene que ofrecer el sector privado?).",
    no_results: "No se encontraron resultados para su búsqueda.",
    edit_title: "Editar título de la página",
    info_content: "Contenido de información"
  }
};

export interface Contact {
  id: string;
  name: string;
  initials: string;
  institution: string;
  division: string;
}

export const DUMMY_CONTACTS: Contact[] = [
  { id: '1', name: 'User Four (U-004)', initials: 'U-004', institution: 'Org Alpha', division: 'Location Alpha (Region Beta)' },
  { id: '2', name: 'User Five (U-005)', initials: 'U-005', institution: 'Org Beta', division: 'Location Gamma (Region Delta)' },
  { id: '3', name: 'User Six (U-006)', initials: 'U-006', institution: 'Org Alpha', division: 'Location Delta (Region Alpha)' },
  { id: '4', name: 'User Seven (U-007)', initials: 'U-007', institution: 'Org Gamma', division: 'Location Zeta (Region Gamma)' },
  { id: '5', name: 'User Eight (U-008)', initials: 'U-008', institution: 'Org Delta', division: 'Location Epsilon (Region Epsilon)' },
  { id: '6', name: 'User Nine (U-009)', initials: 'U-009', institution: 'Org Alpha', division: 'Location Iota (Region Zeta)' },
  { id: '7', name: 'User Ten (U-010)', initials: 'U-010', institution: 'Org Alpha', division: 'Location Kappa (Region Eta)' },
  { id: '8', name: 'User Eleven (U-011)', initials: 'U-011', institution: 'Org Beta', division: 'Location Lambda (Region Theta)' },
  { id: '9', name: 'User Twelve (U-012)', initials: 'U-012', institution: 'Org Gamma', division: 'Location Mu (Region Iota)' },
  { id: '10', name: 'User Thirteen (U-013)', initials: 'U-013', institution: 'Org Delta', division: 'Location Nu (Region Kappa)' },
  { id: '11', name: 'User Fourteen (U-014)', initials: 'U-014', institution: 'Org Epsilon', division: 'Location Xi (Region Lambda)' },
  { id: '12', name: 'User Fifteen (U-015)', initials: 'U-015', institution: 'Org Zeta', division: 'Location Omicron (Region Mu)' },
  { id: '13', name: 'User Sixteen (U-016)', initials: 'U-016', institution: 'Org Eta', division: 'Location Pi (Region Nu)' },
  { id: '14', name: 'User Seventeen (U-017)', initials: 'U-017', institution: 'Org Theta', division: 'Location Rho (Region Xi)' },
  { id: '15', name: 'User Eighteen (U-018)', initials: 'U-018', institution: 'Org Iota', division: 'Location Sigma (Region Omicron)' },
];

export const HISTORICAL_ANNEXES: Record<string, Record<string, string>> = {
  privateSectorOverview: {
    '2020': "In 2020, Region Alpha focused on resilience amid initial global challenges. Growth was estimated at 3.2%. Local companies in Location A showed early adaptation signs.",
    '2021': "By 2021, the Private Sector in Region Alpha saw a rebound with 4.5% growth. Strategic potential in Location B was highlighted for energy transition projects.",
    '2022': "The 2022 period was marked by digitalization. Over 150 MPMEs in Location C adopted new tech platforms under Project X guidance.",
    '2023': "In 2023, growth reached 5.0%. Inflation was a concern but remained within the 3.5% reference threshold for the Region Alpha economic union.",
    '2024': "The 2024 annex reports a stable economic climate in Location A with 5.1% growth. Partnerships with 45 regional councils were formalized."
  },
  additionalResults: {
    '2020': "Project X results: 50 projects funded, totaling Region Alpha Currency 10M.",
    '2021': "Project X results: 120 projects funded. Partnership with 10 companies established.",
    '2022': "Project X results: 180 projects funded. 40% female participation achieved.",
    '2023': "Project X results: 230 projects funded. Vocational training dual-system implemented.",
    '2024': "Project X results: 270 projects funded. Strategic operations scaled to Region Beta."
  },
  plannedActivities: {
    '2020': "Initial roadmap: Structuring initiatives and defining the Private Sector Engagement strategy.",
    '2021': "Enhancing outreach: Focused on integrating SMEs into regional value chains.",
    '2022': "Competence Center launch: Providing strategic support for Location A projects.",
    '2023': "Diversification: Exploring new programs in the renewable energy sector.",
    '2024': "Scaling: Replicating successful dual-training models across the Region Alpha."
  }
};

export const INITIAL_DATA = {
    title: "Project Alpha 2025: General Information - Region Alpha, Location B",
    pseSpoc: "User One",
    privateSectorOverview: "The economic prospects for the current year confirm a certain resilience. According to estimates from Org Alpha, growth is expected to reach 5.2%, while the poverty rate would remain globally stable, with a slight projected decrease to 36.4%. However, these performances remain fragile due to a difficult economic context. Inflation, in particular, continues to exceed the reference threshold of 3% set by Region Alpha economic union.",
    additionalResults: "As part of Project X, the initiative has enabled 273 project carriers (including 100 women, 170 men, and 3 MPMEs) to benefit from funding for a significant total amount. Within the framework of professional skills development, partnership agreements have been established between three regional councils, 55 companies, and Program Alpha. These agreements aim to implement and finance dual training.",
    plannedActivities: "• Efforts to structure and document business initiatives will be strengthened;\n• Furthermore, a more in-depth and better-structured prospecting approach will be conducted to integrate private sector engagement in the new programs under preparation;\n• In this perspective, the competence center dedicated to engagement with the private sector will be mobilized. Its support will focus on both the strategic and operational dimensions.",
    history: [
        { id: '1', date: '12/02/2026 03:11', user: 'User One' },
        { id: '2', date: '11/02/2026 14:45', user: 'User Two' },
        { id: '3', date: '10/02/2026 09:20', user: 'User One' },
        { id: '4', date: '09/02/2026 17:05', user: 'User Three' }
    ]
};
