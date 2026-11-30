export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: ["React", "Livewire", "HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "Desarrollo móvil",
    skills: ["Flutter", "Dart"],
  },
  {
    title: "Backend",
    skills: ["Laravel", "Node.js", "CodeIgniter", "APIs RESTful"],
  },
  {
    title: "Datos e integraciones",
    skills: ["MySQL", "SQL Server", "CyberSource", "Reportes", "Facturación", "Pagos"],
  },
  {
    title: "Entrega y operación",
    skills: [
      "Git/GitHub",
      "Despliegues en HostGator y cPanel",
      "Entornos compartidos y dedicados",
    ],
  },
];

export const softSkills = [
  "Resolución de problemas",
  "Trabajo colaborativo",
  "Comunicación con usuarios y áreas operativas",
  "Organización y seguimiento",
];
