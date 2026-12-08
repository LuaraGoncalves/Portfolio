export const profile = {
  name: "Luara",
  fullName: "Luara",
  role: "Desenvolvedora Back-End .NET e Java",
  photoUrl: "/projects/luara-perfil.jpg",
  email: "luara.goncalvesrocha@outlook.com",
  location: "Brasil",
  githubUrl: "https://github.com/LuaraGoncalves",
  linkedinUrl: "https://www.linkedin.com/in/luaradev/",
  whatsappNumber: "+55 18 99632-4393",
  resumeUrl: null as string | null
};

export const skillGroups = [
  {
    title: "Backend",
    items: ["C#", ".NET", "ASP.NET Core", "Java", "Spring Boot", "Python", "Node.js"]
  },
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "Vue.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS"
    ]
  },
  {
    title: "Banco de Dados",
    items: ["PostgreSQL", "MySQL", "SQL Server"]
  },
  {
    title: "Ferramentas",
    items: [
      "Docker",
      "Git",
      "GitHub",
      "Postman",
      "Swagger",
      "Entity Framework",
      "Prisma"
    ]
  }
];

export const mainTools = [
  { name: "C#", short: "C#", color: "#9b4f96", ink: "#fff" },
  { name: ".NET", short: ".NET", color: "#512bd4", ink: "#fff" },
  { name: "Java", short: "Java", color: "#e76f00", ink: "#fff" },
  { name: "Spring Boot", short: "Spring", color: "#6db33f", ink: "#fff" },
  { name: "SQL Server", short: "SQL", color: "#cc2927", ink: "#fff" },
  { name: "PostgreSQL", short: "PG", color: "#336791", ink: "#fff" },
  { name: "MySQL", short: "MySQL", color: "#00758f", ink: "#fff" },
  { name: "Docker", short: "Docker", color: "#2496ed", ink: "#fff" },
  { name: "Git", short: "Git", color: "#f05032", ink: "#fff" },
  { name: "React", short: "React", color: "#20232a", ink: "#61dafb" },
  { name: "TypeScript", short: "TS", color: "#3178c6", ink: "#fff" },
  { name: "Vue.js", short: "Vue", color: "#35495e", ink: "#42b883" }
];

export const courses = [
  {
    title: "Full Cycle 4.0 Juniors",
    school: "Full Cycle",
    url: "https://plataforma.fullcycle.com.br/courses/289d09f4-2182-4813-9ce0-dd6a8f6a5769/387/221"
  }
];

export type PortfolioProject = {
  id: string;
  title: string;
  image: string;
  imagePosition?: string | null;
  description: string;
  techs: string[];
  githubUrl: string;
  demoUrl: string | null;
  status: string;
  screenshots: string[];
  demoVideoUrl: string | null;
};

export const architecturePractices = [
  { label: "Clean Architecture" },
  { label: "SOLID" },
  { label: "Injeção de Dependência" },
  { label: "APIs REST" },
  { label: "Entity Framework" },
  { label: "Docker" },
  { label: "Autenticação com JWT" },
  { label: "Testes unitários" },
  { label: "CI/CD" }
];
