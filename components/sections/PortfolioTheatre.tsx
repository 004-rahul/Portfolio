"use client";
import {useEffect,useRef,useState} from "react";
import {ArrowUpRight,ArrowLeft,ArrowRight,Code2,Database,Workflow,Cpu,Check,Play,Boxes,Globe,MessagesSquare,Cloud,Wallet,Layers,ShieldCheck,GitBranch} from "lucide-react";

const cases=[
 {id:"delivery",name:"Software delivery",discipline:"PRODUCTION SOFTWARE · ALL THREE ORGANIZATIONS",heading:"From requirements to working software.",lead:"A common engineering workflow I apply across enterprise applications: understand the requirement, design the change, implement it, validate it and support the released feature.",impact:"Requirements → implementation → production",context:"A practical delivery workflow",technology:"C# · .NET · ASP.NET Core/MVC · REST APIs · SQL · Git · QA collaboration",notes:[
  ["Understand the requirement","Worked from client or product requirements through backend implementation, including business rules, existing modules and integration needs."],
  ["Design and implementation","Built and integrated .NET APIs, database changes, background workflows and business functionality across professional products."],
  ["Verification and release","Collaborated with product and QA teams, reviewed or traced code changes and verified the feature before or during release."],
  ["Production support","Worked on production software at Casepoint, Vision Infotech and Zibma Infotech. Maintained existing features, addressed defects and improved processing across applications."]
 ],steps:[
  {label:"Understand",caption:"Requirements and context",detail:"Start with the product requirement, users, business rules and the existing system. Understand what needs to change before implementing it.",tools:"Requirements · product context",icon:Globe},
  {label:"Design",caption:"APIs and data",detail:"Plan API behavior, database changes, integrations and business rules within the application’s existing architecture.",tools:"REST APIs · data modeling",icon:Layers},
  {label:"Build",caption:"Implementation",detail:"Implement the required .NET service, API, business functionality or integration and handle the application’s data.",tools:"C# · .NET · SQL",icon:Code2},
  {label:"Validate",caption:"QA and release",detail:"Verify changes with the team, consider errors and edge cases, and collaborate with QA on the feature or fix.",tools:"Testing · code reviews · QA",icon:ShieldCheck},
  {label:"Support",caption:"Production",detail:"Maintain released functionality and investigate bugs or performance issues as production requirements evolve.",tools:"Production support · debugging",icon:GitBranch}
 ],contexts:["eDiscovery / LegalTech","Telehealth","HR & payroll","School ERP"]},
 {id:"integration",name:"Application integrations",discipline:"REAL-TIME · CLOUD · EXTERNAL SERVICES",heading:"Connect applications with the right capabilities.",lead:"Integrate external services and messaging into product workflows, from real-time chat and video to payments, notifications and AWS event processing.",impact:"Application → integration → capability",context:"Common integration approach across different products",technology:"REST APIs · SignalR · Firebase · Vonage · Stripe · PayPal · CCAvenue · AWS SES/EventBridge/SQS · Google Maps",notes:[
  ["Application context","Developed web and mobile APIs and integrated external capabilities according to the product requirement."],
  ["Real-time and communications","Implemented SignalR one-to-one chat, Firebase Cloud Messaging call notifications and Vonage video consultations in VCDoctor."],
  ["Payments and other services","Integrated Stripe and PayPal in VCDoctor; PayPal, CCAvenue, Firebase and Google Maps in the School ERP."],
  ["Cloud messaging","Used AWS SES, EventBridge and concurrent SQS consumers in Casepoint’s email processing workflow."]
 ],steps:[
  {label:"Product need",caption:"Choose a capability",detail:"Identify the required application capability: real-time communication, payment processing, notification, tracking or asynchronous messaging.",tools:"Business requirements",icon:Globe},
  {label:"Connect",caption:"Service integration",detail:"Integrate the selected provider or messaging service into the application’s backend in line with its interface and workflow.",tools:"REST APIs · external integrations",icon:Boxes},
  {label:"Implement",caption:"Application feature",detail:"Connect the service to the product functionality, such as a chat, video consultation, payment, notification or asynchronous processing workflow.",tools:"SignalR · AWS · payments",icon:Workflow},
  {label:"Verify",caption:"Product behavior",detail:"Verify the application feature with the wider product and QA context rather than presenting the integration as an isolated demo.",tools:"Testing · application delivery",icon:ShieldCheck}
 ],contexts:["VCDoctor telehealth","Zibma School ERP","Casepoint legal technology"]},
 {id:"ai",name:"Applied AI",discipline:"APPLICATION-LEVEL AI · CASEPOINT",heading:"Bring LLM capabilities into real workflows.",lead:"Integrate model capabilities within the existing investigation application, preserving the case context and staged processing of findings.",impact:"Context → model → findings → report",context:"A conceptual overview of actual professional feature contributions",technology:"vLLM · structured LLM inputs/outputs · hierarchical summarization · .NET",notes:[
  ["AI Investigator integration","Integrated vLLM using prompts developed by the Python team to assist case analysis, key term discovery, and identification of potential witnesses and people of interest."],
  ["Findings summarization","Built the feature for summarizing material selected for a finding, with case context included in batches and summaries merged in stages."],
  ["Reporting","Co-developed the feature that consolidates investigation findings into a final report."],
  ["Scope","The workflow shows application-level contributions, not a reproduction of internal Casepoint architecture, internal UI or customer information."]
 ],steps:[
  {label:"Context",caption:"Investigation need",detail:"Use existing case context and investigation prompts to support the application's analysis workflow.",tools:"Case context · provided prompts",icon:Layers},
  {label:"Integrate",caption:"Model capability",detail:"Integrated vLLM with the AI Investigator Agent to assist in analyzing context, key terms and potential people of interest.",tools:"vLLM · application integration",icon:Cpu},
  {label:"Summarize",caption:"Finding-specific material",detail:"Built batch summarization for selected material associated with a finding. Included case context and merged summaries through stages.",tools:"Structured inputs and outputs · summarization",icon:Boxes},
  {label:"Report",caption:"Consolidated findings",detail:"Co-developed the feature that turns investigation findings into a final report.",tools:"Investigation workflow · reporting",icon:Workflow}
 ],contexts:["Casepoint AI Investigator","Findings summarization","Final report generation"]},
 {id:"data",name:"Data & production",discipline:"DATABASES · LARGE DOCUMENT COLLECTIONS · REPORTING",heading:"Work with data in production applications.",lead:"Improve and maintain the data operations behind product features, from document ingestion and eligibility counting to employee and school reports.",impact:"Access → query → validation → support",context:"A common workflow for data-oriented backend work",technology:"SQL Server · PostgreSQL · T-SQL · stored procedures · indexing · pagination · execution plans",notes:[
  ["Data access","Worked with SQL-backed business features and reports, as well as high-volume document processing in eDiscovery."],
  ["Query and index work","Used SQL Server and PostgreSQL execution plans for query and index tuning. Combined repeated query executions where set-based operations were appropriate."],
  ["Application reports","Worked on stored procedures and server-side pagination for HRMS and school-report workflows."],
  ["Production","Maintained data-oriented features across production projects, validating results and addressing defects alongside other application work."]
 ],steps:[
  {label:"Understand",caption:"Data requirements",detail:"Understand the records, document collections, filters, counts or reports needed by the application feature.",tools:"Data requirements · SQL",icon:Database},
  {label:"Inspect",caption:"Query and execution",detail:"Review the existing SQL, stored procedures or execution plans when maintaining or improving database operations.",tools:"SQL Server · PostgreSQL",icon:Code2},
  {label:"Implement",caption:"Data operation",detail:"Implement query logic, set-based operations, indexes or pagination as appropriate to the requirement.",tools:"T-SQL · indexing · pagination",icon:Layers},
  {label:"Validate",caption:"Correct results",detail:"Verify the results and application behavior with the relevant dataset and product requirements, then support the released feature.",tools:"Query verification · production support",icon:ShieldCheck}
 ],contexts:["Casepoint document collections","HRMS employee/payroll","Zibma ERP reporting"]}
] as const;

