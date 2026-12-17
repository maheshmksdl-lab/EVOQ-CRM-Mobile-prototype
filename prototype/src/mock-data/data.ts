// Local mock data for the EVOQ CRM mobile DESIGN prototype.
// Lead and Deal records are lifted from the web app's lib/crmData.ts sample data so the
// mobile design shows the same vocabulary. Contacts, Accounts, Tasks and Reports reuse the
// names that appear in the web app's sample data and drawers.

export type LeadStatus = "New" | "Contacted" | "Qualified" | "In Progress" | "Lost" | "Unqualified";
export const LEAD_STATUSES: LeadStatus[] = ["New", "Contacted", "Qualified", "In Progress", "Lost", "Unqualified"];
export const LEAD_SOURCES = ["Web", "Referral", "Cold Call", "Advertisement", "Trade Show", "Word of Mouth", "Partner", "Other"];
export const RATINGS = ["Hot", "Warm", "Cold"];
export const SALUTATIONS = ["Mr.", "Mrs.", "Ms.", "Dr.", "Prof."];
export const OWNERS = ["PM SDL", "SE User 1", "Admin"];
export const INDUSTRIES = ["Aerospace", "Agriculture", "Banking", "Communications", "Construction", "Education", "Electronics", "Energy", "Finance", "Food & Beverage", "Government", "Healthcare", "Hospitality", "Insurance", "Technology", "Real Estate", "Retail", "Other"];
export const ACCOUNT_TYPES = ["Analyst", "Competitor", "Customer", "Distributor", "Integrator", "Investor", "Individual", "Other", "Partner", "Press", "Prospect", "Reseller", "Supplier", "Vendor"];
export const COUNTRIES = ["India", "United States", "United Kingdom", "Singapore", "Australia", "UAE", "Other"];
export const STATES = ["Andhra Pradesh", "Delhi", "Gujarat", "Karnataka", "Kerala", "Maharashtra", "Tamil Nadu", "Telangana", "Other"];

export interface Lead {
  id: number; salutation?: string; name: string; company: string; title?: string; email: string; phone?: string; mobile: string;
  website?: string; status: LeadStatus; owner: string; created: string; leadSource: string; rating: string;
  industry?: string; employees?: string; revenue?: string; emailOptOut?: boolean; converted?: boolean;
}
export const initials = (n: string) => n.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map(s => s[0]).join("").toUpperCase() || "?";

export const LEADS: Lead[] = [
  { id: 1, salutation: "Mrs.", name: "Mrs. Shobha R", company: "Shobha Realty", title: "Director", email: "", mobile: "", status: "New", owner: "PM SDL", created: "27 May 2026", leadSource: "Web", rating: "Hot", industry: "Real Estate", employees: "25", revenue: "₹4,50,000" },
  { id: 2, name: "Priya Nair", company: "Nair & Co", title: "Partner", email: "priya.nair@demo.com", mobile: "9988776655", status: "Contacted", owner: "SE User 1", created: "02 Feb 2025", leadSource: "Referral", rating: "Warm", industry: "Finance", employees: "40", revenue: "₹12,00,000" },
  { id: 3, name: "John Carter", company: "Carter Traders", title: "Owner", email: "john.carter@demo.com", mobile: "9876543210", status: "Qualified", owner: "SE User 1", created: "02 Feb 2025", leadSource: "Cold Call", rating: "Hot", industry: "Retail", employees: "12", revenue: "₹8,00,000" },
  { id: 4, name: "Sudha R", company: "ddd", email: "Sudha@gmail.com", mobile: "76656564456544", status: "In Progress", owner: "Admin", created: "22 Jul 2025", leadSource: "", rating: "Cold" },
  { id: 5, name: "Jaya Kumar", company: "", email: "", mobile: "7665656445", status: "New", owner: "Admin", created: "22 Jul 2025", leadSource: "Web", rating: "" },
  { id: 6, name: "Leo Das", company: "", email: "", mobile: "7865443322", status: "Unqualified", owner: "Admin", created: "22 Jul 2025", leadSource: "", rating: "Cold" },
  { id: 7, name: "Gopal Rao", company: "", email: "", mobile: "9876543212", status: "Lost", owner: "Admin", created: "22 Jul 2025", leadSource: "", rating: "" },
  { id: 8, name: "Anil Sharma", company: "", email: "", mobile: "6754321245", status: "New", owner: "Admin", created: "22 Jul 2025", leadSource: "", rating: "" },
  { id: 9, name: "Leo", company: "", email: "", mobile: "6757567456", status: "Contacted", owner: "Admin", created: "22 Jul 2025", leadSource: "Web", rating: "Cold" },
  { id: 10, name: "James Wilson", company: "Wilson & Partners", title: "CEO", email: "james@wilson.com", mobile: "9876541234", status: "Qualified", owner: "PM SDL", created: "15 May 2026", leadSource: "Referral", rating: "Hot", industry: "Finance", employees: "120", revenue: "₹45,00,000" },
  { id: 11, name: "Sara Kim", company: "TechFlow Ltd", title: "CTO", email: "sara.kim@techflow.io", mobile: "8765432109", status: "In Progress", owner: "SE User 1", created: "10 Apr 2026", leadSource: "Trade Show", rating: "Warm", industry: "Technology", employees: "80", revenue: "₹30,00,000" },
  { id: 12, name: "Raj Mehta", company: "Apex Group", title: "Founder", email: "raj@apex.in", mobile: "9845123456", status: "New", owner: "Admin", created: "08 Mar 2026", leadSource: "Web", rating: "Hot", industry: "Technology", employees: "60", revenue: "₹22,00,000" },
];

