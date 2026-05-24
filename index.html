const phoneNumber = "51984785231";
let currentLang = "es";
let currentService = null;


function setLanguage(lang) {
  currentLang = lang;

  // traducir página
  translatePage(lang);

  // activar botón correcto
  document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.classList.toggle("active", btn.dataset.lang === lang);
});

  // actualizar modal si está abierto
  if (currentService) {
    renderServiceModal(currentService);
  }

  localStorage.setItem("lang", lang);
}

/* =========================
   DATA DE SERVICIOS
========================= */
const servicesInfo = {
    consultoria: {
    es: {
      title: "Consultoría en proyectos de ingeniería civil",
      text: "Brindamos asesoría especializada en el desarrollo y ejecución de proyectos de ingeniería civil, asegurando soluciones técnicas eficientes, seguras y alineadas a la normativa vigente. Acompañamos cada etapa del proyecto, desde la planificación y el diseño hasta la supervisión y control de obra, optimizando recursos, tiempos y costos.",
      whatsapp: "Hola, estoy interesado en el servicio de Consultoría en proyectos de ingeniería civil."
    },
    en: {
      title: "Civil Engineering Project Consulting",
      text: "We provide expert consulting services for the development and execution of civil engineering projects, ensuring efficient, safe, and compliant technical solutions. We support every stage of the project, from planning and design to construction supervision and control, optimizing resources, time, and costs.",
      whatsapp: "Hello, I am interested in Civil Engineering Project Consulting."
    }
  },

  infraestructura: {
    es: {
      title: "Desarrollo de infraestructuras de construcción civil",
      text: "Desarrollamos proyectos de infraestructura civil desde la planificación hasta la ejecución. Aplicamos soluciones técnicas eficientes, seguras y sostenibles. Optimizamos recursos, tiempos y costos en cada etapa del proyecto. Garantizamos calidad y cumplimiento de la normativa vigente.",
      whatsapp: "Hola, deseo información sobre el servicio de Desarrollo de infraestructuras."
    },
    en: {
      title: "Civil Infrastructure Development",
      text: "We develop civil infrastructure projects from planning to execution. We apply efficient, safe, and sustainable technical solutions. We optimize resources, time, and costs at every stage of the project. We guarantee quality and compliance with current regulations.",
      whatsapp: "Hello, I would like information about Civil Infrastructure Development."
    }
  },

  geofisica: {
    es: {
      title: "Estudios geofísicos de ingeniería civil",
      text: "Realizamos estudios geofísicos para identificar y analizar las condiciones del subsuelo. Estos estudios permiten evaluar riesgos, detectar anomalías y definir parámetros técnicos. La información obtenida apoya el diseño seguro y eficiente de obras civiles. Garantizamos resultados confiables para una correcta toma de decisiones.",
      whatsapp: "Hola, estoy interesado en los Estudios geofísicos de ingeniería civil."
    },
    en: {
      title: "Geophysical studies for civil engineering",
      text: "We conduct geophysical surveys to identify and analyze subsurface conditions. These surveys allow us to assess risks, detect anomalies, and define technical parameters. The information obtained supports the safe and efficient design of civil works. We guarantee reliable results for sound decision-making.",
      whatsapp: "Hello, I am interested in geophysical studies for civil engineering."
    }
  },

  expedientes: {
    es: {
      title: "Elaboración de expedientes técnicos",
      text: "Elaboramos expedientes técnicos completos y detallados para proyectos de ingeniería civil. Incluimos estudios, planos, especificaciones técnicas y presupuestos. Nuestro trabajo garantiza el cumplimiento de normas vigentes y requisitos legales. Aseguramos una base sólida para la correcta ejecución del proyecto.",
      whatsapp: "Hola, quisiera más información sobre la Elaboración de expedientes técnicos."
    },
    en: {
      title: "Preparation of technical files",
      text: "We prepare complete and detailed technical files for civil engineering projects. These include studies, plans, technical specifications, and budgets. Our work guarantees compliance with current regulations and legal requirements. We ensure a solid foundation for the successful execution of the project.",
      whatsapp: "Hello, I would like more information about the preparation of technical files."
    }
  },

  demoliciones: {
    es:{
      title: "Demoliciones con explosivos",
      text: "Realizamos demoliciones controladas mediante el uso de explosivos, aplicando técnicas especializadas y seguras. Nuestro servicio permite la remoción eficiente de estructuras complejas o de gran escala. Cumplimos estrictamente con las normas de seguridad y regulaciones vigentes. Garantizamos precisión, control y mínima afectación al entorno.",
      whatsapp: "Hola, me gustaría consultar sobre el servicio de Demoliciones con explosivos."
    },
    en: {
      title:"Demolitions with explosives",
      text: "We perform controlled demolitions using explosives, applying specialized and safe techniques. Our service allows for the efficient removal of complex or large-scale structures. We strictly comply with all current safety standards and regulations. We guarantee precision, control, and minimal environmental impact.",
      whatsapp: "Hello, I would like to inquire about the Demolition with explosives service."
    } 
  },

  evaluacion_emr: {
    es:{
      title: "Evaluación de riesgos EMR y municiones (UXO – AXO)",
      text: "Evaluamos riesgos asociados a restos explosivos y materiales peligrosos en proyectos de construcción civil. Identificamos, analizamos y gestionamos amenazas que puedan afectar la seguridad de las obras. Aplicamos procedimientos técnicos para la mitigación de riesgos en campo. Garantizamos entornos de trabajo seguros y cumplimiento de la normativa vigente.",
      whatsapp: "Hola, deseo información sobre la Evaluación de riesgos EMR y municiones."
    },
    en:{
      title: "Risk assessment of EMR and munitions (UXO – AXO)",
      text: "We assess risks associated with explosive remnants and hazardous materials in civil construction projects. We identify, analyze, and manage threats that may affect the safety of construction sites. We implement technical procedures for risk mitigation in the field. We guarantee safe working environments and compliance with current regulations.",
      whatsapp: "Hello, I would like information on EMR and ammunition risk assessment."
    }
  },

  mitigacion_emr: {
    es:{
      title: "Mitigación y disposición final de EMR (UXO – AXO)",
      text: "Ejecutamos acciones de mitigación y disposición final de restos explosivos y municiones peligrosas. Aplicamos procedimientos técnicos y controlados para la eliminación segura de amenazas. Nuestro servicio reduce riesgos en zonas destinadas a proyectos de construcción civil. Cumplimos estrictamente con normas de seguridad y regulaciones vigentes.",
      whatsapp: "Hola, estoy interesado en la Mitigación y disposición final de EMR."
    },
    en:{
      title: "Mitigation and final disposal of EMR (UXO – AXO)",
      text: "We carry out mitigation and final disposal of explosive remnants and hazardous munitions. We apply controlled technical procedures for the safe elimination of hazards. Our service reduces risks in areas designated for civil construction projects. We strictly comply with current safety standards and regulations.",
      whatsapp: "Hello, I am interested in the Mitigation and final disposal of EMR."
    }
  },

  capacitaciones: {
    es:{
      title: "Capacitaciones y certificaciones MATPEL – HAZMAT",
      text: "Brindamos capacitaciones especializadas en manejo de materiales peligrosos MATPEL y HAZMAT. Formamos al personal en prevención, respuesta y control de riesgos. Nuestros programas cumplen con normativas y estándares de seguridad vigentes. Otorgamos certificaciones que garantizan competencias técnicas y operativas.",
      whatsapp: "Hola, quisiera información sobre las Capacitaciones MATPEL – HAZMAT."
    },
    en:{
      title: "Training and certifications MATPEL – HAZMAT",
      text: "We provide specialized training in the handling of hazardous materials (HAZMAT). We train personnel in risk prevention, response, and control. Our programs comply with current safety regulations and standards. We issue certifications that guarantee technical and operational competence.",
      whatsapp: "Hello, I would like information about the training courses MATPEL – HAZMAT"
    }
  },

  polvorines: {
    es:{
    title: "Autorización y gestión de polvorines",
    text: "Gestionamos la autorización, implementación y control de polvorines para uso en proyectos de construcción civil. Aseguramos el cumplimiento de la normativa legal y de seguridad vigente. Supervisamos el almacenamiento, manejo y control de explosivos. Garantizamos operaciones seguras y una gestión eficiente.",
    whatsapp: "Hola, necesito información sobre la Autorización y gestión de polvorines."
    },
    en:{
      title: "Authorization and management of powder magazines",
      text: "We manage the authorization, implementation, and control of explosives storage facilities for use in civil construction projects. We ensure compliance with current legal and safety regulations. We supervise the storage, handling, and control of explosives. We guarantee safe operations and efficient management.",
      whatsapp: "Hello, I need information about the authorization and management of powder magazines."
    }
  }
};

