import { ServiceItem, InterestLink, HeroSlide } from '../types';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    titleLight: 'Tu contabilidad',
    titleBold: 'en manos de expertos',
    description:
      'Optimizamos la gestión contable, tributaria y financiera de su empresa con rigor técnico, confianza y soluciones estratégicas adaptadas a la normativa chilena vigente ante el SII.',
    ctaText: 'Leer más',
    ctaAction: 'services',
    image: 'https://www.gestaempresa.cl/v2/wp-content/uploads/2026/10/bg2.jpg',
    localFallback: '/assets/site/slider_bg1.jpg',
  },
  {
    id: 2,
    titleLight: 'Decisiones Estratégicas',
    titleBold: 'y Blindaje Tributario',
    description:
      'Protegemos el patrimonio de su compañía y optimizamos legalmente la carga impositiva. Nuestro equipo de contadores auditores y abogados le entrega respaldo total ante el SII.',
    ctaText: 'Ver Servicios',
    ctaAction: 'services',
    image: 'https://www.gestaempresa.cl/v3/wp-content/uploads/2026/11/Como-la-contabilidad-ayuda-a-tomar-decisiones-estrategicas.webp',
    localFallback: '/assets/site/slider_bg2.webp',
  },
  {
    id: 3,
    titleLight: 'Gestión Integral',
    titleBold: 'para el Crecimiento Empresarial',
    description:
      'Más de 15 años de trayectoria asesorando a pequeñas, medianas y grandes empresas en Chile con rigor técnico, confianza y confidencialidad garantizada.',
    ctaText: 'Contáctanos',
    ctaAction: 'contact',
    image: 'https://www.gestaempresa.cl/v3/wp-content/uploads/2026/11/contabilidad-gestion.webp',
    localFallback: '/assets/site/slider_bg3.webp',
  },
  {
    id: 4,
    titleLight: 'Gesta Empresa',
    titleBold: 'Grupo Cáceres Auditores Consultores',
    description:
      'Gesta Empresa es parte de Grupo Cáceres Auditores Consultores, integrando experiencia en contabilidad, tributación ante el SII y gestión laboral para respaldar cada etapa de tu negocio.',
    ctaText: 'Conocer más',
    ctaAction: 'about',
    image: 'https://www.gestaempresa.cl/v2/wp-content/uploads/2026/10/bg2.jpg',
    localFallback: '/assets/site/slider_bg1.jpg',
    brandLogo: '/assets/aistudio/logo-gesta-1_63e624af.svg',
    brandAlt: 'Gesta Empresa - Grupo Cáceres Auditores Consultores',
    brandTag: 'Parte de Grupo Cáceres Auditores Consultores',
  },
  {
    id: 5,
    titleLight: 'Empresa Vimax',
    titleBold: 'Grupo Cáceres Auditores Consultores',
    description:
      'Empresa Vimax es parte de Grupo Cáceres Auditores Consultores, aportando auditoría especializada, planificación financiera y estrategias corporativas orientadas al crecimiento sostenible.',
    ctaText: 'Conocer más',
    ctaAction: 'about',
    image: 'https://www.gestaempresa.cl/v3/wp-content/uploads/2026/11/Como-la-contabilidad-ayuda-a-tomar-decisiones-estrategicas.webp',
    localFallback: '/assets/site/slider_bg2.webp',
    brandLogo: '/assets/aistudio/logo-vimax-1_1c05a87d.svg',
    brandAlt: 'Empresa Vimax - Grupo Cáceres Auditores Consultores',
    brandTag: 'Parte de Grupo Cáceres Auditores Consultores',
  },
  {
    id: 6,
    titleLight: 'Grupo Cáceres',
    titleBold: 'Unión de Gesta Empresa y Vimax',
    description:
      'Ahora integramos las capacidades de Gesta Empresa y Empresa Vimax en una sola firma multidisciplinaria bajo Grupo Cáceres Auditores Consultores, entregando respaldo contable, tributario y legal de excelencia.',
    ctaText: 'Sobre Nosotros',
    ctaAction: 'about',
    image: 'https://www.gestaempresa.cl/v3/wp-content/uploads/2026/11/contabilidad-gestion.webp',
    localFallback: '/assets/site/slider_bg3.webp',
    brandLogo: '/assets/aistudio/logo-vimax_3e4112db.svg',
    brandAlt: 'Grupo Cáceres - Unión de Gesta Empresa y Vimax',
    brandTag: 'Alianza Estratégica · Gesta Empresa & Vimax',
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'asesoria-legal-tributaria',
    title: 'Asesoría Legal, Tributaria\ny Comercial',
    image: '/assets/site/service_1.jpg',
    mockupDescription:
      'Asesoría jurídica corporativa continua, constitución de sociedades, redacción de contratos mercantiles, reestructuraciones societarias y defensa ante el SII y tribunales tributarios.',
    realDescription:
      'Asesoría jurídica corporativa continua, constitución de sociedades, redacción de contratos mercantiles, reestructuraciones societarias y defensa ante el SII y tribunales tributarios.',
    badge: 'Legal & Tributario',
    details: {
      highlights: [
        'Defensa y recursos ante el Servicio de Impuestos Internos (SII)',
        'Constitución, modificación, fusión y división de sociedades',
        'Contratos mercantiles, laborales y acuerdos de confidencialidad',
        'Due diligence legal y diagnóstico de contingencias societarias',
      ],
      scope: [
        'Acompañamiento en fiscalizaciones y citaciones del SII',
        'Diseño de estructuras societarias eficientes y seguras',
        'Elaboración de actas de directorio y juntas de accionistas',
      ],
      targetAudience: 'Empresas y holdings que requieren respaldo jurídico preventivo y reactivo de alto estándar.',
    },
  },
  {
    id: 'planificacion-financiera',
    title: 'Planificación Financiera',
    image: '/assets/site/service_2.jpg',
    mockupDescription:
      'Diseño de modelos financieros, proyección de flujos de caja operativos, control presupuestario y evaluación de proyectos de inversión para maximizar el valor de la empresa.',
    realDescription:
      'Diseño de modelos financieros, proyección de flujos de caja operativos, control presupuestario y evaluación de proyectos de inversión para maximizar el valor de la empresa.',
    badge: 'Finanzas Corporativas',
    details: {
      highlights: [
        'Modelos de proyección de flujo de caja semanal y mensual',
        'Indicadores de liquidez, solvencia, endeudamiento y rentabilidad',
        'Reestructuración de pasivos y negociación con entidades bancarias',
        'Valorización de empresas e instrumentos de financiamiento',
      ],
      scope: [
        'Auditoría y control de desviaciones presupuestarias',
        'Informes ejecutivos para directorio y comités de inversión',
        'Estrategias de optimización de capital de trabajo',
      ],
      targetAudience: 'Directores y gerencias que buscan tomar decisiones con métricas financieras claras y confiables.',
    },
  },
  {
    id: 'contabilidad-integral',
    title: 'Contabilidad Integral',
    image: '/assets/site/service_3.jpg',
    mockupDescription:
      'Externalización completa de la contabilidad bajo normas IFRS/NIIF y normativa chilena. Emisión de balances generales, estados de resultados y conciliaciones bancarias sistemáticas.',
    realDescription:
      'Externalización completa de la contabilidad bajo normas IFRS/NIIF y normativa chilena. Emisión de balances generales, estados de resultados y conciliaciones bancarias sistemáticas.',
    badge: 'BPO Contable',
    details: {
      highlights: [
        'Confección mensual de Balances Generales y Estados de Resultados',
        'Conciliaciones bancarias y libros contables electrónicos oficiales',
        'Contabilidad adaptada a normativa IFRS (Pyme y Full)',
        'Emisión de balances tributarios y financieros para la banca',
      ],
      scope: [
        'Registro y control de facturación electrónica y notas de crédito',
        'Centralización de compras, ventas y remuneraciones',
        'Disponibilidad permanente de estados financieros para licitaciones',
      ],
      targetAudience: 'Compañías que requieren externalizar con total certeza y orden sus libros contables.',
    },
  },
  {
    id: 'planificacion-tributaria',
    title: 'Planificación Tributaria',
    image: '/assets/site/service_4.jpg',
    mockupDescription:
      'Optimización de la carga impositiva dentro del marco legal vigente. Declaraciones juradas anuales, Formulario 22 (Renta), Formulario 29 (IVA) y auditorías tributarias preventivas.',
    realDescription:
      'Optimización de la carga impositiva dentro del marco legal vigente. Declaraciones juradas anuales, Formulario 22 (Renta), Formulario 29 (IVA) y auditorías tributarias preventivas.',
    badge: 'Tributación Chilena',
    details: {
      highlights: [
        'Declaración anual de Impuesto a la Renta (F22) y Formulario 29 (F29)',
        'Confección y validación de Declaraciones Juradas (DDJJ) para el SII',
        'Regímenes tributarios: Pro Pyme General (14 D3), Transparente (14 D8) y Semi Integrado (14 A)',
        'Recuperación de impuestos (PPUA, IVA Exportador, crédito activo fijo)',
      ],
      scope: [
        'Revisión preventiva previa al cierre del año comercial',
        'Cálculo de Capital Propio Tributario (CPT) y Registros Empresariales (RAI, DDAN, REX, SAC)',
        'Asesoría continua en modificaciones a la legislación tributaria',
      ],
      targetAudience: 'Pymes, sociedades de profesionales y corporaciones que necesitan certeza tributaria.',
    },
  },
  {
    id: 'blindaje-corporativo',
    title: 'Blindaje Corporativo',
    image: '/assets/site/service_5.jpg',
    mockupDescription:
      'Estructuración patrimonial estratégica para mitigar riesgos comerciales, civiles y tributarios. Separación patrimonial, protocolos familiares y gobiernos corporativos sólidos.',
    realDescription:
      'Estructuración patrimonial estratégica para mitigar riesgos comerciales, civiles y tributarios. Separación patrimonial, protocolos familiares y gobiernos corporativos sólidos.',
    badge: 'Protección Patrimonial',
    details: {
      highlights: [
        'Creación de estructuras matriz-filial y sociedades de inversión',
        'Separación efectiva de patrimonio operacional y activos inmobiliarios',
        'Pactos de accionistas y protocolos de sucesión familiar',
        'Compliance corporativo y auditorías de riesgo reputacional y legal',
      ],
      scope: [
        'Diagnóstico integral de exposición patrimonial de los socios',
        'Diseño de poderes y facultades de administración seguras',
        'Mecanismos de resolución anticipada de conflictos societarios',
      ],
      targetAudience: 'Socios fundadores, inversionistas y empresas familiares que buscan resguardar su capital.',
    },
  },
  {
    id: 'area-laboral',
    title: 'Área Laboral',
    image: '/assets/site/service_6.jpg',
    mockupDescription:
      'Gestión integral de remuneraciones, confección de contratos de trabajo, liquidaciones de sueldo, finiquitos, declaración y pago en Previred y cumplimiento de la Dirección del Trabajo.',
    realDescription:
      'Gestión integral de remuneraciones, confección de contratos de trabajo, liquidaciones de sueldo, finiquitos, declaración y pago en Previred y cumplimiento de la Dirección del Trabajo.',
    badge: 'Gestión de Personas',
    details: {
      highlights: [
        'Emisión mensual de liquidaciones de sueldo con libro de remuneraciones electrónico',
        'Declaración y pago de cotizaciones previsionales en Previred',
        'Redacción y registro de contratos y anexos en el portal Mi DT',
        'Cálculo de finiquitos y comparendos de mediación laboral',
      ],
      scope: [
        'Reglamentos internos de orden, higiene y seguridad (RIOHS)',
        'Asesoría en Ley de 40 Horas, Ley Karin y normativas laborales vigentes',
        'Auditorías laborales preventivas para evitar multas de la DT',
      ],
      targetAudience: 'Empresas con dotación desde 5 hasta más de 500 trabajadores.',
    },
  },
];