export type DealStage = "Qualification" | "Needs Analysis" | "Value Proposition" | "Identify Decision Makers" | "Proposal/Price Quote" | "Negotiation/Review" | "Closed Won";
export const DEAL_STAGES: DealStage[] = ["Qualification", "Needs Analysis", "Value Proposition", "Identify Decision Makers", "Proposal/Price Quote", "Negotiation/Review", "Closed Won"];
export const STAGE_PROB: Record<DealStage, number> = { "Qualification": 10, "Needs Analysis": 20, "Value Proposition": 40, "Identify Decision Makers": 60, "Proposal/Price Quote": 75, "Negotiation/Review": 90, "Closed Won": 100 };
export const STAGE_SHORT: Record<DealStage, string> = { "Qualification": "Qualification", "Needs Analysis": "Needs Analysis", "Value Proposition": "Value Prop.", "Identify Decision Makers": "Decision Makers", "Proposal/Price Quote": "Proposal", "Negotiation/Review": "Negotiation", "Closed Won": "Closed Won" };

export interface Deal {
  id: number; name: string; amount: number; account: string; stage: DealStage; probability: number; contact: string;
  owner: string; created: string; modified: string; closing: string; type?: string; nextStep?: string; leadSource?: string; description?: string; lost?: boolean;
}
export const DEALS: Deal[] = [
  { id: 1, name: "Sweany Inc – Annual licence", amount: 29999, account: "Sweany Inc", stage: "Proposal/Price Quote", probability: 75, contact: "", owner: "PM SDL", created: "27 May 2026", modified: "30 May 2026", closing: "15 Jun 2026", type: "New Business", leadSource: "Web" },
  { id: 2, name: "Deal SDL 11", amount: 500000, account: "SDL LEAD1", stage: "Identify Decision Makers", probability: 60, contact: "Lead SDL 11", owner: "PM SDL", created: "15 Apr 2026", modified: "05 May 2026", closing: "30 Jun 2026", type: "New Business", nextStep: "Intro call with CFO" },
  { id: 3, name: "Test deal John Smith", amount: 200000, account: "Sears Homelife", stage: "Qualification", probability: 10, contact: "John Smith", owner: "PM SDL", created: "14 Apr 2026", modified: "14 Apr 2026", closing: "31 Jul 2026", type: "Existing Business" },
  { id: 4, name: "Testing", amount: 500000, account: "RMVT", stage: "Needs Analysis", probability: 20, contact: "Raja Rajan", owner: "PM SDL", created: "14 Apr 2026", modified: "14 Apr 2026", closing: "31 Aug 2026" },
  { id: 5, name: "FSM enterprise application", amount: 800000, account: "RMVT", stage: "Needs Analysis", probability: 20, contact: "Raja Rajan", owner: "PM SDL", created: "14 Apr 2026", modified: "14 Apr 2026", closing: "30 Sep 2026", description: "Enterprise field-service rollout for RMVT." },
  { id: 6, name: "CRM Application", amount: 200000, account: "SDL", stage: "Qualification", probability: 10, contact: "SDL Test Test-SDL", owner: "PM SDL", created: "14 Apr 2026", modified: "14 Apr 2026", closing: "31 Jul 2026" },
  { id: 7, name: "FSM single user application", amount: 200000, account: "RMVT", stage: "Value Proposition", probability: 40, contact: "Raja Rajan", owner: "PM SDL", created: "14 Apr 2026", modified: "14 Apr 2026", closing: "31 Jul 2026" },
  { id: 8, name: "TechFlow platform", amount: 85000, account: "TechFlow Ltd", stage: "Proposal/Price Quote", probability: 75, contact: "Sara Kim", owner: "SE User 1", created: "02 May 2026", modified: "12 May 2026", closing: "12 Jun 2026" },
  { id: 9, name: "Matrix Corp renewal", amount: 120000, account: "Matrix Corp", stage: "Negotiation/Review", probability: 90, contact: "Vishnutharan R", owner: "PM SDL", created: "01 Apr 2026", modified: "08 May 2026", closing: "08 Jun 2026" },
  { id: 10, name: "Apex Solutions pilot", amount: 42500, account: "Apex Group", stage: "Needs Analysis", probability: 20, contact: "Raj Mehta", owner: "Admin", created: "20 Apr 2026", modified: "10 May 2026", closing: "20 Jul 2026" },
  { id: 11, name: "Speedy Motors fleet", amount: 100000, account: "Speedy Motors", stage: "Value Proposition", probability: 40, contact: "Speedy Mike", owner: "PM SDL", created: "13 Apr 2026", modified: "13 Apr 2026", closing: "15 Aug 2026" },
  { id: 12, name: "Pixel Studios", amount: 18750, account: "test", stage: "Closed Won", probability: 100, contact: "test test", owner: "SE User 1", created: "13 Mar 2026", modified: "05 May 2026", closing: "05 May 2026" },
];

