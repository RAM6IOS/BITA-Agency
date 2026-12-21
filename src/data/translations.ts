export type Language = 'en' | 'fr' | 'ar';

export type ServiceId =
  | 'web-mobile'
  | 'ecommerce'
  | 'management'
  | 'saas'
  | 'automation';

export interface ApproachStep {
  phase: string;
  index: string;
  title: string;
  desc: string;
  deliverables: string[];
}

export interface TranslationContent {
  nav_home: string;
  nav_about: string;
  nav_services: string;
  nav_approach: string;
  nav_contact: string;
  nav_cta: string;
  menu_open: string;
  menu_close: string;

  hero_tag: string;
  hero_title: string;
  hero_desc: string;
  hero_cta_primary: string;
  hero_cta_secondary: string;

  diag_header: string;
  diag_badge: string;
  diag_node_1_title: string;
  diag_node_1_sub: string;
  diag_node_2_title: string;
  diag_node_2_sub: string;
  diag_node_3_title: string;
  diag_node_4_title: string;

  about_eyebrow: string;
  about_title: string;
  about_desc: string;
  about_p1_title: string;
  about_p1_desc: string;
  about_p2_title: string;
  about_p2_desc: string;
  about_p3_title: string;
  about_p3_desc: string;
  about_p4_title: string;
  about_p4_desc: string;

  services_eyebrow: string;
  services_title: string;
  services_link: string;
  services_select_cta: string;
  srv_1_title: string;
  srv_1_desc: string;
  srv_1_row_1: string;
  srv_1_row_2: string;
  srv_1_row_3: string;
  srv_2_title: string;
  srv_2_desc: string;
  srv_3_title: string;
  srv_3_desc: string;
  srv_4_title: string;
  srv_4_desc: string;
  srv_4_row_1: string;
  srv_4_row_2: string;
  srv_5_title: string;
  srv_5_desc: string;

  approach_eyebrow: string;
  approach_title: string;
  approach_hint: string;
  approach_deliverables_label: string;
  steps: ApproachStep[];

  why_eyebrow: string;
  why_title: string;
  why_desc: string;
  why_items: string[];

  contact_eyebrow: string;
  contact_title: string;
  contact_desc: string;
  contact_social_label: string;
  contact_location: string;
  form_name: string;
  form_name_ph: string;
  form_company: string;
  form_company_ph: string;
  form_contact: string;
  form_contact_ph: string;
  form_service: string;
  form_desc: string;
  form_desc_ph: string;
  form_submit: string;
  form_error_contact: string;
  form_error_desc: string;
  form_success_title: string;
  form_success_desc: string;
  form_reset: string;
  form_saved_label: string;
  form_saved_clear: string;

  footer_tagline: string;
  footer_desc: string;
  footer_nav_title: string;
  footer_srv_title: string;
  footer_social_title: string;
  footer_copy: string;
  footer_location: string;
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    nav_home: 'Home',
    nav_about: 'About',
    nav_services: 'Services',
    nav_approach: 'Our Approach',
    nav_contact: 'Contact',
    nav_cta: "Let's Discuss Your Project",
    menu_open: 'Open menu',
    menu_close: 'Close menu',

    hero_tag: 'BITA Agency · Digital Solutions',
    hero_title: 'Digital Solutions. Built with Precision.',
    hero_desc:
      'We design and develop digital solutions that help businesses improve their operations, organize their workflows, and build better digital experiences.',
    hero_cta_primary: 'Discuss Your Project',
    hero_cta_secondary: 'Explore Our Services',

    diag_header: 'System Architecture · BITA',
    diag_badge: 'Algeria · Production',
    diag_node_1_title: 'Business Operations',
    diag_node_1_sub: 'Requests, Tasks & Internal Logic',
    diag_node_2_title: 'Digital Product Core',
    diag_node_2_sub: 'Web, Mobile & SaaS Interfaces',
    diag_node_3_title: 'E-commerce',
    diag_node_4_title: 'Automation',

