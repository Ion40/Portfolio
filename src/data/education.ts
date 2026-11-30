export interface EducationEntry {
  title: string;
  institution: string;
  period?: string;
  location?: string;
}

export const education: EducationEntry[] = [
  {
    title: "Ingeniería en Sistemas de Información",
    institution: "UNAN-FAREM-CARAZO",
    period: "2011–2016",
  },
  {
    title: "Bachillerato",
    institution: "Instituto Juan XXIII",
    period: "2006–2010",
    location: "San Marcos, Carazo",
  },
];

export const additionalStudies: EducationEntry[] = [
  {
    title: "Curso de inglés básico",
    institution: "INATEC",
  },
  {
    title: "Curso de inglés avanzado",
    institution: "INATEC",
  },
];