export interface Contact {
  id: number; salutation?: string; first: string; last: string; owner: string; email: string; phone: string; mobile: string;
  account: string; title?: string; department?: string; leadSource?: string; reportingTo?: string; created: string; modified: string; city?: string; state?: string; country?: string;
}
export const CONTACTS: Contact[] = [
  { id: 1, salutation: "Mr.", first: "John", last: "Smith", owner: "PM SDL", email: "john.smith@searshome.com", phone: "044 2345 6789", mobile: "9840012345", account: "Sears Homelife", title: "Procurement Head", department: "Purchasing", leadSource: "Referral", created: "14 Apr 2026", modified: "14 Apr 2026", city: "Chennai", state: "Tamil Nadu", country: "India" },
  { id: 2, salutation: "Mr.", first: "Raja", last: "Rajan", owner: "PM SDL", email: "raja@rmvt.in", phone: "", mobile: "9884455667", account: "RMVT", title: "Managing Director", department: "Management", leadSource: "Web", created: "14 Apr 2026", modified: "02 May 2026", city: "Coimbatore", state: "Tamil Nadu", country: "India" },
  { id: 3, first: "SDL Test", last: "Test-SDL", owner: "SE User 1", email: "test@sdl.com", phone: "", mobile: "9000011111", account: "SDL", created: "14 Apr 2026", modified: "14 Apr 2026" },
  { id: 4, salutation: "Mr.", first: "Vishnutharan", last: "R", owner: "PM SDL", email: "vishnu@matrixcorp.com", phone: "080 4000 1234", mobile: "9900112233", account: "Matrix Corp", title: "VP Operations", department: "Operations", leadSource: "Trade Show", created: "01 Apr 2026", modified: "08 May 2026", city: "Bengaluru", state: "Karnataka", country: "India" },
  { id: 5, salutation: "Ms.", first: "Sara", last: "Kim", owner: "SE User 1", email: "sara.kim@techflow.io", phone: "", mobile: "8765432109", account: "TechFlow Ltd", title: "CTO", department: "Engineering", leadSource: "Trade Show", created: "10 Apr 2026", modified: "12 May 2026" },
  { id: 6, first: "Speedy", last: "Mike", owner: "PM SDL", email: "mike@speedymotors.com", phone: "", mobile: "9811122233", account: "Speedy Motors", title: "Owner", created: "13 Apr 2026", modified: "13 Apr 2026" },
  { id: 7, first: "test", last: "test", owner: "Admin", email: "", phone: "", mobile: "", account: "test", created: "13 Apr 2026", modified: "13 Apr 2026" },
];

