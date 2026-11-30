import type { ImageMetadata } from "astro";
import ccnnLoginScreenshot from "../assets/project-evidence/ccnn-login.png";
import billingHistoryScreenshot from "../assets/project-evidence/facturacion-historial.png";
import billingPointOfSaleScreenshot from "../assets/project-evidence/facturacion-punto-venta.png";

export interface Project {
  title: string;
  period?: string;
  description: string;
  technologies: string[];
  startDate?: string;
  achievement?: string;
  evidence?: ProjectEvidence[];
}

export interface ProjectEvidence {
  image: ImageMetadata;
  alt: string;
  caption: string;
}

export function getProjectId(project: Project): string {
  const slug = project.title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `proyecto-${slug}`;
}

export const projects: Project[] = [
  {
    startDate: "2025-11",
    achievement:
      "Desarrollo full stack, reportes académicos, filtros por fecha e integración segura de pagos.",
    title: "Sistema de Gestión Académica CCNN",
    period: "Nov 2025 – Ago 2026",
    description:
      "Desarrollo full stack, reportes académicos, filtros por fecha e integración de pagos CyberSource 3-D Secure. También reforcé la autenticación y los permisos por rol.",
    technologies: ["React", "Node.js", "SQL Server", "CyberSource"],
    evidence: [
      {
        image: ccnnLoginScreenshot,
        alt: "Pantalla de inicio de sesión del Sistema de Gestión Académica CCNN.",
        caption: "Pantalla de acceso al sistema académico CCNN",
      },
    ],
  },
  {
    title: "Identific",
    description:
      "Módulos de facturación y autorizaciones, con notificaciones en tiempo real para mejorar el seguimiento de los procesos.",
    technologies: ["Laravel", "Livewire", "MySQL"],
  },
  {
    startDate: "2026-05",
achievement: "Sesiones y cierres de caja con reportes de fin de día por método de pago.",
    title: "Facturación de productos perecederos",
    period: "May – Sep 2026",
    description:
      "Sesiones y cierres de caja, reportes por método de pago, tipo de cambio USD, impresión de comprobantes, roles y respaldos.",
    technologies: ["PHP", "Laravel 12", "Livewire 3"],
    evidence: [
      {
        image: billingHistoryScreenshot,
        alt: "Historial de ventas con facturas emitidas, fecha, estado y totales.",
        caption: "Historial de ventas",
      },
      {
        image: billingPointOfSaleScreenshot,
        alt: "Punto de venta con catálogo de artículos y detalle de la venta actual.",
        caption: "Catálogo de artículos y detalle de venta",
      },
    ],
  },
  {
    startDate: "2025-09",
    achievement:
      "Captura de peso mediante escaneo, gestión de traslados e impresión térmica de comprobantes.",
    title: "RMP logística e inventario",
    period: "Sep 2025 – Nov 2026",
    description:
      "Escaneo GS1-128 con extracción de peso, gestión de traslados, persistencia local, reportes e impresión térmica de comprobantes.",
    technologies: ["Flutter", "Dart", "SQLite", "Drift"],
  },
  {
    startDate: "2026-08",
    achievement:
      "Notificaciones en tiempo real y avisos push para facilitar el seguimiento de tickets.",
    title: "Ticket Ventas y mesa de ayuda",
    period: "Ago – Sep 2026",
    description:
      "Notificaciones en tiempo real, filtros de tickets, renovación de sesión y creación de solicitudes para el área de mecánica.",
    technologies: ["Flutter", "WebSockets", "Firebase", "FCM"],
  },
];
