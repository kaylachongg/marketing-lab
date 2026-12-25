/** Starter advice for the Google Ads simulator. Claims in the example ads are invented, like the businesses. */

export type HeadlineJob = "Matches the search" | "Benefit" | "Proof" | "Offer" | "Action";
export interface AdIdea {
  job: HeadlineJob;
  text: string;
}
export interface NegativeIdea {
  /** Added as separate broad-match negatives. */
  words: string[];
  why: string;
}
export interface GoogleGuide {
  negatives: NegativeIdea[];
  /** Fit every ad group in the scenario. */
  headlines: AdIdea[];
  descriptions: string[];
  themes: Record<string, { why: string; headlines: AdIdea[]; descriptions: string[] }>;
}

const idea = (job: HeadlineJob) => (text: string): AdIdea => ({ job, text });
const match = idea("Matches the search"), benefit = idea("Benefit"), proof = idea("Proof"), offer = idea("Offer"), action = idea("Action");

export const GOOGLE_GUIDES: Record<string, GoogleGuide> = {
  bukupro: {
    negatives: [
      { words: ["job", "jobs", "internship", "salary"], why: "Job seekers, not business owners" },
      { words: ["course", "degree", "thesis"], why: "Students" },
      { words: ["free", "template"], why: "People who want a free file, not paid software" },
      { words: ["video"], why: "A different kind of software" },
    ],
    headlines: [benefit("Built for Teams of 5 to 30"), proof("Used by 1,200 Malaysian SMEs"), offer("Free 30-Minute Demo"), action("Book Your Demo Today"), action("Compare Plans and Pricing")],
    descriptions: ["See how it works for your business in a free 30-minute demo. No card needed.", "Local support team in KL. Help in English, BM and Mandarin on working days."],
    themes: {
      accounting: {
        why: "The main product. These people are choosing software now.",
        headlines: [match("Accounting Software Malaysia"), match("Cloud Accounting for SMEs"), match("Small Business Accounting"), benefit("Close Your Month in 2 Days"), offer("Software Price From RM89/Month")],
        descriptions: ["Cloud accounting software for small businesses. Invoices, bank feeds and SST in one place.", "Stop chasing spreadsheets. See your cash, bills and reports from any device."],
      },
      einvoice: {
        why: "Businesses that need e-invoicing are the most likely to book a demo here.",
        headlines: [match("E-Invoice Software Malaysia"), match("E-Invoicing System for SMEs"), match("Connects to LHDN MyInvois"), benefit("Send E-Invoices in 3 Clicks"), offer("E-Invoice Price From RM59")],
        descriptions: ["Create, submit and store LHDN e-invoices without retyping them. Set up in one day.", "E-invoicing software for Malaysian SMEs. Errors are flagged before you submit."],
      },
      payroll: {
        why: "Good demand, but a little less likely to convert, so watch its cost.",
        headlines: [match("Payroll Software Malaysia"), match("Payroll System for SMEs"), match("Small Business Payroll"), benefit("Run Payroll in 10 Minutes"), benefit("EPF, SOCSO and PCB Included")],
        descriptions: ["Payroll software that calculates EPF, SOCSO, EIS and PCB for you every month.", "Pay your team on time and send payslips automatically, without spreadsheets."],
      },
    },
  },
  sejukair: {
    negatives: [
      { words: ["car"], why: "Car aircon is a different service" },
      { words: ["job", "jobs", "course"], why: "People who want to become technicians" },
      { words: ["remote", "wholesale"], why: "People buying parts, not booking a service" },
      { words: ["second hand"], why: "People buying a used unit" },
      { words: ["washing"], why: "A different appliance" },
      { words: ["singapore"], why: "Outside the area you serve" },
    ],
    headlines: [proof("Rated 4.8 by 900 Customers"), benefit("Same-Day Slots Available"), offer("30-Day Workmanship Warranty"), action("WhatsApp Us to Book"), action("Get a Price in 5 Minutes")],
    descriptions: ["Tell us your area and unit type on WhatsApp. We confirm the price before we come.", "Eight trained technicians covering KL, PJ and the Klang Valley, weekends included."],
    themes: {
      service: {
        why: "The most searches, and customers who book again every few months.",
        headlines: [match("Aircon Service KL and PJ"), match("Aircond Chemical Wash"), match("Aircon Cleaning Near You"), offer("Aircond Service From RM99"), benefit("Colder Air, Lower Bills")],
        descriptions: ["Aircon servicing and chemical wash at your home or office. Clear prices, no surprises.", "Servis aircond di KL dan PJ. Harga jelas sebelum kerja bermula."],
      },
      repair: {
        why: "Urgent problems. These people want someone today and the job is worth more.",
        headlines: [match("Aircon Repair Near You"), match("Aircon Leaking Water?"), match("Aircon Not Cold? We Fix It"), benefit("Fixed on the First Visit"), offer("RM60 Check, Waived if Repaired")],
        descriptions: ["Leaking, noisy or not cold? A technician finds the fault and quotes before any repair.", "Aircon repair across KL and the Klang Valley. Common parts are carried on the van."],
      },
      install: {
        why: "Fewer conversions, but each job is worth the most.",
        headlines: [match("Aircon Installation KL"), match("Aircon Installation Price"), benefit("Neat Piping, No Mess Left"), offer("Installation From RM250"), benefit("Installed in Half a Day")],
        descriptions: ["Aircon installation for homes and offices. Send a photo and get a fixed price first.", "We mount, pipe, wire and test your new unit, then clean up before we leave."],
      },
    },
  },
  kasa: {
    negatives: [
      { words: ["repair", "rental"], why: "People who want a service, not a new product" },
      { words: ["second hand", "diy"], why: "People avoiding buying new" },
      { words: ["wheelchair", "kids"], why: "Products you don't sell" },
      { words: ["wholesale"], why: "Resellers looking for a supplier" },
      { words: ["job", "jobs", "assessment"], why: "Not shopping at all" },
    ],
    headlines: [proof("Rated 4.7 by 2,300 Buyers"), offer("Free Delivery Over RM300"), offer("30-Day Home Trial"), action("Shop the Range Online"), benefit("Built for 8-Hour Workdays")],
    descriptions: ["Try it at home for 30 days. If it isn't right, we collect it and refund you.", "Ships across Malaysia in 3 to 5 days. Pay by card, FPX or instalments."],
    themes: {
      chair: {
        why: "The most searches, so most of your volume will come from here.",
        headlines: [match("Ergonomic Chair Malaysia"), match("Office Chair for Back Pain"), match("Ergonomic Office Chairs"), offer("Chair Prices From RM499"), benefit("Adjustable Lumbar Support")],
        descriptions: ["Ergonomic office chairs with adjustable lumbar, arms and headrest. Compare models online.", "Sit comfortably all day. Find the right chair for your height in two minutes."],
      },
      desk: {
        why: "Bigger orders, so each sale can pay for more clicks.",
        headlines: [match("Standing Desk Malaysia"), match("Electric Standing Desks"), match("Height Adjustable Desk"), offer("Desk Prices From RM899"), benefit("Sit to Stand in 10 Seconds")],
        descriptions: ["Electric height adjustable desks with memory presets and a five-year motor warranty.", "Choose your size and top. Delivered across Malaysia, with easy assembly at home."],
      },
      accessory: {
        why: "Cheap clicks but small orders. Try this last, or leave it out on a tight budget.",
        headlines: [match("Monitor Arm Malaysia"), match("Ergonomic Laptop Stand"), benefit("Free Up Your Desk Space"), offer("Accessories From RM79"), benefit("Fits Screens Up to 32 Inches")],
        descriptions: ["Monitor arms and laptop stands that bring your screen to eye level. Easy to fit.", "Complete your ergonomic setup with sturdy accessories, delivered in 3 to 5 days."],
      },
    },
  },
  cikgu: {
    negatives: [
      { words: ["paper", "papers"], why: "Students downloading past papers" },
      { words: ["job", "jobs", "salary"], why: "Teachers looking for work" },
      { words: ["primary", "university", "ielts"], why: "Levels and exams you don't teach" },
      { words: ["franchise"], why: "People who want to open a centre" },
      { words: ["results"], why: "Students checking exam results" },
    ],
    headlines: [proof("Trusted by 3,500 Families"), benefit("Small Live Classes of 12"), offer("First Trial Class Is Free"), action("Book a Trial Class Today"), benefit("Replays After Every Class")],
    descriptions: ["Book a free trial class and see how your child learns before you pay anything.", "Live classes with experienced SPM teachers. Parents get a progress update each month."],
    themes: {
      math: {
        why: "Add Maths is a subject parents often look for help with, and it converts well.",
        headlines: [match("Add Maths Tuition Online"), match("SPM Maths Tuition"), match("Add Maths Tutor Malaysia"), benefit("Tackle Tough Topics Weekly"), offer("Maths Classes From RM99/Month")],
        descriptions: ["Online SPM Maths and Add Maths tuition for Form 4 and 5. Live teachers, small groups.", "Step-by-step help with the topics students find hardest, plus weekly practice."],
      },
      science: {
        why: "Three subjects with similar needs, so one ad can still answer them.",
        headlines: [match("Chemistry Tuition for SPM"), match("Physics Tuition Online"), match("Biology Tuition Form 4 and 5"), benefit("Learn to Answer Exam Style"), offer("Science From RM99/Month")],
        descriptions: ["Online Physics, Chemistry and Biology tuition for SPM. Live classes, never just videos.", "Clear explanations and exam practice for Form 4 and 5 science students."],
      },
      general: {
        why: "Parents who haven't picked a subject yet. Your best landing page is here.",
        headlines: [match("Online Tuition for SPM"), match("Form 5 Online Tuition"), match("Online Tuition Malaysia"), benefit("Learn From Home, No Traffic"), offer("Tuition Price From RM99/Month")],
        descriptions: ["Live online SPM tuition for Form 4 and 5 students across Malaysia. Pick any subject.", "No travel and no crowded centre. Your child joins live and asks questions in class."],
      },
    },
  },
};