export const HOW_WE_HELP_PARAGRAPHS = [
  {
    id: 1,
    title: 'Diagnóstico & Estrategia Personalizada',
    text: 'Analizamos minuciosamente la estructura contable, tributaria y laboral de su empresa para identificar brechas, optimizar el uso de franquicias tributarias y diseñar una hoja de ruta a la medida de su modelo de negocio.',
    enrichedText:
      'Analizamos minuciosamente la estructura contable, tributaria y laboral de su empresa para identificar brechas, optimizar el uso de franquicias tributarias y diseñar una hoja de ruta a la medida de su modelo de negocio.',
  },
  {
    id: 2,
    title: 'Acompañamiento Técnico Permanente',
    text: 'Asignamos a un equipo multidisciplinario de contadores auditores y abogados consultores que atienden oportunamente sus requerimientos diarios, actúan con rapidez ante fiscalizaciones del SII y resuelven consultas complejas.',
    enrichedText:
      'Asignamos a un equipo multidisciplinario de contadores auditores y abogados consultores que atienden oportunamente sus requerimientos diarios, actúan con rapidez ante fiscalizaciones del SII y resuelven consultas complejas.',
  },
  {
    id: 3,
    title: 'Certeza para la Toma de Decisiones',
    text: 'Proporcionamos reportes financieros fidedignos, balances analíticos y proyecciones presupuestarias periódicas para que los socios y directores tomen decisiones comerciales con datos precisos y total tranquilidad.',
    enrichedText:
      'Proporcionamos reportes financieros fidedignos, balances analíticos y proyecciones presupuestarias periódicas para que los socios y directores tomen decisiones comerciales con datos precisos y total tranquilidad.',
  },
];