export interface Account {
  id: number; name: string; owner: string; phone: string; type: string; industry?: string; rating?: string; website?: string;
  revenue?: string; employees?: string; modifiedBy: string; created: string; modified: string; city?: string; state?: string; country?: string; description?: string;
}
export const ACCOUNTS: Account[] = [
  { id: 1, name: "Sweany Inc", owner: "PM SDL", phone: "044 2200 1100", type: "Customer", industry: "Technology", rating: "Warm", website: "sweany.com", revenue: "₹20,00,000", employees: "50", modifiedBy: "PM SDL", created: "27 May 2026", modified: "30 May 2026", city: "Chennai", state: "Tamil Nadu", country: "India" },
  { id: 2, name: "SDL LEAD1", owner: "PM SDL", phone: "", type: "Prospect", industry: "Technology", modifiedBy: "PM SDL", created: "15 Apr 2026", modified: "05 May 2026" },
  { id: 3, name: "Sears Homelife", owner: "PM SDL", phone: "044 2345 0000", type: "Customer", industry: "Retail", rating: "Hot", website: "searshome.com", revenue: "₹90,00,000", employees: "300", modifiedBy: "PM SDL", created: "14 Apr 2026", modified: "14 Apr 2026", city: "Chennai", state: "Tamil Nadu", country: "India" },
  { id: 4, name: "RMVT", owner: "PM SDL", phone: "0422 400 5000", type: "Customer", industry: "Engineering", rating: "Hot", website: "rmvt.in", revenue: "₹3,00,00,000", employees: "450", modifiedBy: "PM SDL", created: "14 Apr 2026", modified: "02 May 2026", city: "Coimbatore", state: "Tamil Nadu", country: "India", description: "Long-standing engineering customer; multiple FSM deals open." },
  { id: 5, name: "SDL", owner: "SE User 1", phone: "", type: "Partner", industry: "Technology", modifiedBy: "PM SDL", created: "14 Apr 2026", modified: "14 Apr 2026" },
  { id: 6, name: "Matrix Corp", owner: "PM SDL", phone: "080 4000 9999", type: "Customer", industry: "Technology", rating: "Warm", website: "matrixcorp.com", revenue: "₹5,00,00,000", employees: "700", modifiedBy: "SE User 1", created: "01 Apr 2026", modified: "08 May 2026", city: "Bengaluru", state: "Karnataka", country: "India" },
  { id: 7, name: "Speedy Motors", owner: "PM SDL", phone: "", type: "Prospect", industry: "Retail", modifiedBy: "PM SDL", created: "13 Apr 2026", modified: "13 Apr 2026" },
  { id: 8, name: "TechFlow Ltd", owner: "SE User 1", phone: "", type: "Prospect", industry: "Technology", rating: "Warm", website: "techflow.io", modifiedBy: "SE User 1", created: "10 Apr 2026", modified: "12 May 2026" },
];

export const TASK_TYPES = ["Task", "Call", "Email", "Quote", "Meeting"];
export const TASK_STATUSES = ["Todo", "In Progress", "Backlog", "Completed"];
export const PRIORITIES = ["High", "Medium", "Low"];
export interface Task {
  id: number; type: string; subject: string; due: string; status: string; priority: string; contact: string; relatedTo: string; owner: string; description?: string; reminder?: string;
}
export const TASKS: Task[] = [
  { id: 1, type: "Task", subject: "Schedule demo", due: "17 Apr 2026", status: "Backlog", priority: "High", contact: "SDL Test Test-SDL", relatedTo: "SDL - Account", owner: "PM SDL" },
  { id: 2, type: "Task", subject: "Prepare quote sent to email", due: "16 Apr 2026", status: "Backlog", priority: "Medium", contact: "SDL Test Test-SDL", relatedTo: "SDL - Account", owner: "PM SDL" },
  { id: 3, type: "Quote", subject: "Quote for RMVT", due: "24 Mar 2026", status: "In Progress", priority: "Low", contact: "Raja Rajan", relatedTo: "RMVT - Account", owner: "PM SDL" },
  { id: 4, type: "Call", subject: "Follow up with Apex", due: "30 May 2026", status: "Todo", priority: "High", contact: "Raj Mehta", relatedTo: "Apex Group - Account", owner: "PM SDL", reminder: "30 May 2026, 09:30 AM" },
  { id: 5, type: "Meeting", subject: "Proposal walkthrough – Sweany", due: "30 May 2026", status: "Todo", priority: "Medium", contact: "", relatedTo: "Sweany Inc - Account", owner: "PM SDL", reminder: "30 May 2026, 02:00 PM" },
  { id: 6, type: "Email", subject: "Send contract draft", due: "31 May 2026", status: "Todo", priority: "High", contact: "Vishnutharan R", relatedTo: "Matrix Corp renewal - Deal", owner: "PM SDL" },
  { id: 7, type: "Task", subject: "Update CRM notes", due: "28 May 2026", status: "Completed", priority: "Low", contact: "", relatedTo: "", owner: "SE User 1" },
  { id: 8, type: "Call", subject: "Intro call – Sara Kim", due: "02 Jun 2026", status: "In Progress", priority: "Medium", contact: "Sara Kim", relatedTo: "TechFlow Ltd - Account", owner: "SE User 1" },
];

