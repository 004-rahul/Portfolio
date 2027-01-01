import { ResumeData } from "@/models/resumeModel";
export async function getResumeData(): Promise<ResumeData> {
  return {
    personalInfo: { name: "Rahul Patel", email: "rahulpatel.dev.in@gmail.com", summary: "Software Engineer with five years of production experience across eDiscovery, telehealth, HR systems and education. Works on backend APIs, applied AI, data performance, cloud messaging and third-party integrations." },
    experience: [
      {title:"Software Engineer",company:"Casepoint",location:"Surat, India",date:"May 2025 – Present",description:["Integrated vLLM into the AI Investigator Agent and built hierarchical document summarization; co-developed final report generation.","Reduced email processing time per run from 7–10 hours to 1–1.5 hours using SES, EventBridge and concurrent SQS consumers.","Combined 11 SQL queries into two set-based executions; 6 million documents took 3–4 minutes versus 15–20 minutes for 3 million.","Contributed to English-to-French multilingual processing within the FOIA module; tuned SQL Server and PostgreSQL queries separately."],skills:["C#", ".NET","vLLM","AWS","SQL Server","PostgreSQL"]},
      {title:"Junior .NET Developer",company:"Vision Infotech",location:"Navsari, India",date:"Feb 2024 – Apr 2025",description:["Built VCDoctor REST APIs and SignalR chat, Firebase notifications, Vonage video and Stripe/PayPal payments.","Developed HRMS employee and payroll APIs; optimized SQL and added server-side pagination."],skills:[".NET Core","REST APIs","SignalR","SQL Server","Firebase"]},
      {title:".NET Developer",company:"Zibma Infotech",location:"Surat, India",date:"Dec 2021 – Jan 2024",description:["Built school ERP .NET Core Web APIs with role-based access and custom reports.","Tuned stored procedures and paginated reports for more than 100,000 records.","Integrated Firebase, Google Maps, PayPal and CCAvenue."],skills:[".NET Core","ASP.NET","SQL Server","REST APIs"]}
    ],
    projects:[
      {title:"FOIA multilingual processing",description:"Contributed to English-to-French multilingual content processing within the FOIA module.",technologies:["C#",".NET","Multilingual content processing"]},
      {title:"Event-driven email processing",description:"Professional work at Casepoint: SES, EventBridge and concurrent SQS consumers replaced a sequential job.",technologies:["AWS SES","EventBridge","SQS",".NET"]},
      {title:"AI Investigator",description:"Professional work at Casepoint: vLLM integration, staged document summaries and final report generation.",technologies:["vLLM","Structured LLM inputs and outputs","Hierarchical summarization"]},
      {title:"Document eligibility counts",description:"Professional work at Casepoint: optimized SQL query execution for embedding eligibility counts.",technologies:["SQL Server","PostgreSQL","T-SQL"]},
      {title:"VCDoctor",description:"Telehealth APIs, messaging, video consultations and payments.",technologies:[".NET","SignalR","Firebase","Vonage","Stripe","PayPal"]},
      {title:"HRMS",description:"Employee and payroll APIs and data retrieval optimization.",technologies:[".NET Core","SQL Server","Angular"]},
      {title:"School ERP",description:"Role-based access, custom reports, payment and notification integrations.",technologies:[".NET Core","SQL Server","Firebase","Google Maps"]}
    ],
    skills:{frontend:["HTML","CSS","JavaScript"],backend:["C#",".NET Core",".NET Framework","ASP.NET Core","ASP.NET MVC","EF Core","LINQ","REST APIs"],databases:["SQL Server","PostgreSQL","T-SQL","Redis"],versionControl:["Git","GitHub"],tools:["Postman","Swagger","xUnit","Azure DevOps"],other:["AWS SES","EventBridge","SQS","RabbitMQ","SignalR","WebSockets","OAuth 2.0","JWT","vLLM","Structured LLM inputs and outputs","Hierarchical summarization"]},
    education:[{degree:"Bachelor of Computer Applications",school:"Veer Narmad South Gujarat University",location:"Surat, India",duration:"2017–2020",score:""}]
  };
}