const categoryIcons=[Code2,Workflow,Cpu,Database];
const integrationGroups=[
 {key:"Real-time",icon:MessagesSquare,text:"SignalR · Firebase Cloud Messaging · Vonage",domain:"VCDoctor / telehealth"},
 {key:"Cloud messaging",icon:Cloud,text:"Amazon SES · EventBridge · SQS",domain:"Casepoint / legal technology"},
 {key:"Payments",icon:Wallet,text:"Stripe · PayPal · CCAvenue",domain:"VCDoctor & Zibma School ERP"},
 {key:"Other services",icon:Globe,text:"Firebase · Google Maps",domain:"Zibma School ERP"}
];

export function PortfolioTheatre({paused,onOpenDetail}:{paused:boolean,onOpenDetail:(n:number)=>void}){
 const [active,setActive]=useState(0),[step,setStep]=useState(0),[replay,setReplay]=useState(false),[engaged,setEngaged]=useState(false),[group,setGroup]=useState(0);
 const stageRef=useRef<HTMLElement>(null);const c=cases[active];const selected=c.steps[step];const Icon=selected.icon;
 useEffect(()=>{const el=stageRef.current;if(!el)return;const io=new IntersectionObserver(entries=>setEngaged(!!entries[0]?.isIntersecting),{threshold:.15});io.observe(el);return()=>io.disconnect()},[]);
 useEffect(()=>{if(!replay||paused||!engaged)return;const t=window.setTimeout(()=>{if(step>=c.steps.length-1)setReplay(false);else setStep(v=>v+1)},1900);return()=>window.clearTimeout(t)},[replay,paused,engaged,step,c.steps.length]);
 const choose=(i:number)=>{setActive((i+cases.length)%cases.length);setStep(0);setReplay(false);setGroup(0);};
 return <section className="workflow-theatre" id="work-scenes" ref={stageRef} aria-label="Engineering workflows">
   <div className="workflow-top"><div><span className="micro">HOW I WORK</span><h3>Engineering in practice.</h3></div><span className="workflow-count">0{active+1} / 0{cases.length}</span></div>
   <div className="workflow-tabs" role="group" aria-label="Engineering workflow categories">{cases.map((item,i)=>{const I=categoryIcons[i];return <button key={item.id} className={i===active?"active":""} aria-pressed={i===active} onClick={()=>choose(i)}><I size={21}/><span>{item.name}</span><small>0{i+1}</small></button>})}</div>
   <div key={c.id} className="workflow-panel glass-surface">
     <div className="workflow-head"><div><span className="micro workflow-discipline">{c.discipline}</span><h4>{c.heading}</h4><p>{c.lead}</p></div><button className="glass-btn detail-link" onClick={()=>onOpenDetail(active)}>Professional context <ArrowUpRight size={17}/></button></div>
     <div className="process-caption"><span>CONCEPTUAL WORKFLOW / PROFESSIONAL APPROACH</span><button onClick={()=>{setStep(0);setReplay(!paused)}} className="replay-button"><Play size={15}/> {replay?"Replay from start":"Play the workflow"}</button></div>
     <div className="workflow-track" style={{"--steps":c.steps.length} as React.CSSProperties}>
       {c.steps.map((s,i)=>{const StepIcon=s.icon;return <button key={s.label} className={"glass-step "+(step===i?"selected":step>i?"completed":"")} aria-pressed={step===i} onClick={()=>{setStep(i);setReplay(false)}}><span className="step-icon"><StepIcon size={26} strokeWidth={1.6}/>{step>i&&<span className="step-check"><Check size={11}/></span>}</span><span className="step-index">0{i+1}</span><strong>{s.label}</strong><small>{s.caption}</small><span className="step-edge"/></button>})}
     </div>
     <div className="workflow-details" key={c.id+"-"+step}><div className="detail-glyph"><Icon size={37} strokeWidth={1.4}/></div><div><span className="micro">STEP 0{step+1} / 0{c.steps.length}</span><h5>{selected.caption}</h5><p>{selected.detail}</p></div><span className="workflow-tools">{selected.tools}</span></div>
     {c.id==="integration"&&<div className="integration-explore"><div className="integration-selector" role="group" aria-label="Integration capabilities">{integrationGroups.map((g,i)=>{const G=g.icon;return <button key={g.key} aria-pressed={group===i} onClick={()=>setGroup(i)}><G size={17}/>{g.key}</button>})}</div><div className="integration-evidence" key={group}><span>{integrationGroups[group].domain}</span><b>{integrationGroups[group].text}</b></div></div>}
     <div className="workflow-context"><span>APPLIED IN / PROFESSIONAL CONTEXT</span><div>{c.contexts.map(x=><span key={x}>{x}</span>)}</div></div>
   </div>
   <div className="workflow-footer"><span>Illustrative common workflows, not internal architecture.</span><div><button aria-label="Previous workflow" onClick={()=>choose(active-1)}><ArrowLeft size={20}/></button><span>0{active+1} of 0{cases.length}</span><button aria-label="Next workflow" onClick={()=>choose(active+1)}><ArrowRight size={20}/></button></div></div>
 </section>;
}
export {cases};
