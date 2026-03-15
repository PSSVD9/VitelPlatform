import { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    nav: {
      platform: 'Platform',
      products: 'Products',
      solutions: 'Solutions',
      industries: 'Industries',
      developers: 'Developers',
      partners: 'Partners',
      resources: 'Resources',
      company: 'Company',
      startFree: 'Start Free',
      bookDemo: 'Book Demo'
    },
    hero: {
      headline: 'The AI Business Cloud Platform',
      subheadline: 'Communications, AI digital employees, automation, and enterprise applications built into one intelligent ecosystem.',
      cta1: 'Start Free',
      cta2: 'Book Demo'
    },
    trust: {
      companies: 'Companies Using Platform',
      conversations: 'AI Conversations Processed',
      countries: 'Countries Served'
    },
    platform: {
      title: 'Platform Architecture',
      subtitle: 'One intelligent ecosystem powering your entire business'
    },
    clouds: {
      communication: {
        name: 'Communication Cloud',
        description: 'Unified business communications across voice, video, messaging, and contact center.'
      },
      aiWorkforce: {
        name: 'AI Workforce Cloud',
        description: 'Deploy intelligent AI digital employees that work 24/7 across your organization.'
      },
      growth: {
        name: 'Growth Cloud',
        description: 'Marketing automation, lead generation, and customer engagement at scale.'
      },
      hrPayroll: {
        name: 'HR & Payroll Cloud',
        description: 'Complete workforce management from onboarding to payroll processing.'
      },
      talent: {
        name: 'Talent Cloud',
        description: 'AI-powered recruitment and talent acquisition platform.'
      },
      development: {
        name: 'Development Cloud',
        description: 'APIs, SDKs, and developer tools to build on our platform.'
      }
    },
    aiEmployees: {
      title: 'AI Digital Employees',
      subtitle: 'Intelligent agents that transform how work gets done',
      receptionist: 'AI Receptionist',
      salesAgent: 'AI Sales Agent',
      supportAgent: 'AI Support Agent',
      recruitingAgent: 'AI Recruiting Agent',
      appointmentSetter: 'AI Appointment Setter'
    },
    footer: {
      tagline: 'The Operating System for Business',
      copyright: '© 2026 VitelGlobal. All rights reserved.'
    }
  },
  es: {
    nav: {
      platform: 'Plataforma',
      products: 'Productos',
      solutions: 'Soluciones',
      industries: 'Industrias',
      developers: 'Desarrolladores',
      partners: 'Socios',
      resources: 'Recursos',
      company: 'Empresa',
      startFree: 'Empezar Gratis',
      bookDemo: 'Reservar Demo'
    },
    hero: {
      headline: 'La Plataforma de Nube Empresarial de IA',
      subheadline: 'Comunicaciones, empleados digitales de IA, automatización y aplicaciones empresariales integradas en un ecosistema inteligente.',
      cta1: 'Empezar Gratis',
      cta2: 'Reservar Demo'
    },
    trust: {
      companies: 'Empresas Usando la Plataforma',
      conversations: 'Conversaciones de IA Procesadas',
      countries: 'Países Servidos'
    },
    platform: {
      title: 'Arquitectura de Plataforma',
      subtitle: 'Un ecosistema inteligente que impulsa todo tu negocio'
    },
    clouds: {
      communication: {
        name: 'Cloud de Comunicaciones',
        description: 'Comunicaciones empresariales unificadas en voz, video, mensajería y centro de contacto.'
      },
      aiWorkforce: {
        name: 'Cloud de Fuerza Laboral IA',
        description: 'Implementa empleados digitales inteligentes que trabajan 24/7 en tu organización.'
      },
      growth: {
        name: 'Cloud de Crecimiento',
        description: 'Automatización de marketing, generación de leads y engagement de clientes a escala.'
      },
      hrPayroll: {
        name: 'Cloud de RRHH y Nómina',
        description: 'Gestión completa de la fuerza laboral desde onboarding hasta procesamiento de nómina.'
      },
      talent: {
        name: 'Cloud de Talento',
        description: 'Plataforma de reclutamiento y adquisición de talento impulsada por IA.'
      },
      development: {
        name: 'Cloud de Desarrollo',
        description: 'APIs, SDKs y herramientas de desarrollador para construir en nuestra plataforma.'
      }
    },
    aiEmployees: {
      title: 'Empleados Digitales de IA',
      subtitle: 'Agentes inteligentes que transforman cómo se realiza el trabajo',
      receptionist: 'Recepcionista IA',
      salesAgent: 'Agente de Ventas IA',
      supportAgent: 'Agente de Soporte IA',
      recruitingAgent: 'Agente de Reclutamiento IA',
      appointmentSetter: 'Programador de Citas IA'
    },
    footer: {
      tagline: 'El Sistema Operativo para Negocios',
      copyright: '© 2026 VitelGlobal. Todos los derechos reservados.'
    }
  },
  fr: {
    nav: {
      platform: 'Plateforme',
      products: 'Produits',
      solutions: 'Solutions',
      industries: 'Industries',
      developers: 'Développeurs',
      partners: 'Partenaires',
      resources: 'Ressources',
      company: 'Entreprise',
      startFree: 'Commencer Gratuit',
      bookDemo: 'Réserver Démo'
    },
    hero: {
      headline: 'La Plateforme Cloud Business IA',
      subheadline: 'Communications, employés numériques IA, automatisation et applications d\'entreprise dans un écosystème intelligent.',
      cta1: 'Commencer Gratuit',
      cta2: 'Réserver Démo'
    },
    trust: {
      companies: 'Entreprises Utilisant la Plateforme',
      conversations: 'Conversations IA Traitées',
      countries: 'Pays Servis'
    },
    platform: {
      title: 'Architecture de Plateforme',
      subtitle: 'Un écosystème intelligent alimentant toute votre entreprise'
    },
    clouds: {
      communication: {
        name: 'Cloud Communications',
        description: 'Communications d\'entreprise unifiées: voix, vidéo, messagerie et centre de contact.'
      },
      aiWorkforce: {
        name: 'Cloud Main-d\'œuvre IA',
        description: 'Déployez des employés numériques intelligents qui travaillent 24h/24.'
      },
      growth: {
        name: 'Cloud Croissance',
        description: 'Automatisation marketing, génération de leads et engagement client à grande échelle.'
      },
      hrPayroll: {
        name: 'Cloud RH & Paie',
        description: 'Gestion complète des effectifs de l\'intégration au traitement de la paie.'
      },
      talent: {
        name: 'Cloud Talent',
        description: 'Plateforme de recrutement et d\'acquisition de talents propulsée par l\'IA.'
      },
      development: {
        name: 'Cloud Développement',
        description: 'APIs, SDKs et outils développeur pour construire sur notre plateforme.'
      }
    },
    aiEmployees: {
      title: 'Employés Numériques IA',
      subtitle: 'Des agents intelligents qui transforment le travail',
      receptionist: 'Réceptionniste IA',
      salesAgent: 'Agent Commercial IA',
      supportAgent: 'Agent Support IA',
      recruitingAgent: 'Agent Recrutement IA',
      appointmentSetter: 'Planificateur RDV IA'
    },
    footer: {
      tagline: 'Le Système d\'Exploitation pour les Entreprises',
      copyright: '© 2026 VitelGlobal. Tous droits réservés.'
    }
  },
  de: {
    nav: {
      platform: 'Plattform',
      products: 'Produkte',
      solutions: 'Lösungen',
      industries: 'Branchen',
      developers: 'Entwickler',
      partners: 'Partner',
      resources: 'Ressourcen',
      company: 'Unternehmen',
      startFree: 'Kostenlos Starten',
      bookDemo: 'Demo Buchen'
    },
    hero: {
      headline: 'Die KI Business Cloud Plattform',
      subheadline: 'Kommunikation, KI-Digitalmitarbeiter, Automatisierung und Unternehmensanwendungen in einem intelligenten Ökosystem.',
      cta1: 'Kostenlos Starten',
      cta2: 'Demo Buchen'
    },
    trust: {
      companies: 'Unternehmen Nutzen die Plattform',
      conversations: 'KI-Gespräche Verarbeitet',
      countries: 'Länder Bedient'
    },
    platform: {
      title: 'Plattform-Architektur',
      subtitle: 'Ein intelligentes Ökosystem für Ihr gesamtes Unternehmen'
    },
    clouds: {
      communication: {
        name: 'Kommunikations-Cloud',
        description: 'Vereinheitlichte Geschäftskommunikation über Sprache, Video, Messaging und Contact Center.'
      },
      aiWorkforce: {
        name: 'KI-Workforce-Cloud',
        description: 'Setzen Sie intelligente digitale KI-Mitarbeiter ein, die rund um die Uhr arbeiten.'
      },
      growth: {
        name: 'Wachstums-Cloud',
        description: 'Marketing-Automatisierung, Lead-Generierung und Kundenengagement im großen Maßstab.'
      },
      hrPayroll: {
        name: 'HR & Gehalts-Cloud',
        description: 'Komplettes Workforce-Management vom Onboarding bis zur Gehaltsabrechnung.'
      },
      talent: {
        name: 'Talent-Cloud',
        description: 'KI-gestützte Rekrutierungs- und Talentakquisitions-Plattform.'
      },
      development: {
        name: 'Entwickler-Cloud',
        description: 'APIs, SDKs und Entwicklertools zum Bauen auf unserer Plattform.'
      }
    },
    aiEmployees: {
      title: 'Digitale KI-Mitarbeiter',
      subtitle: 'Intelligente Agenten, die die Arbeit transformieren',
      receptionist: 'KI-Rezeptionist',
      salesAgent: 'KI-Vertriebsagent',
      supportAgent: 'KI-Support-Agent',
      recruitingAgent: 'KI-Recruiting-Agent',
      appointmentSetter: 'KI-Terminplaner'
    },
    footer: {
      tagline: 'Das Betriebssystem für Unternehmen',
      copyright: '© 2026 VitelGlobal. Alle Rechte vorbehalten.'
    }
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('vitelglobal-lang') || 'en';
    }
    return 'en';
  });

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('vitelglobal-lang', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, t, changeLanguage, languages: Object.keys(translations) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
