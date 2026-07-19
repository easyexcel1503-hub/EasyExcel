// ========================================
// METHODS & FRAMEWORKS - EDIT THIS FILE!
// ========================================
// Replace with YOUR consulting methodologies

const METHODS = [
    {
        id: 1,
        title: "8-Step Problem Solving Framework",
        description: "Systematic approach to understand and solve business problems",
        icon: "🎯",
        purpose: "Transform complex problems into practical solutions",
        whenToUse: "When faced with operational challenges needing systematic analysis",
        steps: [
            {number: 1, name: "Define the Problem", description: "Clearly state what's happening and its impact"},
            {number: 2, name: "Gather Data", description: "Collect facts, figures, and evidence"},
            {number: 3, name: "Root Cause Analysis", description: "Dig deeper to find real cause, not just symptoms"},
            {number: 4, name: "Develop Solutions", description: "Create multiple solution options"},
            {number: 5, name: "Evaluate Options", description: "Analyze pros, cons, and feasibility"},
            {number: 6, name: "Implement Solution", description: "Execute the chosen solution"},
            {number: 7, name: "Track Results", description: "Monitor and measure outcomes"},
            {number: 8, name: "Learn & Improve", description: "Document lessons and improve process"}
        ],
        example: "Factory had inventory discrepancies. Looked like counting errors (symptom). Real problem: no centralized system, 15 people in different spreadsheets (root cause). Solution: centralized tracking system, not better counters. Result: 99%+ accuracy.",
        keywords: ["Problem Solving", "Root Cause", "Systematic", "Implementation"]
    },
    {
        id: 2,
        title: "Current-State to Future-State Process Mapping",
        description: "Visual methodology for analyzing and improving processes",
        icon: "🗺️",
        purpose: "Understand current processes deeply and design improvements",
        whenToUse: "When redesigning workflows, improving efficiency, or standardizing procedures",
        steps: [
            {number: 1, name: "Map Current-State", description: "Document exactly how it works today"},
            {number: 2, name: "Identify Waste", description: "Find steps that don't add value"},
            {number: 3, name: "Analyze Bottlenecks", description: "Locate process delays and slowdowns"},
            {number: 4, name: "Design Future-State", description: "Create improved process design"},
            {number: 5, name: "Plan Transition", description: "Develop implementation roadmap"},
            {number: 6, name: "Execute & Train", description: "Implement and train staff"}
        ],
        example: "Order-to-delivery took 10 days. Mapping showed: only 3 days actual work, 7 days waiting (approvals, checks, scheduling). Eliminated delays: 3 day cycle achieved same quality in 1/3 time.",
        keywords: ["Process Mapping", "Value Stream", "Waste Elimination", "Workflow Design"]
    },
    {
        id: 3,
        title: "Data Quality & Structure Framework",
        description: "Systematic approach to organizing and improving data",
        icon: "📊",
        purpose: "Create reliable, usable data for analytics and decision-making",
        whenToUse: "When data is inconsistent, unreliable, or not actionable",
        steps: [
            {number: 1, name: "Audit Current Data", description: "Assess quality and structure"},
            {number: 2, name: "Define Standards", description: "Create data definitions and formats"},
            {number: 3, name: "Design Structure", description: "Organize data logically"},
            {number: 4, name: "Clean Data", description: "Fix errors and inconsistencies"},
            {number: 5, name: "Implement Controls", description: "Set up validation rules"},
            {number: 6, name: "Monitor Quality", description: "Track and maintain quality"}
        ],
        example: "Company had revenue data in 3 different systems with different definitions. Audits revealed inconsistencies. Standardized definitions, created single source of truth, implemented validation. Result: consistent, trusted data enabling better analysis.",
        keywords: ["Data Quality", "Structure", "Validation", "Governance"]
    },
    {
        id: 4,
        title: "MIS Design & Implementation Framework",
        description: "Comprehensive approach to building management information systems",
        icon: "📈",
        purpose: "Create systems providing real-time business intelligence",
        whenToUse: "When leadership needs better visibility into business performance",
        steps: [
            {number: 1, name: "Requirements Gathering", description: "Understand what metrics matter"},
            {number: 2, name: "System Architecture", description: "Design data flow and structure"},
            {number: 3, name: "Dashboard Design", description: "Create visual representations"},
            {number: 4, name: "Data Integration", description: "Connect all relevant sources"},
            {number: 5, name: "Automation Setup", description: "Implement automated updates"},
            {number: 6, name: "Testing & Rollout", description: "Validate and deploy"}
        ],
        example: "Company had sales data scattered. Created MIS connecting CRM, finance, forecasting. Built automated dashboard with revenue, pipeline, forecast, team performance. Result: leadership can see entire business in real-time.",
        keywords: ["MIS", "Business Intelligence", "Dashboard", "Real-time Reporting"]
    },
    {
        id: 5,
        title: "System Requirements Analysis",
        description: "Methodology for defining what systems need to do",
        icon: "🔍",
        purpose: "Ensure custom systems meet actual business needs",
        whenToUse: "Before building or implementing any new system",
        steps: [
            {number: 1, name: "Stakeholder Interviews", description: "Talk to all users and stakeholders"},
            {number: 2, name: "Process Analysis", description: "Understand how work currently flows"},
            {number: 3, name: "Problem Identification", description: "Identify specific pain points"},
            {number: 4, name: "Requirements Definition", description: "Document what system must do"},
            {number: 5, name: "Validation", description: "Get stakeholder buy-in"},
            {number: 6, name: "Prioritization", description: "Determine must-haves vs nice-to-haves"}
        ],
        example: "Client wanted inventory system. Requirements analysis revealed: need real-time tracking, automated alerts, production integration, cost analysis. Not just 'an inventory system' but specific capabilities. Result: built exactly what was needed.",
        keywords: ["Requirements", "Analysis", "Specifications", "System Design"]
    },
    {
        id: 6,
        title: "Automation Opportunity Assessment",
        description: "Framework for identifying and prioritizing automation opportunities",
        icon: "⚡",
        purpose: "Systematically find where automation saves most time and cost",
        whenToUse: "When looking to eliminate repetitive manual work",
        steps: [
            {number: 1, name: "Process Inventory", description: "List all business processes"},
            {number: 2, name: "Time & Frequency Analysis", description: "Measure how often and how long"},
            {number: 3, name: "Automation Feasibility", description: "Assess what can be automated"},
            {number: 4, name: "Impact Assessment", description: "Calculate time and cost savings"},
            {number: 5, name: "Prioritization Matrix", description: "Rank by savings vs complexity"},
            {number: 6, name: "Implementation Planning", description: "Plan automation rollout"}
        ],
        example: "Finance team spent 40 hours/week on manual tasks. Assessed all processes. Found: expense entry (30% automatable), data entry (80% automatable), approvals (60% automatable). Prioritized by impact: saved 20 hours/week in first 3 months.",
        keywords: ["Automation", "Efficiency", "Time Savings", "ROI Analysis"]
    }
];