    about_eyebrow: 'About BITA Agency',
    about_title: 'Digital Thinking. Practical Solutions.',
    about_desc:
      'BITA Agency is a digital solutions agency based in Algeria. We help businesses transform their ideas and operational requirements into structured, reliable digital products that work in the real world.',
    about_p1_title: 'Understanding Real Business Needs',
    about_p1_desc:
      'We start from your operational reality, constraints, and commercial goals before writing a single line of code.',
    about_p2_title: 'Designing Practical Solutions',
    about_p2_desc:
      'Clear interfaces and structured workflows built for daily adoption by your teams and customers.',
    about_p3_title: 'Building Reliable Digital Products',
    about_p3_desc:
      'Engineered for stability, maintainability, and long-term performance across web and mobile.',
    about_p4_title: 'Improving Business Operations',
    about_p4_desc:
      'Replacing fragmented manual processes with cohesive systems that save time and reduce errors.',

    services_eyebrow: 'Services',
    services_title: 'Structured Capabilities for Modern Businesses.',
    services_link: 'Request a project scope',
    services_select_cta: 'Discuss this service',
    srv_1_title: 'Custom Web & Mobile Applications',
    srv_1_desc:
      'Web and mobile applications designed around specific business requirements.',
    srv_1_row_1: 'Responsive Web Apps',
    srv_1_row_2: 'iOS & Android Mobile',
    srv_1_row_3: 'Custom Business Logic',
    srv_2_title: 'E-commerce Solutions',
    srv_2_desc:
      'Online stores and e-commerce platforms designed to support product management, orders, and business growth.',
    srv_3_title: 'Business Management Software',
    srv_3_desc:
      'Custom systems to organize operations, customers, requests, tasks, documents, and internal workflows.',
    srv_4_title: 'SaaS & Digital Platforms',
    srv_4_desc:
      'Scalable digital platforms designed to provide structured services and digital experiences.',
    srv_4_row_1: 'Multi-Tenant Core',
    srv_4_row_2: 'Role & Access Control',
    srv_5_title: 'Automation & Integrations',
    srv_5_desc:
      'Connecting systems and automating repetitive processes to improve operational efficiency.',

    approach_eyebrow: 'Our Approach',
    approach_title: 'From Business Needs to Digital Solutions.',
    approach_hint: 'Select a phase to inspect deliverables.',
    approach_deliverables_label: 'Key outputs',
    steps: [
      {
        phase: 'Phase 01',
        index: '01',
        title: 'Understand',
        desc: 'Discover the business, its needs, and its challenges.',
        deliverables: [
          'Stakeholder discovery interviews',
          'Current workflow & bottleneck audit',
          'Operational goals & priorities map',
        ],
      },
      {
        phase: 'Phase 02',
        index: '02',
        title: 'Define',
        desc: 'Identify the right solution and define its scope.',
        deliverables: [
          'Functional specification & user flows',
          'System architecture & data structure',
          'Clear delivery milestones & timeline',
        ],
      },
      {
        phase: 'Phase 03',
        index: '03',
        title: 'Build',
        desc: 'Design and develop the solution.',
        deliverables: [
          'Interactive UI/UX prototypes',
          'Production web, mobile, or API engineering',
          'Quality assurance & staging reviews',
        ],
      },
      {
        phase: 'Phase 04',
        index: '04',
        title: 'Improve',
        desc: 'Test, refine, and evolve the product.',
        deliverables: [
          'Production deployment & onboarding',
          'Real-usage feedback & refinement cycles',
          'Long-term support & feature evolution',
        ],
      },
    ],

    why_eyebrow: 'Why BITA',
    why_title: 'Working Principles Built on Clarity.',
    why_desc:
      'Every engagement is guided by discipline, transparent communication, and technical rigor.',
    why_items: [
      'Practical Thinking',
      'Purposeful Design',
      'Technical Precision',
      'Reliable Development',
      'Business-Oriented Solutions',
    ],

    contact_eyebrow: 'Contact',
    contact_title: "Let's Build Something Meaningful.",
    contact_desc:
      "Tell us about your business, your challenges, or the digital solution you're looking for.",
    contact_social_label: 'Official Channels',
    contact_location: 'Based in Algeria · Working with teams locally & internationally',
    form_name: 'Full Name',
    form_name_ph: 'Amine Benali',
    form_company: 'Company / Business Name',
    form_company_ph: 'Atlas Logistics SARL',
    form_contact: 'Email or Phone Number',
    form_contact_ph: 'contact@company.dz',
    form_service: 'Service of Interest',
    form_desc: 'Project Description',
    form_desc_ph:
      'Briefly describe your operational goals, current workflow, and timeline...',
    form_submit: 'Send Your Request',
    form_error_contact: 'Please enter a valid email address or phone number.',
    form_error_desc: 'Please provide at least 15 characters describing your project.',
    form_success_title: 'Request received.',
    form_success_desc:
      'Your inquiry has been saved locally in this preview. Reach us directly on Instagram or Facebook for an immediate response.',
    form_reset: 'Send another request',
    form_saved_label: 'Recent inquiry saved',
    form_saved_clear: 'Dismiss',

