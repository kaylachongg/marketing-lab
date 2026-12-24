export type TermKind = "core" | "research" | "competitor" | "junk";

export interface SearchTerm {
  t: string;
  /** Monthly searches in Malaysia (sample data). */
  vol: number;
  /** Typical market CPC in RM (sample data). */
  cpc: number;
  /** Conversion likelihood against the scenario's base rate. */
  cvr: number;
  theme: string;
  kind: TermKind;
  /** Word that marks this search as the wrong intent. */
  hint?: string;
}

export interface GoogleScenario {
  id: string;
  name: string;
  sector: string;
  background: string;
  conversion: string;
  /** Revenue per conversion in RM. For leads: customer value x close rate. */
  value: number;
  valueNote: string;
  margin: number;
  targetCpa: number;
  baseCvr: number;
  suggestedBudget: number;
  themes: { id: string; label: string; value: number }[];
  pages: { id: string; label: string; theme: string | null; quality: number }[];
  terms: SearchTerm[];
}

const T = (kind: TermKind) => (t: string, vol: number, cpc: number, cvr: number, theme: string, hint?: string): SearchTerm => ({ t, vol, cpc, cvr, theme, kind, hint });
const core = T("core"), research = T("research"), junk = T("junk"), comp = T("competitor");

export const GOOGLE_SCENARIOS: GoogleScenario[] = [
  {
    id: "bukupro", name: "BukuPro", sector: "Accounting software (B2B)",
    background: "Cloud accounting software for Malaysian firms with 5 to 30 staff. Sales come from demos. Around 20% of demo requests become customers worth RM1,500 in the first year.",
    conversion: "Demo request", value: 300, valueNote: "20% close rate × RM1,500 first-year revenue", margin: 0.7, targetCpa: 105, baseCvr: 0.03, suggestedBudget: 5000,
    themes: [{ id: "accounting", label: "Accounting software", value: 1 }, { id: "einvoice", label: "E-invoicing", value: 1.1 }, { id: "payroll", label: "Payroll", value: 0.8 }],
    pages: [
      { id: "home", label: "Homepage", theme: null, quality: 6 },
      { id: "accounting", label: "/accounting-software", theme: "accounting", quality: 8 },
      { id: "einvoice", label: "/e-invoicing", theme: "einvoice", quality: 9 },
      { id: "payroll", label: "/payroll", theme: "payroll", quality: 6 },
    ],
    terms: [
      core("accounting software malaysia", 3600, 5.2, 1, "accounting"),
      core("accounting software for small business", 1900, 4.8, 1.2, "accounting"),
      core("cloud accounting software", 1300, 5.6, 1, "accounting"),
      core("best accounting software malaysia", 1100, 5, 1.1, "accounting"),
      core("accounting software price", 720, 4.6, 1.5, "accounting"),
      core("e-invoice software malaysia", 2900, 4.4, 1.5, "einvoice"),
      core("e-invoicing system for sme", 880, 4.1, 1.7, "einvoice"),
      core("lhdn e-invoice software", 1600, 4, 1.4, "einvoice"),
      core("e-invoice software price", 480, 4.3, 1.9, "einvoice"),
      core("payroll software malaysia", 2400, 4.9, 0.8, "payroll"),
      core("payroll system for small business", 700, 4.5, 0.9, "payroll"),
      research("what is e-invoice", 6600, 1.6, 0.12, "einvoice"),
      research("e-invoice implementation date", 5400, 1.4, 0.1, "einvoice"),
      research("how to do bookkeeping for small business", 1500, 1.5, 0.15, "accounting"),
      research("how to calculate payroll", 1900, 1.3, 0.08, "payroll"),
      comp("sql accounting software", 2900, 3.9, 0.2, "accounting"),
      comp("autocount accounting software", 2100, 3.7, 0.2, "accounting"),
      junk("free accounting software download", 1700, 2.2, 0.08, "accounting", "free"),
      junk("accounting software course", 900, 1.9, 0, "accounting", "course"),
      junk("accounting jobs kl", 4400, 1.2, 0, "accounting", "jobs"),
      junk("accounting internship malaysia", 1500, 0.9, 0, "accounting", "internship"),
      junk("payroll executive salary malaysia", 1300, 1.1, 0, "payroll", "salary"),
      junk("payroll template excel free", 1600, 1.2, 0.03, "payroll", "template"),
      junk("e-invoice template excel", 1900, 1.3, 0.04, "einvoice", "template"),
      junk("inventory management software thesis", 260, 1, 0, "accounting", "thesis"),
      junk("video editing software", 5400, 0.9, 0, "accounting", "video"),
      junk("accounting degree malaysia", 1200, 1.8, 0, "accounting", "degree"),
    ],
  },
  {
    id: "sejukair", name: "SejukAir", sector: "Aircon servicing (local)",
    background: "Eight technicians covering the Klang Valley. The average job is RM180 and many customers book again within the year. Calls and WhatsApp bookings are tracked.",
    conversion: "Booking", value: 260, valueNote: "RM180 first job plus typical repeat work in 12 months", margin: 0.5, targetCpa: 45, baseCvr: 0.062, suggestedBudget: 3000,
    themes: [{ id: "service", label: "General servicing", value: 1 }, { id: "repair", label: "Repair", value: 1.3 }, { id: "install", label: "Installation", value: 1.8 }],
    pages: [
      { id: "home", label: "Homepage", theme: null, quality: 6 },
      { id: "service", label: "/aircon-service", theme: "service", quality: 8 },
      { id: "repair", label: "/aircon-repair", theme: "repair", quality: 7 },
      { id: "install", label: "/aircon-installation", theme: "install", quality: 5 },
    ],
    terms: [
      core("aircon service near me", 4400, 3.1, 1.3, "service"),
      core("aircon service kl", 2400, 3.3, 1.2, "service"),
      core("aircon servicing pj", 1000, 3, 1.3, "service"),
      core("aircond chemical wash price", 1300, 2.6, 1.2, "service"),
      core("aircon cleaning service", 1600, 2.8, 1.1, "service"),
      core("servis aircond murah", 1900, 1.7, 1, "service"),
      core("aircon repair near me", 1900, 3.6, 1.4, "repair"),
      core("aircon leaking water repair", 880, 3, 1.3, "repair"),
      core("aircon not cold repair kl", 590, 3.2, 1.5, "repair"),
      core("aircon installation kl", 1300, 3.8, 0.8, "install"),
      core("aircon installation price", 1600, 3.2, 0.7, "install"),
      research("why is my aircon leaking water", 2900, 1.1, 0.2, "repair"),
      research("how to clean aircon filter", 3600, 0.7, 0.04, "service"),
      research("how often to service aircon", 720, 0.9, 0.15, "service"),
      comp("daikin service centre", 2400, 1.9, 0.12, "service"),
      junk("car aircon service", 3300, 1.8, 0.01, "service", "car"),
      junk("car aircon repair near me", 2100, 1.9, 0.01, "repair", "car"),
      junk("aircon technician job", 1300, 0.8, 0, "service", "job"),
      junk("aircon course malaysia", 700, 1, 0, "service", "course"),
      junk("aircon remote control price", 1500, 0.6, 0, "service", "remote"),
      junk("second hand aircon for sale", 1600, 0.7, 0.01, "install", "second"),
      junk("aircon spare parts wholesale", 590, 0.8, 0, "repair", "wholesale"),
      junk("washing machine repair near me", 1900, 1.7, 0, "repair", "washing"),
      junk("aircon service singapore", 1100, 2.6, 0, "service", "singapore"),
    ],
  },
  {
    id: "kasa", name: "Kasa Living", sector: "Ergonomic furniture (e-commerce)",
    background: "Online furniture brand that ships across Malaysia. Average order is around RM620 with a 40% gross margin, so break-even ROAS is 2.5x. Purchases are tracked with order values.",
    conversion: "Purchase", value: 620, valueNote: "Average order value", margin: 0.4, targetCpa: 150, baseCvr: 0.0085, suggestedBudget: 6000,
    themes: [{ id: "chair", label: "Ergonomic chairs", value: 0.9 }, { id: "desk", label: "Standing desks", value: 1.8 }, { id: "accessory", label: "Accessories", value: 0.25 }],
    pages: [
      { id: "home", label: "Homepage", theme: null, quality: 6 },
      { id: "chair", label: "/ergonomic-chairs", theme: "chair", quality: 8 },
      { id: "desk", label: "/standing-desks", theme: "desk", quality: 8 },
      { id: "accessory", label: "/accessories", theme: "accessory", quality: 6 },
    ],
    terms: [
      core("ergonomic chair malaysia", 8100, 1.7, 1.1, "chair"),
      core("best ergonomic chair malaysia", 3600, 1.8, 1.1, "chair"),
      core("office chair for back pain", 1900, 1.6, 1.2, "chair"),
      core("ergonomic office chair price", 1300, 1.5, 1.4, "chair"),
      core("buy ergonomic chair kl", 480, 1.9, 1.9, "chair"),
      core("standing desk malaysia", 5400, 1.9, 1.1, "desk"),
      core("electric standing desk", 1900, 2.1, 1.2, "desk"),
      core("adjustable desk price", 880, 1.8, 1.4, "desk"),
      core("height adjustable desk malaysia", 1100, 2, 1.3, "desk"),
      core("monitor arm malaysia", 2400, 0.9, 1.4, "accessory"),
      core("laptop stand ergonomic", 1600, 0.7, 1.3, "accessory"),
      research("how to sit properly at desk", 1900, 0.5, 0.05, "chair"),
      research("standing desk benefits", 1300, 0.6, 0.12, "desk"),
      comp("ikea office chair", 6600, 0.9, 0.15, "chair"),
      comp("secretlab chair malaysia", 2900, 1.3, 0.12, "chair"),
      junk("office chair repair", 880, 0.8, 0.01, "chair", "repair"),
      junk("second hand office chair", 2400, 0.6, 0.03, "chair", "second"),
      junk("diy standing desk", 1000, 0.5, 0.02, "desk", "diy"),
      junk("wheelchair malaysia price", 2900, 1, 0, "chair", "wheelchair"),
      junk("study desk for kids", 3600, 0.8, 0.04, "desk", "kids"),
      junk("office chair wholesale supplier", 720, 1.1, 0.05, "chair", "wholesale"),
      junk("help desk job malaysia", 1300, 0.7, 0, "desk", "job"),
      junk("ergonomic risk assessment form", 590, 0.6, 0, "chair", "assessment"),
      junk("office chair rental kl", 590, 1, 0.02, "chair", "rental"),
    ],
  },
  {
    id: "cikgu", name: "Cikgu Cerdas", sector: "Online SPM tuition (education)",
    background: "Live online classes for Form 4 and 5 students. Parents book a trial class. Around 35% of trials enrol, worth about RM900 over the year. Demand peaks before exams.",
    conversion: "Trial class booking", value: 315, valueNote: "35% enrol × RM900 a year", margin: 0.55, targetCpa: 60, baseCvr: 0.034, suggestedBudget: 3500,
    themes: [{ id: "math", label: "Mathematics", value: 1 }, { id: "science", label: "Sciences", value: 1.1 }, { id: "general", label: "General SPM tuition", value: 1 }],
    pages: [
      { id: "home", label: "Homepage", theme: null, quality: 7 },
      { id: "math", label: "/spm-maths", theme: "math", quality: 8 },
      { id: "science", label: "/spm-science", theme: "science", quality: 7 },
      { id: "general", label: "/online-spm-tuition", theme: "general", quality: 9 },
    ],
    terms: [
      core("online tuition spm", 2900, 2.6, 1.3, "general"),
      core("spm tuition near me", 1900, 2.9, 0.8, "general"),
      core("best online tuition malaysia", 1300, 2.8, 1.1, "general"),
      core("form 5 online tuition", 1000, 2.5, 1.4, "general"),
      core("tuition online spm price", 590, 2.4, 1.6, "general"),
      core("add maths tuition online", 1900, 2.7, 1.5, "math"),
      core("spm maths tuition", 1300, 2.5, 1.3, "math"),
      core("add maths tutor malaysia", 880, 2.8, 1.2, "math"),
      core("chemistry tuition spm", 1000, 2.4, 1.3, "science"),
      core("physics tuition online spm", 880, 2.4, 1.3, "science"),
      core("biology tuition form 4", 480, 2.2, 1.2, "science"),
      research("how to score a in add maths", 1600, 0.8, 0.2, "math"),
      research("spm exam date", 14800, 0.4, 0.02, "general"),
      research("add maths formula", 5400, 0.4, 0.03, "math"),
      junk("spm past year papers free", 6600, 0.4, 0.02, "general", "papers"),
      junk("add maths past year paper pdf", 4400, 0.4, 0.02, "math", "paper"),
      junk("tuition teacher job", 2400, 0.7, 0, "general", "job"),
      junk("home tutor salary malaysia", 1000, 0.6, 0, "general", "salary"),
      junk("primary school tuition near me", 1900, 1.9, 0.02, "general", "primary"),
      junk("university tuition fees malaysia", 2900, 1.5, 0, "general", "university"),
      junk("ielts tuition online", 1300, 2.2, 0, "general", "ielts"),
      junk("tuition centre franchise", 720, 1.7, 0, "general", "franchise"),
      junk("spm results check online", 9900, 0.4, 0, "general", "results"),
    ],
  },
];

export const getGoogleScenario = (id: string) => GOOGLE_SCENARIOS.find((s) => s.id === id) ?? GOOGLE_SCENARIOS[0];