/** Fill-in-the-blank patterns for writing your own headlines. */
export const HEADLINE_PATTERNS: Record<HeadlineJob, string> = {
  "Matches the search": "[What they typed] + [place or who it's for]",
  Benefit: "[Result they want] in [time], or without [hassle]",
  Proof: "Rated [score] by [number] customers",
  Offer: "From RM[price], or free [trial, demo, delivery]",
  Action: "Book, Get, Shop or Compare + [the next step]",
};

export interface Source {
  label: string;
  href: string;
  use: string;
}
const help = (id: number) => `https://support.google.com/google-ads/answer/${id}`;

/** Where to research each step for a real campaign. Links checked Dec 2026. */
export const SOURCES = {
  budget: [{ label: "How Google spends a daily budget", href: help(6385083), use: "For most campaigns, one day can cost up to twice your daily budget, but a month never costs more than 30.4 times it." }],
  keywords: [
    { label: "Google Keyword Planner", href: help(7337243), use: "Gives keyword ideas, monthly searches and bid estimates. It needs a Google Ads account with billing details entered." },
    { label: "Google Trends", href: "https://trends.google.com/trends/", use: "Compare two phrases, and see when demand peaks in Malaysia." },
    { label: "Keyword match types explained", href: help(7478529), use: "How exact, phrase and broad match decide which searches you reach." },
  ],
  negatives: [
    { label: "Search terms report", href: help(7102466), use: "Shows the actual searches behind your clicks. This is the best source of negatives after launch." },
    { label: "How negative keywords work", href: help(2453972), use: "Google covers misspellings for you, but not plurals or synonyms." },
  ],
  ads: [
    { label: "Google Ads Transparency Center", href: "https://adstransparency.google.com/", use: "Look up a competitor by name or website and read the ads they ran." },
    { label: "Google's advice on responsive search ads", href: help(6167122), use: "Official guidance on headlines, descriptions and calls to action." },
  ],
  bidding: [
    { label: "Choose a bid strategy by goal", href: help(2472725), use: "Google's own comparison of the strategies." },
    { label: "How Target CPA works", href: help(6268632), use: "Google suggests a target from your average CPA over the last 30 days." },
  ],
  settings: [
    { label: "Set up web conversions", href: help(16560108), use: "Do this and test it before you spend anything." },
    { label: "Location options", href: help(1722038), use: "Explains “presence” against “presence or interest”." },
    { label: "Search Network and search partners", href: help(1722047), use: "Where your ads can appear." },
  ],
} satisfies Record<string, Source[]>;