export interface Report { id: string; name: string; description: string; module: "Deals" | "Accounts"; fields: string[]; tags: string[]; lastAccessed: string; createdBy: string; pinned?: boolean }
export const REPORTS: Report[] = [
  { id: "r1", name: "Deal 30", description: "Deals with account, contact and probability", module: "Deals", fields: ["Deal Name", "Amount", "Stage", "Account", "Contact", "Probability"], tags: ["Deals"], lastAccessed: "30 May 2026", createdBy: "PM SDL", pinned: true },
  { id: "r2", name: "Deal with Stage", description: "Deals by stage with closing date", module: "Deals", fields: ["Deal Name", "Stage", "Amount", "Closing Date", "Probability"], tags: ["Deals", "Pipeline"], lastAccessed: "28 May 2026", createdBy: "PM SDL" },
  { id: "r3", name: "Deal List", description: "All deals with created date", module: "Deals", fields: ["Deal Name", "Amount", "Stage", "Account", "Closing Date", "Probability", "Created Date"], tags: ["Deals"], lastAccessed: "27 May 2026", createdBy: "SE User 1" },
  { id: "r4", name: "Account Wise Deal Summary", description: "Revenue and employee profile per account", module: "Accounts", fields: ["Account Name", "Industry", "Revenue", "Employees", "Website"], tags: ["Accounts"], lastAccessed: "22 May 2026", createdBy: "PM SDL", pinned: true },
  { id: "r5", name: "Account List", description: "All accounts", module: "Accounts", fields: ["Account Name", "Industry", "Revenue", "Employees", "Created Date"], tags: ["Accounts"], lastAccessed: "10 May 2026", createdBy: "Admin" },
];