const serviceImages = {
  consultoria: "../assets/servicios/consultoria.png",
  infraestructura: "../assets/servicios/infraestructura.png",
  geofisica: "../assets/servicios/geofisica.png",
  expedientes: "../assets/servicios/expedientes.png",
  demoliciones: "../assets/servicios/demoliciones.png",
  evaluacion_emr: "../assets/servicios/evaluacion-emr.png",
  mitigacion_emr: "../assets/servicios/mitigacion-emr.png",
  capacitaciones: "../assets/servicios/capacitaciones.png",
  polvorines: "../assets/servicios/polvorines.png"
};

/* =========================
   MODAL ELEMENTOS
========================= */
const modal = document.getElementById("serviceModal");

let modalTitle, modalText, modalImage, modalWhatsapp;

if (modal) {
  modalTitle = modal.querySelector(".modal__title");
  modalText = modal.querySelector(".modal__text");
  modalImage = modal.querySelector(".modal__image");
  modalWhatsapp = modal.querySelector(".modal__whatsapp");
}
/* =========================
   RENDER MODAL
========================= */
function renderServiceModal(serviceKey) {
  if (!modal) return;

  const service = servicesInfo[serviceKey][currentLang];

  modalTitle.textContent = service.title;
  modalText.textContent = service.text;
  modalImage.src = serviceImages[serviceKey];
  modalWhatsapp.href =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(service.whatsapp)}`;
}
/* =========================
   ABRIR MODAL
========================= */
document.querySelectorAll(".btn-more-info").forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();
    if (!modal) return;

    currentService = btn.dataset.service;
    renderServiceModal(currentService);

    modal.classList.add("active");
    document.body.classList.add("modal-open");
  });
});

/* =========================
   CERRAR MODAL
========================= */
function closeModal() {
  modal.classList.remove("active");
  document.body.classList.remove("modal-open");
}

if (modal) {
  modal.querySelector(".modal__overlay")?.addEventListener("click", closeModal);
  modal.querySelector(".modal__close")?.addEventListener("click", closeModal);
}

const translations = {
  es:{
    nav:{
      about:"Nosotros",
      services:"Servicios",
      footer: "Contactanos",
      inicio: "incio"
    },
    hero:{
      title:"Soluciones especializadas en proyectos de alto riesgo",
      subtitle:"Cumplimos los más estrictos estándares de seguridad nacionales.",
      cta:"Conoce nuestros servicios"
    },
    nosotros:{
      title:"¿Quiénes somos?",
      text1:"YNELCAP cuenta con experiencia operativa, destacando su aporte al desarrollo de proyectos en el sector público y privado, centrados en la gestión de actividades de construcción civil y amenazas de materiales peligrosos como AXO, UXO y ERW.",
      cta:"Más info"
    },
    services:{
      title:"Nuestros servicios",
      subtitle:"Soluciones especializadas en ingeniería, seguridad y gestión de riesgos.",

      consultoria:{
        title:"Consultoría en proyectos de ingeniería civil",
        description:"Asesoramiento técnico y gestión integral de proyectos.",
        cta:"Más información",
        wsp:"Consultar por WhatsApp"
      },

      civil:{
        title:"Desarrollo de infraestructuras de construcción civil",
        description:"Planificación, ejecución y supervisión de obras civiles.",
        cta:"Más información",
        wsp:"Consultar por WhatsApp"
      },

      geofisicos:{
        title:"Estudios geofísicos de ingeniería civil",
        description:"Análisis del subsuelo para proyectos de infraestructura.",
        cta:"Más información",
        wsp:"Consultar por WhatsApp"
      },

      expedientes:{
        title:"Elaboración de expedientes técnicos",
        description:"Documentación técnica para proyectos de ingeniería civil.",
        cta:"Más información",
        wsp:"Consultar por WhatsApp"
      },

      demolicion:{
        title:"Demoliciones con explosivos",
        description:"Demolición controlada de estructuras con altos estándares de seguridad.",
        cta:"Más información",
        wsp:"Consultar por WhatsApp"
      },

      evaluacion:{
        title:"Evaluación de riesgos EMR y municiones (UXO – AXO)",
        description:"Identificación y análisis de riesgos por materiales explosivos.",
        cta:"Más información",
        wsp:"Consultar por WhatsApp"
      },

      mitigacion:{
        title:"Mitigación y disposición final de EMR (UXO – AXO)",
        description:"Gestión segura y controlada de municiones convencionales.",
        cta:"Más información",
        wsp:"Consultar por WhatsApp"
      },

      capacitaciones:{
        title:"Capacitaciones y certificaciones MATPEL – HAZMAT",
        description:"Formación especializada en manejo de materiales peligrosos.",
        cta:"Más información",
        wsp:"Consultar por WhatsApp"
      },

      polvorines:{
        title:"Autorización y gestión de polvorines",
        description:"Elaboración de expedientes y cumplimiento normativo.",
        cta:"Mas información",
        wsp:"Consultar por WhatsApp"
      }
    },

    fnav:{
      inicio:"inicio",
      about:"nosotros",
      services:"servicios"
    },

    footer:{
      locationlabel:"Ubicación:",
      locationvalue:"Calle uno principal 456 La Legua Catacaos - Piura",
      gmaillabel:"Email:",
      weblabel:"Web:"
    },

    modal:{
      wsp:"Consultar por WhatsApp"
    },

    about:{
      navc:{
        inicio:"inicio"
      },
      review:{
        title:"reseña",
        text:"Ynelcap con experiencia operativa destacando su aporte al desarrollo de proyectos en el sector público y privado. Centrándose en mitigar y gestionar actividades de construcción civil y amenazas de materiales peligrosos como AXO, UXO, ERW. Comprometidos con rigor y calidad, siendo nuestro principal objetivo satisfacer las necesidades de la sociedad con profesionalidad y un constante afán de superación."
      },
      
      history:{
        title:"historia",
        text:"Ynelcap se estableció en noviembre del 2018, brindando servicios de consultoría y asesoramiento con gestión integral en proyectos de arquitectura e ingeniería civil, elaboración de expedientes para polvorines, disposición final de EMR y capacitación HAZMAT bajo normas internacionales."
      },

      line:{
        titulo:"Nuestra trayectoria",
        a1:"2018",
        subt1:"Fundación de YNELCAP",
        txt1:"Inicio de operaciones con servicios de consultoría y asesoramiento en proyectos de construcción civil y gestión de riesgos.",
        
        a2:"2019",
        subt2:"Expansión técnica",
        txt2:"Desarrollo de expedientes técnicos para polvorines y proyectos especializados en disposición final de materiales peligrosos.",
        
        a3:"2021",
        subt3:"Certificaciones internacionales",
        txt3:"Implementación de estándares HAZMAT US OSHA 29CFR 1910.120(q) y NFPA 470 en nuestros procesos.",

        a4:"2025",
        subt4:"Consolidación y liderazgo",
        txt4:"Empresa consolidada en soluciones integrales de ingeniería, construcción civil y gestión de materiales peligrosos.",
      },

      vision:{
        title:"Visión",
        text:"Ser reconocidos como una empresa sólida y eficiente, contribuyendo al desarrollo del país mediante obras de alto estándar de calidad, seguridad y cuidado del medio ambiente."
      },

      mision:{
        title:"Misión",
        text:" Satisfacer las necesidades de nuestros clientes antes, durante y después del proyecto, generando relaciones duraderas basadas en experiencia, profesionalismo y cumplimiento normativo."
      },

      why:{
        title:"¿Por qué trabajar con nosotros?",
        text:"Ofrecemos una gama integral en la industria de servicios y soluciones acorde a las realidades que cubren todos los aspectos relacionados a los servicios ofrecidos, cumpliendo con regulaciones nacionales e  internacionales, brindando la conﬁanza y seguridad de que están recibiendo el mejor asesoramiento y servicios posibles para abordar cualquier proyecto."
      }
  },

  },
  en:{
    nav:{
      about:"About",
      services:"Services",
      footer: "contact us",
      inicio: "start"
    },
    hero:{
      title:"Specialized solutions for high-risk projects",
      subtitle:"We meet the strictest national safety standards.",
      cta:"know our services"
    },
    nosotros:{
      title:"Who are we?",
      text1:"YNELCAP has operational experience, highlighting its contribution to the development of projects in the public and private sectors, focused on the management of civil construction activities and threats of hazardous materials such as AXO, UXO and ERW.",
      cta:"More info"
    },
    services:{
      title:"Our services",
      subtitle:"Specialized solutions in engineering, safety and risk management.",

      consultoria:{
        title:"Consulting services for civil engineering projects",
        description:"Technical advice and comprehensive project management.",
        cta:"More information",
        wsp:"Consult by WhatsApp"
      },

      civil:{
        title:"Development of civil construction infrastructure",
        description:"Planning, execution and supervision of civil works.",
        cta:"More information",
        wsp:"Consult by WhatsApp"
      },

      geofisicos:{
        title:"Geophysical studies for civil engineering",
        description:"Subsurface analysis for infrastructure projects.",
        cta:"More information",
        wsp:"Consult by WhatsApp"
      },

      expedientes:{
        title:"Preparation of technical files",
        description:"Technical documentation for civil engineering projects.",
        cta:"More information",
        wsp:"Consult by WhatsApp"
      },

      demolicion:{
        title:"Demolitions with explosives",
        description:"Controlled demolition of structures with high safety standards.",
        cta:"More information",
        wsp:"Consult by WhatsApp"
      },

      evaluacion:{
        title:"Risk assessment of EMR and munitions (UXO – AXO)",
        description:"Identification and analysis of risks from explosive materials.",
        cta:"More information",
        wsp:"Consult by WhatsApp"
      },

      mitigacion:{
        title:"Mitigation and final disposal of EMR (UXO – AXO)",
        description:"Safe and controlled management of conventional ammunition.",
        cta:"More information",
        wsp:"Consult by WhatsApp"
      },

      capacitaciones:{
        title:"Training and certifications MATPEL – HAZMAT",
        description:"Specialized training in handling hazardous materials.",
        cta:"More information",
        wsp:"Consult by WhatsApp"
      },

      polvorines:{
        title:"Authorization and management of powder magazines",
        description:"Preparation of files and regulatory compliance.",
        cta:"More information",
        wsp:"Consult by WhatsApp"
      },
    },

    fnav:{
      inicio:"start",
      about:"about",
      services:"services"
    },

    footer:{
      locationlabel:"Location:",
      locationvalue:"Main Street 456 La Legua Catacaos - Piura",
      gmaillabel:"E-mail:",
      weblabel:"Web:"
    },

    modal:{
      wsp:"Consult by WhatsApp"
    },

  about:{
  navc:{
    inicio:"start"
  },
  review:{
    title:"Overview",
    text:"Ynelcap, with operational experience, stands out for its contribution to the development of projects in both the public and private sectors. It focuses on mitigating and managing civil construction activities and hazards related to hazardous materials such as AXO, UXO, and ERW. Committed to rigor and quality, our main objective is to meet society’s needs with professionalism and a constant drive for improvement."
  },
  
  history:{
    title:"History",
    text:"Ynelcap was founded in November 2018, providing consulting and advisory services with comprehensive management of architectural and civil engineering projects, preparation of technical files for powder magazines, final disposal of EMR, and HAZMAT training under international standards."
  },

  line:{
    titulo:"Our trajectory",
    
    a1:"2018",
    subt1:"Foundation of YNELCAP",
    txt1:"Start of operations providing consulting and advisory services in civil construction projects and risk management.",
    
    a2:"2019",
    subt2:"Technical expansion",
    txt2:"Development of technical files for powder magazines and specialized projects in the final disposal of hazardous materials.",
    
    a3:"2021",
    subt3:"International certifications",
    txt3:"Implementation of HAZMAT standards US OSHA 29 CFR 1910.120(q) and NFPA 470 in our operational processes.",

    a4:"2025",
    subt4:"Consolidation and leadership",
    txt4:"A consolidated company providing comprehensive solutions in engineering, civil construction, and hazardous materials management."
  },

  vision:{
    title:"Vision",
    text:"To be recognized as a solid and efficient company, contributing to the development of the country through projects with high standards of quality, safety, and environmental care."
  },

  mision:{
    title:"Mission",
    text:"To meet our clients’ needs before, during, and after each project, building long-term relationships based on experience, professionalism, and regulatory compliance."
  },

  why:{
    title:"Why work with us?",
    text:"We offer a comprehensive range of services and solutions aligned with industry realities, covering all aspects related to the services we provide. We comply with national and international regulations, giving our clients the confidence and security that they are receiving the best possible advice and services to successfully carry out any project."
  }
},
  }

}

function translatePage(lang) {
  currentLang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n.split(".");
    let text = translations[lang];

    key.forEach(k => {
      if (text) text = text[k];
    });

    if (text) el.textContent = text;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const langButtons = document.querySelectorAll(".lang-btn");

  langButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.lang);
    });
  });

  const savedLang = localStorage.getItem("lang") || "es";
  setLanguage(savedLang);
});



const toggle = document.querySelector(".navbar__toggle");
const menu = document.querySelector(".navbar__menu");

toggle.addEventListener("click", () => {
  toggle.classList.toggle("active");
  menu.classList.toggle("active");
});

/* Cerrar menú al hacer click en un link */
menu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    toggle.classList.remove("active");
    menu.classList.remove("active");
  });
});