export const INTEREST_LINKS: InterestLink[] = [
  {
    id: 'sii',
    name: 'SII',
    logo: '/assets/site/logo_sii.jpg',
    url: 'https://www.sii.cl',
    description: 'Servicio de Impuestos Internos: Facturación, Declaraciones Juradas, F29 y F22.',
    department: 'Ministerio de Hacienda',
  },
  {
    id: 'sercotec',
    name: 'SERCOTEC',
    logo: '/assets/site/logo_sercotec.jpg',
    url: 'https://www.sercotec.cl',
    description: 'Servicio de Cooperación Técnica: Fondos concursables y subsidios para micro y pequeñas empresas.',
    department: 'Ministerio de Economía',
  },
  {
    id: 'corfo',
    name: 'CORFO',
    logo: '/assets/site/logo_corfo.jpg',
    url: 'https://www.corfo.cl',
    description: 'Corporación de Fomento de la Producción: Financiamiento de innovación, I+D y emprendimiento.',
    department: 'Ministerio de Economía',
  },
  {
    id: 'dt',
    name: 'Dirección del Trabajo',
    logo: '/assets/site/logo_dt.jpg',
    url: 'https://www.dt.gob.cl',
    description: 'Portal Mi DT: Contratos de trabajo, finiquitos, libro de remuneraciones y fiscalización laboral.',
    department: 'Ministerio del Trabajo',
  },
  {
    id: 'cmf',
    name: 'CMF Chile',
    logo: '/assets/site/logo_cmf.jpg',
    url: 'https://www.cmfchile.cl',
    description: 'Comisión para el Mercado Financiero: Regulación de entidades bancarias, valores y seguros.',
    department: 'Supervisión Financiera',
  },
  {
    id: 'bureau',
    name: 'BUREAU VERITAS',
    logo: '/assets/site/logo_bureau.jpg',
    url: 'https://www.bureauveritas.cl',
    description: 'Certificación y auditorías internacionales de calidad, gestión y cumplimiento normativo.',
    department: 'Certificación Internacional',
  },
];