    footer_tagline: 'BITA Agency — Digital Solutions.',
    footer_desc:
      'A digital solutions agency based in Algeria, building practical software, platforms, and automated workflows with precision.',
    footer_nav_title: 'Navigation',
    footer_srv_title: 'Services',
    footer_social_title: 'Social',
    footer_copy: '© 2026 BITA Agency. All rights reserved.',
    footer_location: 'Algeria · Digital Precision',
  },
  fr: {
    nav_home: 'Accueil',
    nav_about: 'À propos',
    nav_services: 'Services',
    nav_approach: 'Notre Approche',
    nav_contact: 'Contact',
    nav_cta: 'Discutons de Votre Projet',
    menu_open: 'Ouvrir le menu',
    menu_close: 'Fermer le menu',

    hero_tag: 'BITA Agency · Solutions Digitales',
    hero_title: 'Solutions Digitales. Conçues avec Précision.',
    hero_desc:
      'Nous concevons et développons des solutions digitales qui aident les entreprises à améliorer leurs opérations, structurer leurs flux de travail et offrir de meilleures expériences numériques.',
    hero_cta_primary: 'Discuter de Votre Projet',
    hero_cta_secondary: 'Explorer Nos Services',

    diag_header: 'Architecture Système · BITA',
    diag_badge: 'Algérie · Production',
    diag_node_1_title: 'Opérations Métier',
    diag_node_1_sub: 'Demandes, Tâches & Logique Interne',
    diag_node_2_title: 'Cœur Produit Digital',
    diag_node_2_sub: 'Interfaces Web, Mobile & SaaS',
    diag_node_3_title: 'E-commerce',
    diag_node_4_title: 'Automatisation',

    about_eyebrow: 'À propos de BITA Agency',
    about_title: 'Réflexion Digitale. Solutions Pratiques.',
    about_desc:
      "BITA Agency est une agence de solutions digitales basée en Algérie. Nous accompagnons les entreprises pour transformer leurs idées et besoins opérationnels en produits numériques fiables.",
    about_p1_title: 'Comprendre les Besoins Réels',
    about_p1_desc:
      "Nous partons de votre réalité opérationnelle, de vos contraintes et de vos objectifs avant d'écrire la moindre ligne de code.",
    about_p2_title: 'Concevoir des Solutions Pratiques',
    about_p2_desc:
      'Des interfaces claires et des flux structurés pensés pour une adoption quotidienne par vos équipes et clients.',
    about_p3_title: 'Développer des Produits Fiables',
    about_p3_desc:
      'Conçus pour la stabilité, la maintenabilité et la performance durable sur le web et le mobile.',
    about_p4_title: 'Améliorer les Opérations',
    about_p4_desc:
      'Remplacer les processus manuels fragmentés par des systèmes unifiés qui font gagner du temps.',

    services_eyebrow: 'Services',
    services_title: 'Des Capacités Structurées pour les Entreprises.',
    services_link: 'Demander un cadrage',
    services_select_cta: 'Discuter de ce service',
    srv_1_title: 'Applications Web & Mobile sur Mesure',
    srv_1_desc:
      'Applications web et mobiles conçues autour de vos exigences métier spécifiques.',
    srv_1_row_1: 'Applications Web Réactives',
    srv_1_row_2: 'Mobile iOS & Android',
    srv_1_row_3: 'Logique Métier sur Mesure',
    srv_2_title: 'Solutions E-commerce',
    srv_2_desc:
      'Boutiques en ligne et plateformes e-commerce conçues pour gérer vos produits, commandes et croissance.',
    srv_3_title: "Logiciels de Gestion d'Entreprise",
    srv_3_desc:
      'Systèmes sur mesure pour organiser opérations, clients, demandes, tâches, documents et flux internes.',
    srv_4_title: 'SaaS & Plateformes Digitales',
    srv_4_desc:
      'Plateformes digitales évolutives conçues pour offrir des services structurés et des expériences numériques.',
    srv_4_row_1: 'Architecture Multi-Locataire',
    srv_4_row_2: 'Rôles & Contrôle d’Accès',
    srv_5_title: 'Automatisation & Intégrations',
    srv_5_desc:
      'Connecter vos systèmes et automatiser les tâches répétitives pour gagner en efficacité opérationnelle.',

    approach_eyebrow: 'Notre Approche',
    approach_title: 'Des Besoins Métier aux Solutions Digitales.',
    approach_hint: 'Sélectionnez une phase pour voir les livrables.',
    approach_deliverables_label: 'Livrables clés',
    steps: [
      {
        phase: 'Phase 01',
        index: '01',
        title: 'Comprendre',
        desc: "Découvrir l'entreprise, ses besoins et ses défis.",
        deliverables: [
          'Entretiens de découverte métier',
          'Audit des flux actuels et blocages',
          'Carte des objectifs opérationnels',
        ],
      },
      {
        phase: 'Phase 02',
        index: '02',
        title: 'Définir',
        desc: 'Identifier la bonne solution et définir son périmètre.',
        deliverables: [
          'Spécifications fonctionnelles et parcours',
          'Architecture système et modèle de données',
          'Jalons de livraison et calendrier clair',
        ],
      },
      {
        phase: 'Phase 03',
        index: '03',
        title: 'Construire',
        desc: 'Concevoir et développer la solution.',
        deliverables: [
          'Prototypes UI/UX interactifs',
          'Développement web, mobile ou API',
          'Tests qualité et revues de pré-production',
        ],
      },
      {
        phase: 'Phase 04',
        index: '04',
        title: 'Améliorer',
        desc: 'Tester, affiner et faire évoluer le produit.',
        deliverables: [
          'Déploiement et accompagnement des équipes',
          "Retours d'usage et cycles d'amélioration",
          'Support durable et évolution fonctionnelle',
        ],
      },
    ],

    why_eyebrow: 'Pourquoi BITA',
    why_title: 'Des Principes Fondés sur la Clarté.',
    why_desc:
      'Chaque projet est guidé par la discipline, une communication transparente et la rigueur technique.',
    why_items: [
      'Réflexion Pratique',
      'Design Utile',
      'Précision Technique',
      'Développement Fiable',
      'Solutions Orientées Métier',
    ],

    contact_eyebrow: 'Contact',
    contact_title: "Construisons Quelque Chose d'Utile.",
    contact_desc:
      'Parlez-nous de votre entreprise, de vos défis ou de la solution digitale que vous recherchez.',
    contact_social_label: 'Canaux Officiels',
    contact_location: 'Basée en Algérie · Collaboration locale et internationale',
    form_name: 'Nom Complet',
    form_name_ph: 'Amine Benali',
    form_company: 'Entreprise / Société',
    form_company_ph: 'Atlas Logistics SARL',
    form_contact: 'Email ou Numéro de Téléphone',
    form_contact_ph: 'contact@company.dz',
    form_service: 'Service Souhaité',
    form_desc: 'Description du Projet',
    form_desc_ph:
      'Décrivez brièvement vos objectifs opérationnels, vos processus actuels et vos délais...',
    form_submit: 'Envoyer Votre Demande',
    form_error_contact: 'Veuillez saisir un email ou un numéro de téléphone valide.',
    form_error_desc: 'Veuillez décrire votre projet en au moins 15 caractères.',
    form_success_title: 'Demande reçue.',
    form_success_desc:
      'Votre demande a été enregistrée localement dans cet aperçu. Contactez-nous directement sur Instagram ou Facebook pour une réponse immédiate.',
    form_reset: 'Envoyer une autre demande',
    form_saved_label: 'Demande récente enregistrée',
    form_saved_clear: 'Fermer',

    footer_tagline: 'BITA Agency — Solutions Digitales.',
    footer_desc:
      'Une agence de solutions digitales basée en Algérie, concevant logiciels pratiques, plateformes et flux automatisés avec précision.',
    footer_nav_title: 'Navigation',
    footer_srv_title: 'Services',
    footer_social_title: 'Réseaux',
    footer_copy: '© 2026 BITA Agency. Tous droits réservés.',
    footer_location: 'Algérie · Précision Digitale',
  },
  ar: {
    nav_home: 'الرئيسية',
    nav_about: 'من نحن',
    nav_services: 'الخدمات',
    nav_approach: 'منهجيتنا',
    nav_contact: 'تواصل معنا',
    nav_cta: 'لنناقش مشروعك',
    menu_open: 'فتح القائمة',
    menu_close: 'إغلاق القائمة',

    hero_tag: 'BITA Agency · حلول رقمية',
    hero_title: 'حلول رقمية. مبنية بدقة.',
    hero_desc:
      'نصمم ونطور حلولاً رقمية تساعد الشركات على تحسين عملياتها، تنظيم مسارات عملها، وبناء تجارب رقمية أفضل.',
    hero_cta_primary: 'ناقش مشروعك',
    hero_cta_secondary: 'استكشف خدماتنا',

    diag_header: 'هندسة الأنظمة · BITA',
    diag_badge: 'الجزائر · إنتاج',
    diag_node_1_title: 'عمليات الأعمال',
    diag_node_1_sub: 'الطلبات والمهام والمنطق الداخلي',
    diag_node_2_title: 'نواة المنتج الرقمي',
    diag_node_2_sub: 'واجهات الويب والهاتف ومنصات SaaS',
    diag_node_3_title: 'التجارة الإلكترونية',
    diag_node_4_title: 'الأتمتة',

    about_eyebrow: 'عن BITA Agency',
    about_title: 'تفكير رقمي. حلول عملية.',
    about_desc:
      'BITA Agency هي وكالة حلول رقمية مقرها الجزائر، نساعد الشركات على تحويل أفكارها واحتياجاتها التشغيلية إلى منتجات رقمية موثوقة وفعالة.',
    about_p1_title: 'فهم احتياجات العمل الحقيقية',
    about_p1_desc:
      'نبدأ من واقعك التشغيلي وتحدياتك وأهدافك التجارية قبل كتابة أي سطر برمجي.',
    about_p2_title: 'تصميم حلول عملية',
    about_p2_desc:
      'واجهات واضحة ومسارات عمل منظمة مصممة للاستخدام اليومي من قبل فرقك وعملائك.',
    about_p3_title: 'بناء منتجات رقمية موثوقة',
    about_p3_desc:
      'مصممة للاستقرار وسهولة الصيانة والأداء طويل الأمد عبر الويب والهاتف.',
    about_p4_title: 'تطوير العمليات التشغيلية',
    about_p4_desc:
      'استبدال العمليات اليدوية المتفرقة بأنظمة متكاملة توفر الوقت وتقلل الأخطاء.',

    services_eyebrow: 'الخدمات',
    services_title: 'قدرات منظمة للشركات الحديثة.',
    services_link: 'اطلب دراسة مشروع',
    services_select_cta: 'ناقش هذه الخدمة',
    srv_1_title: 'تطبيقات ويب وهاتف مخصصة',
    srv_1_desc: 'تطبيقات ويب وهاتف مصممة خصيصاً حول متطلبات عملك.',
    srv_1_row_1: 'تطبيقات ويب متجاوبة',
    srv_1_row_2: 'تطبيقات iOS و Android',
    srv_1_row_3: 'منطق عمل مخصص',
    srv_2_title: 'حلول التجارة الإلكترونية',
    srv_2_desc:
      'متاجر إلكترونية ومنصات تجارة مصممة لدعم إدارة المنتجات والطلبات ونمو الأعمال.',
    srv_3_title: 'برامج إدارة الأعمال',
    srv_3_desc:
      'أنظمة مخصصة لتنظيم العمليات والعملاء والطلبات والمهام والوثائق ومسارات العمل الداخلية.',
    srv_4_title: 'منصات SaaS والمنصات الرقمية',
    srv_4_desc:
      'منصات رقمية قابلة للتوسع مصممة لتقديم خدمات منظمة وتجارب رقمية متكاملة.',
    srv_4_row_1: 'بنية متعددة المستأجرين',
    srv_4_row_2: 'إدارة الأدوار والصلاحيات',
    srv_5_title: 'الأتمتة والربط البرمجي',
    srv_5_desc: 'ربط الأنظمة وأتمتة العمليات المتكررة لتحسين الكفاءة التشغيلية.',

    approach_eyebrow: 'منهجيتنا',
    approach_title: 'من احتياجات العمل إلى الحلول الرقمية.',
    approach_hint: 'اختر مرحلة لاستعراض مخرجاتها.',
    approach_deliverables_label: 'المخرجات الأساسية',
    steps: [
      {
        phase: 'المرحلة 01',
        index: '01',
        title: 'الفهم',
        desc: 'استكشاف طبيعة العمل واحتياجاته وتحدياته.',
        deliverables: [
          'جلسات استكشاف مع أصحاب القرار',
          'تحليل مسارات العمل ونقاط الاختناق',
          'تحديد الأولويات والأهداف التشغيلية',
        ],
      },
      {
        phase: 'المرحلة 02',
        index: '02',
        title: 'التحديد',
        desc: 'تحديد الحل الأنسب وضبط نطاق العمل بدقة.',
        deliverables: [
          'المواصفات الوظيفية وتدفق المستخدمين',
          'هندسة النظام وهيكل البيانات',
          'خطة تسليم وجدول زمني واضح',
        ],
      },
      {
        phase: 'المرحلة 03',
        index: '03',
        title: 'البناء',
        desc: 'تصميم وتطوير الحل الرقمي.',
        deliverables: [
          'نماذج واجهات وتجربة مستخدم تفاعلية',
          'تطوير الويب والهاتف وواجهات البرمجة',
          'اختبارات الجودة ومراجعة النسخة التجريبية',
        ],
      },
      {
        phase: 'المرحلة 04',
        index: '04',
        title: 'التحسين',
        desc: 'الاختبار والصقل وتطوير المنتج باستمرار.',
        deliverables: [
          'الإطلاق الفعلي وتدريب الفريق',
          'جمع ملاحظات الاستخدام وتحسين الأداء',
          'دعم مستمر وتطوير ميزات مستقبلية',
        ],
      },
    ],

    why_eyebrow: 'لماذا BITA',
    why_title: 'مبادئ عمل مبنية على الوضوح.',
    why_desc: 'كل مشروع يستند إلى الانضباط والتواصل الشفاف والدقة التقنية.',
    why_items: [
      'تفكير عملي',
      'تصميم هادف',
      'دقة تقنية',
      'تطوير موثوق',
      'حلول موجهة للأعمال',
    ],

    contact_eyebrow: 'تواصل معنا',
    contact_title: 'لنبني شيئاً ذا قيمة.',
    contact_desc: 'أخبرنا عن عملك أو التحديات التي تواجهها أو الحل الرقمي الذي تبحث عنه.',
    contact_social_label: 'القنوات الرسمية',
    contact_location: 'مقرنا في الجزائر · نعمل محلياً ودولياً',
    form_name: 'الاسم الكامل',
    form_name_ph: 'أمين بن علي',
    form_company: 'اسم الشركة / النشاط',
    form_company_ph: 'شركة أطلس للخدمات اللوجستية',
    form_contact: 'البريد الإلكتروني أو رقم الهاتف',
    form_contact_ph: 'contact@company.dz',
    form_service: 'الخدمة المطلوبة',
    form_desc: 'وصف المشروع',
    form_desc_ph: 'صف بإيجاز أهدافك التشغيلية والوضع الحالي والجدول الزمني المطلوب...',
    form_submit: 'أرسل طلبك',
    form_error_contact: 'يرجى إدخال بريد إلكتروني أو رقم هاتف صحيح.',
    form_error_desc: 'يرجى كتابة وصف لا يقل عن 15 حرفاً لمشروعك.',
    form_success_title: 'تم استلام طلبك.',
    form_success_desc:
      'تم حفظ طلبك محلياً في هذه المعاينة. للتواصل السريع يمكنك مراسلتنا مباشرة عبر إنستغرام أو فيسبوك.',
    form_reset: 'إرسال طلب آخر',
    form_saved_label: 'تم حفظ آخر طلب',
    form_saved_clear: 'إغلاق',

    footer_tagline: 'BITA Agency — حلول رقمية.',
    footer_desc:
      'وكالة حلول رقمية في الجزائر، نبني برمجيات عملية ومنصات وأنظمة مؤتمتة بدقة.',
    footer_nav_title: 'التنقل',
    footer_srv_title: 'الخدمات',
    footer_social_title: 'التواصل',
    footer_copy: '© 2026 BITA Agency. جميع الحقوق محفوظة.',
    footer_location: 'الجزائر · دقة رقمية',
  },
};
