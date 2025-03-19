import { ResumeData } from "@/models/resumeModel";

// This function would typically fetch data from an API or database
// For now, we'll return mock data
export async function getResumeData(): Promise<ResumeData> {
  // Data from the original server/storage.ts file
  return {
    personalInfo: {
      name: "Rahul Patel",
      email: "rahulpatel.bca10@gmail.com",
      phone: "+91 9904300297",
      summary: "Results-driven .NET Developer with 3+ years of experience in architecting, developing, and optimizing high-performance web applications. Adept at leveraging .NET Core, ASP.NET, MVC, and SQL to build scalable, secure, and maintainable solutions. Strong expertise in third-party API integration, payment gateways, and real-time features using SignalR and Firebase. Proven ability to collaborate with cross-functional teams, drive agile development, and deliver projects on time. Currently expanding expertise in React and Node.js (Express with TypeScript) for full-stack development."
    },
    experience: [
      {
        title: "Software Developer (.NET Developer)",
        company: "Vision Infotech, Navsari",
        location: "Navsari, Gujarat",
        date: "Feb 2024 – Present",
        description: [
          "Analyzed and translated client requirements into structured, efficient, and scalable solutions.",
          "Developed new modules and optimized existing code, reducing latency and enhancing maintainability.",
          "Conducted code reviews and collaborated with teams to maintain best practices and coding standards.",
          "Managed database schema changes and optimized queries, improving data retrieval speed."
        ],
        skills: ["ASP.NET", "MVC", "SQL", "API Integration"]
      },
      {
        title: "Software Developer (.NET Developer)",
        company: "Zibma Infotech, Surat",
        location: "Surat, Gujarat",
        date: "Dec 2021 – Jan 2024",
        description: [
          "Designed and developed Zibma School ERP, a feature-rich school management system used by multiple institutions.",
          "Implemented new features, fixed bugs, and optimized database queries.",
          "Integrated Google Maps API for bus tracking, enhancing real-time monitoring capabilities.",
          "Implemented payment gateways like CCAvenue and PayPal, ensuring secure and seamless transactions.",
          "Collaborated with mobile developers to build API-driven solutions, ensuring smooth cross-platform functionality."
        ],
        skills: ["ASP.NET", "SQL", "API Integration", "SignalR", "Firebase"]
      }
    ],
    projects: [
      {
        title: "VCDoctor - Telehealth Platform",
        description: "A web-based telehealth platform that enables seamless virtual consultations between patients and doctors. The system allows for secure appointment scheduling, real-time communication, and digital prescriptions, improving healthcare accessibility and efficiency. It integrates payment processing and ensures compliance with healthcare standards.",
        technologies: ["ASP.NET MVC", "SQL", "SignalR", "Firebase", "Third Party APIs"]
      },
      {
        title: "HRMS - Human Resource Management System",
        description: "A comprehensive HR management system designed to streamline employee lifecycle processes, including attendance tracking, payroll processing, leave management, and performance evaluations. The platform centralizes workforce data, enhancing decision-making and operational efficiency for HR teams.",
        technologies: ["ASP.NET MVC", "SQL", "JavaScript"]
      },
      {
        title: "Tantu Healthcare",
        description: "A healthcare management platform designed to streamline patient records, doctor appointments, and hospital workflows. It enables digital prescriptions, billing automation, and compliance tracking, improving operational efficiency for healthcare providers.",
        technologies: ["ASP.NET MVC", "SQL", "jQuery", "Bootstrap"]
      },
      {
        title: "Kolabtree - Freelance Marketplace for Scientists",
        description: "A freelance marketplace that connects scientists, researchers, and industry experts with businesses for consulting, research, and data analysis projects. The platform supports project bidding, contract management, and secure payment transactions for seamless collaboration.",
        technologies: ["ASP.NET MVC", "SQL", "JavaScript", "Payment Gateways"]
      },
      {
        title: "Zibma School ERP",
        description: "A comprehensive school management system that digitizes student enrollment, attendance, fee management, exam results, and transportation tracking. It provides an integrated platform for schools, parents, and students, ensuring smooth operations and better communication.",
        technologies: ["ASP.NET MVC", "SQL", "Google Maps API", "SignalR"]
      }
    ],
    skills: {
      frontend: ["HTML", "CSS", "JavaScript", "Typescript", "ReactJS"],
      backend: ["ASP.NET", "MVC", ".NET Core", "REST API", "Entity Framework", "LINQ"],
      databases: ["MSSQL"],
      versionControl: ["GitHub", "TortoiseSVN"],
      tools: ["Visual Studio", "VS Code", "Postman"],
      other: ["Third Party API Integration", "Firebase", "SignalR", "Agile (Scrum, JIRA)"]
    },
    education: [
      {
        degree: "Bachelor of Computer Applications",
        school: "VNSGU",
        location: "Gujarat, India",
        duration: "2017-2020",
        score: "CGPA-6.87/10"
      }
    ]
  };
} 