export const KPIS = [
  { key: "contacts", title: "Total Contacts", value: "15,432", trend: 8.2, spark: [120, 145, 132, 155, 148, 168, 175, 180, 192, 210, 225, 234], fill: "#D6E4F9", deep: "#2F6FED" },
  { key: "leads", title: "Active Leads", value: "12,983", trend: 4.7, spark: [98, 105, 115, 108, 125, 130, 120, 138, 142, 155, 148, 160], fill: "#D0E5E0", deep: "#238264" },
  { key: "deals", title: "Open Deals", value: "1,283", trend: 12.1, spark: [88, 92, 85, 98, 102, 95, 108, 115, 112, 118, 125, 130], fill: "#FAE3D0", deep: "#B45F1B" },
  { key: "rev", title: "Booked Revenue", value: "₹234.8k", trend: 6.3, spark: [180, 195, 188, 210, 205, 218, 222, 225, 228, 230, 232, 235], fill: "#F5D9E1", deep: "#C74C78" },
];
export const REVENUE = [
  { m: "Dec '25", v: 180000 }, { m: "Jan '26", v: 195200 }, { m: "Feb '26", v: 188500 },
  { m: "Mar '26", v: 210300 }, { m: "Apr '26", v: 225100 }, { m: "May '26", v: 234800 },
];
export const STAGE_COUNTS = [
  { name: "Qualification", n: 425, color: "#0C2472" }, { name: "Needs Analysis", n: 287, color: "#10B981" },
  { name: "Value Prop.", n: 198, color: "#3B82F6" }, { name: "Decision", n: 156, color: "#6366F1" },
  { name: "Proposal", n: 124, color: "#F59E0B" }, { name: "Negotiation", n: 93, color: "#EC4899" },
];
export const ACTIVITY = [
  { id: 1, kind: "stage", title: "Matrix Corp moved to Negotiation", user: "PM SDL", time: "2h ago" },
  { id: 2, kind: "lead", title: "New lead added: James Wilson", user: "Sarah K", time: "4h ago" },
  { id: 3, kind: "edit", title: "Sweany Inc contact updated", user: "PM SDL", time: "Yesterday" },
  { id: 4, kind: "done", title: "Task: Follow up with Apex done", user: "John D", time: "Yesterday" },
  { id: 5, kind: "deal", title: "New deal created: Pixel Studios", user: "Ria M", time: "2 days ago" },
];
export const NOTIFICATIONS = [
  { id: 1, title: "Matrix Corp moved to Negotiation", sub: "Deal · PM SDL", time: "2h ago", unread: true },
  { id: 2, title: "Task due today: Follow up with Apex", sub: "Task · High priority", time: "3h ago", unread: true },
  { id: 3, title: "New lead assigned: James Wilson", sub: "Lead · Sarah K", time: "4h ago", unread: true },
  { id: 4, title: "Sweany Inc contact updated", sub: "Contact · PM SDL", time: "Yesterday", unread: false },
];
export const NOTES = [
  { id: 1, text: "Discussed pricing for 50 seats. Customer wants a revised quote before Friday.", by: "PM SDL", time: "29 May 2026, 04:10 PM" },
  { id: 2, text: "Sent product brochure by email.", by: "SE User 1", time: "27 May 2026, 11:20 AM" },
];
export const TIMELINE = [
  { id: 1, title: "Status changed to Qualified", by: "PM SDL", time: "29 May 2026, 04:12 PM", kind: "stage" },
  { id: 2, title: "Call logged – 12 min", by: "PM SDL", time: "29 May 2026, 03:55 PM", kind: "call" },
  { id: 3, title: "Note added", by: "PM SDL", time: "29 May 2026, 04:10 PM", kind: "note" },
  { id: 4, title: "Lead assigned to PM SDL", by: "Admin", time: "27 May 2026, 10:02 AM", kind: "assign" },
  { id: 5, title: "Lead created", by: "Admin", time: "27 May 2026, 09:58 AM", kind: "create" },
];
export const SETTINGS_GROUPS = [
  { title: "General", items: [["personal", "Personal Settings"], ["users", "Users"], ["organization", "Organization"]] },
  { title: "Security Control", items: [["roles", "Roles"], ["permission", "Permissions"]] },
  { title: "Channels", items: [["email", "Email"]] },
  { title: "Customization", items: [["modules", "Modules and Fields"], ["homepage", "Dashboard Customization"], ["themes", "Themes"]] },
  { title: "Data Administration", items: [["import", "Import"], ["export", "Export"], ["backup", "Data Backup"]] },
] as const;
export const THEMES = [
  { id: "evoq", name: "EVOQ Classic", note: "The original EVOQ blue.", primary: "#1d4ed8", accent: "#3b82f6", secondary: "#dbeafe" },
  { id: "sky", name: "Sky Mist", note: "Brighter blue, airy navigation.", primary: "#2563eb", accent: "#60a5fa", secondary: "#dbeafe" },
  { id: "navy", name: "Navy Slate", note: "Deeper navy, cool slate.", primary: "#1e40af", accent: "#3b82f6", secondary: "#bfdbfe" },
  { id: "mint", name: "Fresh Mint", note: "Clean teal and mint.", primary: "#0E7C80", accent: "#2EB5BC", secondary: "#79D6CB" },
  { id: "rose", name: "Rose Quartz", note: "Soft rose and blush.", primary: "#A23B64", accent: "#C46C94", secondary: "#9ED6C7" },
  { id: "sage", name: "Soft Sage", note: "Natural sage greens.", primary: "#3B7A58", accent: "#4BA58C", secondary: "#9BD3B4" },
  { id: "lavender", name: "Calm Lavender", note: "Restful lavender.", primary: "#6A4DAE", accent: "#7E8FD6", secondary: "#A5DCCB" },
  { id: "graphite", name: "Graphite", note: "Flat charcoal, one blue accent.", primary: "#27272A", accent: "#3B82F6", secondary: "#D4D4D8" },
];
export const fmtINR = (n: number) => "₹" + n.toLocaleString("en-IN");
