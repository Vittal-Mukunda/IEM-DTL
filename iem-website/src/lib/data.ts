/** Canonical production URL for this site. Single source of truth for
 *  metadataBase, sitemap, robots, and JSON-LD. Update here when the domain
 *  changes (e.g. a custom domain replaces the Vercel preview URL). */
export const siteUrl = "https://iemrvce.vercel.app";

export const siteConfig = {
  name: "Department of Industrial Engineering & Management",
  shortName: "IEM",
  institution: "R.V. College of Engineering (RVCE)",
  city: "Bengaluru",
  tagline: "Engineering meets management",
  phone: "+91-80-6717-8021",
  email: "hod.im@rvce.edu.in",
  address:
    "Department of IEM, RVCE, Mysore Road, R.V. Vidyaniketan Post, Bengaluru – 560 059, Karnataka, India",
  /** Official department page on the RVCE site (external reference). */
  website:
    "https://rvce.edu.in/department/iem/department_of_industrial_engineering_and_management/",
  socialLinks: {
    facebook: "https://www.facebook.com/idearvce/",
    linkedin:
      "https://in.linkedin.com/in/industrial-engineering-and-management-rv-college-of-engineering-358538299",
    academia:
      "https://rvce.academia.edu/Departments/Industrial_Engineering_and_Management",
  },
};

export const stats = [
  { label: "UG Intake", value: "60", suffix: "seats/year" },
  { label: "Highest Package", value: "₹22.5", suffix: "LPA" },
  { label: "Placement Rate", value: "70%+", suffix: "3-year avg" },
  { label: "Faculty Strength", value: "14", suffix: "members" },
  { label: "Research Papers", value: "202", suffix: "journal articles" },
  { label: "NBA Accredited", value: "Yes", suffix: "VTU Autonomous" },
];

export interface FacultyMember {
  name: string;
  designation: string;
  specialization: string;
  email: string;
  photo: string;
  publications?: number;
  scholarUrl?: string;
  orcid?: string;
  linkedin?: string;
  researchgate?: string;
  /** Official RVCE department profile page */
  profile?: string;
}

export const faculty: FacultyMember[] = [
  {
    name: "Dr. Rajeswara Rao K V S",
    designation: "Associate Professor & Head of Department",
    specialization: "Manufacturing Management, HRM, Industrial Engineering",
    email: "rajeswararao@rvce.edu.in",
    photo: "/images/faculty/rajeswara-rao.png",
    publications: 79,
    scholarUrl: "https://scholar.google.co.in/citations?user=kTAMzq0AAAAJ",
    orcid: "0000-0003-1592-5578",
    linkedin: "https://www.linkedin.com/in/getkvsrr/",
  },
  {
    name: "Dr. K N Subramanya",
    designation: "Professor & Principal",
    specialization:
      "Supply Chain Management, Lean Manufacturing, e-Enterprise Modeling, Cloud Supply Chain Networks",
    email: "subramanyakn@rvce.edu.in",
    photo: "/images/faculty/subramanya.jpg",
    publications: 87,
    scholarUrl: "https://scholar.google.co.in/citations?user=Q9EYl8wAAAAJ",
    orcid: "0000-0002-1838-5119",
    researchgate: "https://www.researchgate.net/profile/Kn-Subramanya",
    profile: "https://rvce.edu.in/about-k_n_subramanya/",
  },
  {
    name: "Dr. C K Nagendra Gupta",
    designation: "Professor",
    specialization: "Management, Management Information Systems",
    email: "nagendragupta@rvce.edu.in",
    photo: "/images/faculty/nagendra-gupta.jpg",
    publications: 29,
    scholarUrl: "https://scholar.google.co.in/citations?user=xr2n22gAAAAJ",
    orcid: "0000-0002-0217-7972",
    linkedin: "https://in.linkedin.com/in/nagendra-guptha-97a0041b",
    profile: "https://rvce.edu.in/department/iem/dr-c-k-nagendra-gupta/",
  },
  {
    name: "Dr. M N Vijayakumar",
    designation: "Associate Professor",
    specialization: "Software Quality, Statistics",
    email: "vijayakumar@rvce.edu.in",
    photo: "/images/faculty/vijayakumar.jpg",
    publications: 22,
    scholarUrl: "https://scholar.google.co.in/citations?user=pYruzLAAAAAJ",
    orcid: "0000-0001-5547-5677",
    profile: "https://rvce.edu.in/department/iem/dr-m-n-vijaya-kumar/",
  },
  {
    name: "Dr. Ramaa A",
    designation: "Associate Professor",
    specialization: "Supply Chain Management, Quality, Industrial Engineering",
    email: "ramaa@rvce.edu.in",
    photo: "/images/faculty/ramaa.jpg",
    publications: 10,
    orcid: "0000-0002-4762-6583",
    researchgate: "https://www.researchgate.net/profile/Ramaa-A",
    linkedin: "https://www.linkedin.com/in/dr-ramaa-nadig-b3778b16",
    profile: "https://rvce.edu.in/department/iem/dr-ramaa-a/",
  },
  {
    name: "Dr. Shobha N S",
    designation: "Assistant Professor",
    specialization:
      "Operations Management, Production Engineering, Operations Research",
    email: "shobhans@rvce.edu.in",
    photo: "/images/faculty/shobha.jpg",
    publications: 9,
    scholarUrl: "https://scholar.google.com/citations?user=uRzdWdYAAAAJ",
    profile: "https://rvce.edu.in/department/iem/dr-shobha-n-s/",
  },
  {
    name: "Dr. Vivekanand S Gogi",
    designation: "Assistant Professor",
    specialization: "Operations Research, Total Quality Management",
    email: "vivekanands@rvce.edu.in",
    photo: "/images/faculty/vivekanand-gogi.jpg",
    publications: 44,
    scholarUrl: "https://scholar.google.co.in/citations?user=0CAe9h4AAAAJ",
    orcid: "0000-0002-7645-8806",
    profile: "https://rvce.edu.in/department/iem/dr-vivekanand-s-gogi/",
  },
  {
    name: "Dr. Vikram N Bahadurdesai",
    designation: "Assistant Professor",
    specialization:
      "Quality Control & Testing, Software Reliability, Statistics for Decision Making",
    email: "vikramnb@rvce.edu.in",
    photo: "/images/faculty/vikram.jpg",
    publications: 14,
    scholarUrl: "https://scholar.google.co.in/citations?user=yp-DAwEAAAAJ",
    orcid: "0000-0001-7669-4043",
    linkedin: "https://in.linkedin.com/in/dr-vikram-n-bahadurdesai-3b954413",
    profile: "https://rvce.edu.in/department/iem/dr-vikram-n-bahadurdesai/",
  },
  {
    name: "Dr. Chitra B T",
    designation: "Assistant Professor",
    specialization:
      "Intellectual Property Rights, Constitutional Law, Cyber Law",
    email: "chitrabt@rvce.edu.in",
    photo: "/images/faculty/chitra.jpg",
    researchgate: "https://www.researchgate.net/profile/Chitra-Bt",
    profile: "https://rvce.edu.in/department/iem/dr-chitra-b-t/",
  },
  {
    name: "Dr. Bindu Ashwini C",
    designation: "Assistant Professor",
    specialization: "Psychology",
    email: "binduashwini@rvce.edu.in",
    photo: "/images/faculty/bindu-ashwini.jpg",
    publications: 1,
    orcid: "0009-0009-4506-2065",
    profile: "https://rvce.edu.in/department/iem/dr-bindu-ashwini-c/",
  },
  {
    name: "Prof. Shruthi M N",
    designation: "Assistant Professor",
    specialization:
      "Industrial Management, Computer Integrated Manufacturing, Robotics & Automation",
    email: "shruthimn@rvce.edu.in",
    photo: "/images/faculty/shruthi.jpg",
    profile: "https://rvce.edu.in/department/iem/prof-shruthi-m-n/",
  },
  {
    name: "Prof. B Nandini",
    designation: "Assistant Professor",
    specialization:
      "Management & Entrepreneurship, HRM, Marketing Management, Metrology & Measurements",
    email: "nandinibiem@rvce.edu.in",
    photo: "/images/faculty/nandini.jpg",
    publications: 18,
    scholarUrl: "https://scholar.google.co.in/citations?user=E_iHdH8AAAAJ",
    researchgate: "https://www.researchgate.net/profile/Nandini-B",
    profile: "https://rvce.edu.in/department/iem/prof-b-nandini/",
  },
  {
    name: "Prof. Bhaskar M G",
    designation: "Assistant Professor",
    specialization:
      "Management & Entrepreneurship, Organizational Behavior, Operations Management",
    email: "bhaskarmg@rvce.edu.in",
    photo: "/images/faculty/bhaskar.jpg",
    publications: 10,
    scholarUrl: "https://scholar.google.com/citations?user=OzU3wI4AAAAJ",
    linkedin: "https://www.linkedin.com/in/bhaskar-m-g-886444213",
    profile: "https://rvce.edu.in/department/iem/prof-bhaskar-m-g/",
  },
  {
    name: "Dr. N S Narahari",
    designation: "Visiting Professor",
    specialization: "Human Resource Management, Reliability Engineering",
    email: "naraharins@rvce.edu.in",
    photo: "/images/faculty/narahari.jpg",
    publications: 152,
    scholarUrl: "https://scholar.google.co.in/citations?user=uF8xKMEAAAAJ",
    orcid: "0000-0001-9677-3945",
    profile: "https://rvce.edu.in/department/iem/n-s-narahari/",
  },
];

export interface FacultyDetail {
  qualification: string;
  experience: string;
  joined?: string;
  bio?: string;
}

/** Keyed by faculty `name`. Verified from official RVCE profile pages, June 2026. */
export const facultyDetails: Record<string, FacultyDetail> = {
  "Dr. Rajeswara Rao K V S": {
    qualification:
      "Ph.D (Kuvempu University); M.S. Manufacturing Management (BITS Pilani); B.E. Industrial & Production Engineering (RVCE)",
    experience: "26 years teaching · 2 years industry",
    joined: "1999",
    bio: "Head of the Department since January 2025. Before academia he worked as a Quality Engineer in the garment-processing industry. His work spans industrial engineering, applied ergonomics and the functional areas of management.",
  },
  "Dr. K N Subramanya": {
    qualification:
      "Ph.D Supply Chain Management; MBA (HR); M.Tech Industrial Management; B.E. Industrial & Production Engineering",
    experience: "34+ years in teaching, research & administration",
    bio: "Principal of RVCE. He has held key positions including Director (Administration), Head of the IEM Department and Vice Principal, and has guided 100+ UG/PG projects and several research scholars.",
  },
  "Dr. C K Nagendra Gupta": {
    qualification: "Ph.D (VTU — Faculty of Mechanical Engineering Sciences)",
    experience: "28 years teaching · 5 years industry",
    joined: "1997",
  },
  "Dr. M N Vijayakumar": {
    qualification:
      "Ph.D (Avinashilingam University, Coimbatore); M.Tech (VTU)",
    experience: "19 years teaching · 2 years industry",
    joined: "2005",
  },
  "Dr. Ramaa A": {
    qualification:
      "Ph.D (Avinashilingam University for Women, Coimbatore); M.Tech (VTU)",
    experience: "20 years teaching",
    joined: "2006",
    bio: "Associate Professor and Associate Dean — Placement & Training. Her work centres on supply chain management, quality and industrial engineering.",
  },
  "Dr. Shobha N S": {
    qualification: "Ph.D (VTU, Belagavi); M.Tech (VTU)",
    experience: "21 years teaching",
    joined: "2005",
  },
  "Dr. Vivekanand S Gogi": {
    qualification:
      "Ph.D (VTU, Belagavi); M.Tech (Karnataka University, Dharwad)",
    experience: "24 years",
    joined: "2005",
  },
  "Dr. Vikram N Bahadurdesai": {
    qualification:
      "Ph.D (Avinashilingam University, Coimbatore); M.Tech (VTU)",
    experience: "18 years teaching · 1 year industry",
    joined: "2005",
  },
  "Dr. Chitra B T": {
    qualification:
      "Ph.D in Law (University of Mysore); M.Phil; LL.M (University of Mysore)",
    experience: "15 years teaching",
    joined: "2006",
  },
  "Dr. Bindu Ashwini C": {
    qualification:
      "Ph.D (University of Mysore); M.Sc Clinical Psychology (Bangalore University); B.Sc (BMSCE)",
    experience: "24 years",
    joined: "2009",
  },
  "Prof. Shruthi M N": {
    qualification: "M.Tech (VTU); Ph.D (VTU, Belagavi — registered 2015)",
    experience: "17 years",
    joined: "2008",
  },
  "Prof. B Nandini": {
    qualification:
      "M.Tech in Manufacturing Engineering & Management (VTU); Ph.D (registered 2017)",
    experience: "16 years teaching",
    joined: "2011",
  },
  "Prof. Bhaskar M G": {
    qualification: "M.Tech (VTU, 2012)",
    experience: "11 years teaching · 1 year industry",
    joined: "2014",
  },
  "Dr. N S Narahari": {
    qualification:
      "Ph.D (Avinashilingam University, Coimbatore); M.Tech (IIT Bombay)",
    experience: "35 years teaching",
    joined: "1987",
    bio: "With the department since 1987 — a founding-era faculty member, now Visiting Professor. His expertise spans HRM, reliability engineering, quality management and product design & manufacturing.",
  },
};

// Derived from the department's placement records for the last four drives
// (2022–23 → 2025–26). `companies` = distinct recruiters on campus,
// `offers` = total offers made, `selected` = offers accepted (offers minus
// declined, where recorded). `avgLPA`/`maxLPA` are the mean and highest CTC
// across all offers with a disclosed annual package (the 2025–26 average
// reflects the department's official reported figure). 2025–26 is the
// current, still-ongoing drive.
export const placementData = [
  {
    year: "2025–26",
    companies: 23,
    offers: 48,
    selected: 42,
    avgLPA: 12.45,
    maxLPA: 22.5,
    ongoing: true,
  },
  {
    year: "2024–25",
    companies: 28,
    offers: 49,
    selected: 40,
    avgLPA: 9.5,
    maxLPA: 21.45,
  },
  {
    year: "2023–24",
    companies: 31,
    offers: 52,
    selected: 52,
    avgLPA: 9.23,
    maxLPA: 18.0,
  },
  {
    year: "2022–23",
    companies: 35,
    offers: 50,
    selected: 50,
    avgLPA: 9.18,
    maxLPA: 16.76,
  },
];

// Outcomes of the last three graduating batches (department Table 4.6.1:
// placement, higher studies and entrepreneurship). `finalYear` = FS, the
// number of final-year students. Placement index P = (placed + higher
// studies + entrepreneurs) / FS × 100; the department averages the three
// rounded P values (88.55).
export interface BatchOutcome {
  batch: string;
  finalYear: number;
  placed: number;
  higherStudies: number;
  entrepreneurs: number;
}

export const batchOutcomes: BatchOutcome[] = [
  { batch: "2020–24", finalYear: 65, placed: 53, higherStudies: 2, entrepreneurs: 2 },
  { batch: "2021–25", finalYear: 64, placed: 46, higherStudies: 1, entrepreneurs: 6 },
  { batch: "2022–26", finalYear: 62, placed: 51, higherStudies: 2, entrepreneurs: 6 },
];

export interface RecruiterOffer {
  company: string;
  /** Annual CTC as recorded in the placement sheet, e.g. "₹22.5 LPA".
   *  A range ("₹8–17.5 LPA") means multiple roles/offers at that company. */
  ctc: string;
  role: string;
}

// Company-wise offers from the current 2025–26 drive — package and role as
// recorded in the department's placement sheet, highest package first.
export const recruiterOffers: RecruiterOffer[] = [
  { company: "Skyworks", ctc: "₹22.5 LPA", role: "Foundry Operations Intern / Supply Chain Analyst Intern" },
  { company: "HPE", ctc: "₹8–17.5 LPA", role: "Supply Chain Analyst / Digital Transformation Analyst" },
  { company: "Applied Materials", ctc: "₹15–17.5 LPA", role: "Supplier Engineer / Buyer" },
  { company: "Blinkit (Eternal)", ctc: "₹17 LPA", role: "Associate Program Manager" },
  { company: "Micron", ctc: "₹13.17 LPA", role: "Manufacturing Engineer" },
  { company: "Schneider Electric", ctc: "₹12 LPA", role: "Industrialization Quality / R&D" },
  { company: "GlobalFoundries", ctc: "₹12 LPA", role: "Supply Chain Intern" },
  { company: "Hyperface", ctc: "₹11 LPA", role: "Product Manager Intern" },
  { company: "Bosch", ctc: "₹11 LPA", role: "Technical Graduate Trainee" },
  { company: "Honda", ctc: "₹10 LPA", role: "Graduate Engineer Trainee" },
  { company: "Airbus", ctc: "₹10 LPA", role: "SAP QM Functional Analyst" },
  { company: "Stackbox", ctc: "₹10 LPA", role: "Supply Chain & Operations Analyst" },
  { company: "EY", ctc: "₹9.19 LPA", role: "Associate Consultant – PAS" },
  { company: "AkzoNobel", ctc: "₹9 LPA", role: "Graduate Engineer Trainee" },
  { company: "Havells", ctc: "₹8.5 LPA", role: "Young Engineers Program" },
  { company: "Tejas Networks", ctc: "₹7.5 LPA", role: "Industrial Engineer / Supply Chain & Operations Analyst" },
  { company: "SBM Offshore", ctc: "₹7.4 LPA", role: "Supply Chain Trainee" },
  { company: "Gemba Concepts", ctc: "₹6 LPA", role: "Lean Consultant" },
  { company: "The Math Company", ctc: "₹5.5 LPA", role: "Trainee Analyst" },
  { company: "TTK Prestige", ctc: "₹5.5 LPA", role: "Graduate Engineer Trainee" },
  { company: "GEA", ctc: "₹5 LPA", role: "Graduate Engineer Trainee" },
  { company: "Mahindra Aerospace", ctc: "₹4.5 LPA", role: "Industrial Engineer" },
  { company: "Hachidori Robotics", ctc: "₹3.6 LPA", role: "Solution Engineer (Technical)" },
];

// Notable recruiters from the preceding drives (2022–23 → 2024–25) whose
// current-year package isn't listed above.
export const otherRecruiters = [
  "Amazon",
  "J.P. Morgan",
  "Cisco",
  "Intel",
  "Deloitte",
  "Genpact",
  "Grant Thornton",
  "Volvo",
  "Hyundai",
  "Honeywell",
  "Titan",
  "Flipkart",
  "Licious",
  "o9 Solutions",
  "Blue Yonder",
  "Tredence",
  "Ingersoll Rand",
];

export const professionalSocieties = [
  { abbr: "IIIE", name: "Indian Institution of Industrial Engineering" },
  { abbr: "ORSI", name: "Operational Research Society of India" },
  { abbr: "IIMM", name: "Indian Institute of Materials Management" },
  { abbr: "NIQR", name: "National Institution for Quality & Reliability" },
  { abbr: "QCFI", name: "Quality Circle Forum of India" },
  { abbr: "ISQ", name: "Indian Society for Quality" },
  { abbr: "SIVAM", name: "Society for Industrial Engineering & Management" },
];

export interface DeptEvent {
  day: string;
  monthYear: string;
  title: string;
  text: string;
  upcoming?: boolean;
}

export const events: DeptEvent[] = [
  {
    day: "20–22",
    monthYear: "Nov 2026",
    title: "CSITSS 2026 — 10th International Conference",
    text: "Computational Systems & Information Technology for Sustainable Solutions, hosted at RVCE — featuring Best PhD Thesis and Best Research Paper awards.",
    upcoming: true,
  },
  {
    day: "24–25",
    monthYear: "Jun 2026",
    title: "Leadership Workshop for NTTF Faculty — three IEM sessions",
    text: "IEM faculty led three sessions at the 2-day workshop organised under RVCE's Centre for Education, Digital Learning and Research (CEDLR) and IQAC: Dr. N S Narahari on “Decision Making & Problem Solving”, Dr. K N Subramanya on “Strategic Planning & Implementation — Role of Leadership”, and Dr. Rajeswara Rao K V S on “Change Management & Innovation”.",
  },
  {
    day: "23",
    monthYear: "Jun 2026",
    title: "Invited Talk — “What AI Cannot Take From You”",
    text: "Mr. Anjan Kasi Sampath on the three skills that keep engineers hired, trusted and impossible to replace. 150 students and 30 faculty attended; organised with the Department of Placement & Training, RVCE.",
  },
  {
    day: "22",
    monthYear: "Jun 2026",
    title: "AUKOM Certification Distribution",
    text: "Certificates from the AUKOM metrology programme with Carl Zeiss India were presented to students at the IEM Seminar Hall.",
  },
  {
    day: "12",
    monthYear: "Jun 2026",
    title: "Expert Lecture — Entrepreneurship in the Era of AI",
    text: "Prof. Craig G. Downing, Associate Dean for Lifelong Learning at Rose-Hulman Institute of Technology (USA) and a Lean Six Sigma Master Black Belt. 40 students and 10 faculty attended; organised by Dr. Vikram N B and Dr. Rajeswara Rao K V S.",
  },
  {
    day: "11",
    monthYear: "Jun 2026",
    title: "Best Project Prize Distribution — VIII Semester",
    text: "Prizes for the best final-year projects were presented at the IEM Seminar Hall.",
  },
  {
    day: "8–12",
    monthYear: "Jun 2026",
    title: "Six Sigma Certification Course — Prof. Craig G. Downing",
    text: "An intensive Six Sigma certification course for 25 sixth-semester students from the Industrial Engineering & Management, Mechanical Engineering and Aerospace Engineering departments, held at the IEM Seminar Hall.",
  },
  {
    day: "30",
    monthYear: "May 2026",
    title: "Field Trip to Belur — Photography & Film Making (AEC)",
    text: "Fourth-semester students travelled to Belur as part of the Photography and Film Making ability-enhancement course, accompanied by Dr. Ramaa A.",
  },
  {
    day: "29",
    monthYear: "May 2026",
    title: "Project Exhibition 2026 & Final-Year Farewell",
    text: "The department held its project exhibition for VIII semester students, followed by the farewell function for the graduating batch.",
  },
  {
    day: "23",
    monthYear: "May 2026",
    title: "Parents–Teachers Meeting (Higher Semesters)",
    text: "The department hosted parents of higher-semester students for a review of academic progress and departmental activities.",
  },
  {
    day: "22",
    monthYear: "May 2026",
    title: "“Productivity to Prosperity” — MSME Report Released at BCIC",
    text: "Dr. K N Subramanya and Dr. Ramaa A helped compile a strategic report on MSME manufacturing in India with a focus on Bengaluru and Karnataka — “Advancing Manufacturing Excellence through Innovation and Technology”. Released at a BCIC event at Hotel ITC Windsor, Bengaluru.",
  },
  {
    day: "20",
    monthYear: "May 2026",
    title: "Research Discussion — ACE Designers Ltd, Bengaluru",
    text: "Dr. K N Subramanya, Dr. Rajeswara Rao K V S, Dr. Ramaa A, Dr. M N Vijayakumar and Dr. Vivekanand S Gogi visited ACE Designers Ltd to discuss a research project on an AI-driven integrated platform for bill-of-materials validation, inventory intelligence and cost optimisation in manufacturing systems.",
  },
  {
    day: "11",
    monthYear: "May 2026",
    title: "Strategic Ideathon — “Tensions to Transformation”",
    text: "“Optimizing Systems in a World of Conflict”, organised by the Indian Institution of Industrial Engineering (IIIE), Bengaluru Chapter with the Institute of Industrial & Systems Engineers (IISE), at BMS College of Engineering. Dr. Ramaa A served on the organising committee.",
  },
  {
    day: "8",
    monthYear: "May 2026",
    title: "TOPS Convention 2026",
    text: "Hosted by the Indian Society for Quality (ISQ) and RVCE with 200 industry participants. Organised by Dr. K N Subramanya and Dr. Shobha N S; Dr. C K Nagendra Gupta and Dr. Rajeswara Rao K V S served on the jury panel.",
  },
  {
    day: "7",
    monthYear: "May 2026",
    title: "Industrial Visit — Tru Glass (Uma Industries), Peenya",
    text: "38 fourth-semester students studied the end-to-end glass manufacturing and fabrication workflow and the commercial applications of different glass products. Coordinators: Prof. Nandini B and Prof. Shruthi M N.",
  },
  {
    day: "28",
    monthYear: "Apr 2026",
    title: "Expert Talk — Electronics Manufacturing Industry in India & Globally",
    text: "Dr. Ing. Sirous Etemadi on India's semiconductor ecosystem under the PLI scheme and global trends in automotive electronics, IoT and smart manufacturing. Organised by the Placement Department (coordinator Dr. Ramaa A).",
  },
  {
    day: "27",
    monthYear: "Apr 2026",
    title: "Seminar — Business Culture of Japanese Companies",
    text: "Kazumitsu Kuroda (Japan Productivity Center) on Kaizen, Monozukuri and Omotenashi — the cultural roots of Japanese quality. 250 participants; coordinated by Dr. Ramaa A.",
  },
  {
    day: "24",
    monthYear: "Apr 2026",
    title: "Industrial Visit — Amazon Fulfilment Centre (BLR8), Bengaluru",
    text: "24 students explored large-scale warehouse operations — Warehouse Management System (WMS), barcode scanning, conveyor systems and automated dimensioning. Coordinator: Prof. Bhaskar M G.",
  },
  {
    day: "22",
    monthYear: "Apr 2026",
    title: "“Study in Europe” Awareness Event",
    text: "RVCE–INDOGERMAN Collaborative Cell hosted delegates from leading European universities on scholarships, visas and admissions, at the Design Thinking Huddle. 100 students; coordinator Dr. Vikram N B.",
  },
  {
    day: "30 Mar – 3 Apr",
    monthYear: "2026",
    title: "AMISE 5.0 — Conference Paper Presentations",
    text: "Students and faculty presented three papers on AI in manufacturing (video summarization, screw-presence detection, assembly-line balancing) at AMISE 5.0, Dayananda Sagar Academy of Technology & Management.",
  },
  {
    day: "24–26",
    monthYear: "Mar 2026",
    title: "AUKOM 1 — Metrology Training & Certification",
    text: "A 3-day AUKOM Level 1 course with Carl Zeiss India on coordinate measuring machines (CMMs), precision measurement and quality assurance. 70 students certified. Coordinator: Prof. Nandini B.",
  },
  {
    day: "Jan–Feb",
    monthYear: "2026",
    title: "Turing Award Laureate Prof. Jeffrey D. Ullman visits RVCE",
    text: "The Turing Award-winning computer scientist spoke on the impact of AI in education — that AI aids coding but strong fundamentals remain essential, and AI is a collaborator, not a replacement.",
  },
  {
    day: "23.02 – 13.03",
    monthYear: "2026",
    title: "International Certificate Course — Smart Manufacturing (Batch 3)",
    text: "Jointly offered by RVCE and Fachhochschule Dortmund (Germany); 26 RVCE and 7 FH Dortmund participants. Batch 3 inaugurated 23 Feb; FH Dortmund delegates also visited the VTU Regional Office.",
  },
  {
    day: "18",
    monthYear: "Feb 2026",
    title: "MoU — Fintech Center of Excellence × Cettlx (VealthX)",
    text: "A Memorandum of Understanding for training and software development in the fintech domain, valid until 2030, to build industry-relevant student skills.",
  },
  {
    day: "20–22",
    monthYear: "Nov 2025",
    title: "CSITSS-2025 — 9th IEEE International Conference",
    text: "Computational Systems & Information Technology for Sustainable Solutions, hosted at RVCE in association with Florida International University and FH Dortmund; technically co-sponsored by IEEE Bangalore Section.",
  },
  {
    day: "24",
    monthYear: "Nov 2025",
    title: "MoU — MSGP Infra Tech (Sustainable Waste Management & Circular Economy)",
    text: "RVCE signed an MoU with MSGP Infra Tech Pvt. Ltd. for training and capacity building in sustainable waste management and circular economy, spanning the IEM, CSE, ECE and ET departments.",
  },
  {
    day: "13",
    monthYear: "Dec 2025",
    title: "BeeHive 2.0 — Case-let Competition",
    text: "An IDEA case-study contest facilitated by Dr. M. A. Narasimha Murthy (Senior Director, Infineon Technologies), sharpening students' analytical reasoning and industry mindset.",
  },
  {
    day: "3–5",
    monthYear: "Nov 2025",
    title: "ICEAMST-2025 — 3rd International Conference",
    text: "Emerging Applications of Material Science and Technology, conducted at RVCE, with department faculty as local-arrangement, web and conference chairs.",
  },
  {
    day: "3–7",
    monthYear: "Nov 2025",
    title: "23rd Asian Network for Quality (ANQ) Congress",
    text: "Department faculty served as organisers and contributors at the ANQ Congress, MS Ramaiah University of Applied Sciences — strengthening international collaboration in quality management.",
  },
  {
    day: "25",
    monthYear: "Aug 2025",
    title: "Graduation Ceremony 2025 — Chief Guest ISRO Chairman",
    text: "RVCE's convocation at Poornima Palace, with Dr. V. Narayanan, Chairman of ISRO, as chief guest. The department graduated 49 students; Diya K Mutha won the Gold Medal for first rank.",
  },
  {
    day: "22",
    monthYear: "Sep 2025",
    title: "MoU — HOF University of Applied Sciences, Germany",
    text: "RVCE's sixth German partner institution. A visiting HOF delegation toured the MG and WIRIN Labs, complementing existing ties with THWS, THR and HTW Dresden.",
  },
  {
    day: "8",
    monthYear: "Jul 2025",
    title: "RVCE–Berlin Talent Event",
    text: "Hosted with E-Cell and the Indo-German Collaborative Cell; chief guest Senator Franziska Giffey (Berlin) with a delegation of German CEOs. Keynote on Berlin's startup ecosystem and a “Bengaluru to Berlin” panel.",
  },
  {
    day: "16",
    monthYear: "Sep 2025",
    title: "MANTHAN 2025 — “Green Pay” wins at FKCCI",
    text: "An IEM team (Nihal, Chinmaya, Disha, Devdeekshith) placed 4th of 537 teams with a ₹75,000 cash award at the FKCCI business-plan competition. Mentor: Dr. Ramaa A.",
  },
  {
    day: "23–24",
    monthYear: "Jan 2025",
    title: "Symposium — Digital Transformation through Quality 4.0",
    text: "Organised by the ISQ Bangalore Chapter and RVCE, with an industry visit to Carl Zeiss and Sansera Engineering as part of the Quality 4.0 track.",
  },
  {
    day: "Mar",
    monthYear: "2025",
    title: "MoU — Tata Technologies CIIIT (₹50 crore)",
    text: "RVCE and Tata Technologies established the Center for Invention, Innovation, Incubation & Training on campus — a first-of-its-kind southern-India initiative in smart manufacturing and Industry 4.0.",
  },
  {
    day: "Sep",
    monthYear: "2025",
    title: "Design Thinking & AI — Faculty Development Programme",
    text: "A five-day FDP on Design Thinking and Artificial Intelligence applied to Civil Engineering and Education, attended by 60 participants. IEM-RVCE faculty led a full-day hands-on session as guest resource persons at Adichunchanagiri Institute of Technology, Chikkamagalur.",
  },
  {
    day: "13–14",
    monthYear: "Jun 2025",
    title: "AI-ML Training for ABFRL (Industry Programme)",
    text: "A two-day intensive AI & ML training programme designed and delivered by IEM-RVCE faculty for the garment-manufacturing division of Aditya Birla Fashion & Retail (ABFRL) at its Chandapura plant — spanning eight sessions of AI-ML concepts and hands-on coding.",
  },
  {
    day: "16–18",
    monthYear: "May 2025",
    title: "EduAIthon 2025",
    text: "“Breaking Barriers: Simplifying Complex Engineering Concepts” — an institute innovation event.",
  },
  {
    day: "Jan",
    monthYear: "2025",
    title: "ISQ Symposium 2025",
    text: "A two-day symposium of the Indian Society for Quality (ISQ) organized by the Department of IEM, RVCE, including an industry visit to Sansera Engineering.",
  },
  {
    day: "Feb",
    monthYear: "2024",
    title: "International Certificate on Smart Manufacturing (with FH Dortmund)",
    text: "A seven-week India–Germany programme with FH Dortmund University — three weeks hosted at RVCE and four at TU Dortmund — bringing RVCE and German students together. IEM faculty led a hands-on Power BI session on “Data Visualization in Smart Manufacturing.”",
  },
  {
    day: "27–28",
    monthYear: "Feb 2024",
    title: "Rosenheim University Academic Visit",
    text: "Prof. Andreas Doleshel and Prof. Peter Zentgraft of Rosenheim University, Germany, visited RVCE — conducting sessions for visiting THWS students and exploring research collaboration with IEM-RVCE faculty.",
  },
  {
    day: "23–24",
    monthYear: "Sep 2022",
    title: "First ISQ Symposium",
    text: "Inaugural symposium of the Indian Society for Quality, hosted at RVCE with department faculty chairing sessions.",
  },
  {
    day: "10",
    monthYear: "Feb 2023",
    title: "Workshop: Entrepreneurship Development — Opportunities & Challenges",
    text: "Organized in collaboration with MSME (Micro, Small & Medium Enterprises).",
  },
  {
    day: "28–29",
    monthYear: "Oct 2021",
    title: "National Conference — Critical Thinking for Gen Z (CTGZMA-2021)",
    text: "An AICTE-sponsored national conference (in association with ISTE) hosted by the department, where IEM faculty and students won multiple Best Paper awards.",
  },
  {
    day: "21–25",
    monthYear: "Jun 2021",
    title: "AICTE-ATAL FDP — Operational Excellence through Digitalisation of Supply Chain",
    text: "A 5-day faculty development programme conducted by the Department of IEM with around 200 participants from across India.",
  },
  {
    day: "Jul",
    monthYear: "2019",
    title: "AICTE FDP — Workplace Ergonomics: Perspectives, Principles & Practices",
    text: "A two-week AICTE-sponsored faculty development programme organised by the Department of IEM.",
  },
  {
    day: "24–25",
    monthYear: "Jul 2017",
    title: "Workshop on Intellectual Property Rights (IPR)",
    text: "A two-day workshop organised by the Department of IEM in association with Djuris.",
  },
  {
    day: "2019",
    monthYear: "Ongoing",
    title: "Indo-German Collaboration with FHWS, Germany",
    text: "Design-thinking workshops and an undergraduate collaboration between RVCE/IEM and THWS — Technical University of Applied Sciences Würzburg-Schweinfurt (formerly FHWS), Germany.",
  },
];

export interface HistoryMilestone {
  year: string;
  title: string;
  text: string;
}

export const departmentHistory: HistoryMilestone[] = [
  {
    year: "1963",
    title: "RVCE is founded",
    text: "R.V. College of Engineering is established under the Rashtreeya Sikshana Samithi Trust (RSST).",
  },
  {
    year: "1980",
    title: "IEM begins",
    text: "The Industrial Engineering and Management programme is introduced at RVCE.",
  },
  {
    year: "1985",
    title: "An independent department",
    text: "IEM becomes a standalone department under Bangalore University.",
  },
  {
    year: "1992",
    title: "Engineering meets management",
    text: "Renamed 'Industrial Engineering and Management' to reflect its combined engineering and management focus.",
  },
  {
    year: "2007",
    title: "Autonomy granted",
    text: "The department is granted autonomous status by VTU, Belagavi and UGC, New Delhi.",
  },
  {
    year: "2008",
    title: "RVCE turns autonomous",
    text: "R.V. College of Engineering itself is granted autonomous status.",
  },
  {
    year: "Present",
    title: "Where it stands today",
    text: "NBA-accredited, a VTU-recognized Research Centre, a 60-seat UG intake, and B.E., M.Sc (Engg.), and Ph.D. programmes.",
  },
];

export interface CurriculumDomain {
  id: string;
  label: string;
  color: string;
}

export const curriculumDomains: CurriculumDomain[] = [
  { id: "ops", label: "Operations & Analytics", color: "#2d5da1" },
  { id: "scm", label: "Supply Chain", color: "#1f9d8f" },
  { id: "quality", label: "Quality", color: "#ff4d4d" },
  { id: "mgmt", label: "Management & HR", color: "#c2751a" },
  { id: "design", label: "Design & Manufacturing", color: "#7048b6" },
  { id: "finance", label: "Finance & Marketing", color: "#2f9e44" },
];

export interface CurriculumCourse {
  code: string;
  name: string;
  /** semester (3–8) in which the course is offered (2025 scheme for 3–4,
   * 2022 scheme for 5–8) */
  sem: number;
  /** matches a CurriculumDomain id */
  domain: string;
  description: string;
  /** faculty names — must match entries in `faculty` exactly; empty when
   * the allocation varies year to year or the course is taught by another
   * department */
  faculty: string[];
}

// Core (non-elective) courses, semesters 3–8: semesters 3–4 follow the 2025
// scheme, semesters 5–8 the 2022 scheme, as listed
// in the official scheme & syllabus booklets. Elective groups (Basket
// courses, Professional Core Electives, Institutional Electives, NPTEL,
// Ability Enhancement) and audit/bridge courses are intentionally excluded.
// Semester 8 carries only the Major Project (IM481P).
export const curriculumCourses: CurriculumCourse[] = [
  // ── Semester 3 (2025 scheme) ──
  {
    code: "MA231TB",
    name: "Statistics, Laplace Transform and Numerical Methods",
    sem: 3,
    domain: "ops",
    description:
      "Statistics, curve fitting, Laplace transforms, complex analysis, and numerical methods for PDEs — the mathematical toolkit behind the analytics-heavy semesters that follow.",
    faculty: [],
  },
  {
    code: "CV232TA",
    name: "Environment and Sustainability",
    sem: 3,
    domain: "mgmt",
    description:
      "Ecosystems, natural resources and waste management, sustainable development and the circular economy, green technologies, and environmental governance, safety and CSR.",
    faculty: [],
  },
  {
    code: "IM233AI",
    name: "Work Systems Design",
    sem: 3,
    domain: "ops",
    description:
      "Work study, method and time study, work measurement, and workplace design to improve productivity and design efficient, human-centred work systems. Theory with integrated lab.",
    faculty: ["Dr. Rajeswara Rao K V S", "Dr. Vikram N Bahadurdesai", "Prof. Shruthi M N"],
  },
  {
    code: "IM334AI",
    name: "Manufacturing Processes and Automation",
    sem: 3,
    domain: "design",
    description:
      "Casting and forming, the theory of metal cutting and tool life, NC/CNC part programming, automation strategies, and industrial robotics. Theory with integrated lab.",
    faculty: ["Prof. Shruthi M N"],
  },
  {
    code: "IM335AI",
    name: "Digital Measurements and Metrology",
    sem: 3,
    domain: "quality",
    description:
      "Measurement systems, sensors and transducers, data acquisition and digital measurement, engineering metrology, GD&T, and advanced measurement techniques. Theory with integrated lab.",
    faculty: ["Prof. B Nandini"],
  },
  {
    code: "IM236AT",
    name: "Human Resource Management and Analytics",
    sem: 3,
    domain: "mgmt",
    description:
      "HRM functions, job analysis, HR planning and talent acquisition, training and performance appraisal, then HR data, metrics, and analytics for people decisions.",
    faculty: [],
  },

  // ── Semester 4 (2025 scheme) ──
  {
    code: "IM341AT",
    name: "Probability and Applied Statistics",
    sem: 4,
    domain: "ops",
    description:
      "Probability, discrete and continuous distributions, simple and multiple regression, and single-sample inference, with MATLAB implementation. The statistical foundation for analytics and quality work.",
    faculty: [],
  },
  {
    code: "ME242TB",
    name: "Material Science for Engineers",
    sem: 4,
    domain: "design",
    description:
      "Mechanical properties, fatigue and creep, crystal defects and strengthening mechanisms, phase and Fe-C diagrams, heat treatment, and modern semiconductor processing.",
    faculty: [],
  },
  {
    code: "IM243AI",
    name: "Principles of Ergonomics",
    sem: 4,
    domain: "ops",
    description:
      "Anthropometry and workspace design, human–machine interaction, environmental and cognitive ergonomics, and IoT-based ergonomic applications. Theory with integrated lab.",
    faculty: [],
  },
  {
    code: "IM244AI",
    name: "Operations Research",
    sem: 4,
    domain: "ops",
    description:
      "Mathematical models for decision making — linear programming and the simplex method, transportation problems, project networks (CPM/PERT), and game theory. Theory with integrated lab.",
    faculty: ["Dr. Shobha N S", "Dr. Vivekanand S Gogi"],
  },
  {
    code: "IM245AT",
    name: "Marketing Management",
    sem: 4,
    domain: "finance",
    description:
      "Markets, segmentation and positioning, and consumer behaviour, followed by digital marketing — content, social media, and conversion optimisation.",
    faculty: ["Dr. Vikram N Bahadurdesai"],
  },
  {
    code: "IM248DL",
    name: "Applied Design Thinking Lab",
    sem: 4,
    domain: "design",
    description:
      "Teams of two or three take a societal challenge through empathy, design, ideation, prototyping, and testing, reviewed at every stage.",
    faculty: [],
  },

  // ── Semester 5 ──
  {
    code: "HS351TA",
    name: "Entrepreneurship and Intellectual Property Rights",
    sem: 5,
    domain: "mgmt",
    description:
      "From idea to venture — opportunity recognition, business models, and funding — plus patents, copyrights, and trademarks to protect what you create.",
    faculty: ["Dr. Chitra B T"],
  },
  {
    code: "IM352IA",
    name: "Operations Management",
    sem: 5,
    domain: "ops",
    description:
      "Planning and running production systems — forecasting, capacity, aggregate planning, scheduling, and inventory. Theory and practice.",
    faculty: ["Dr. Shobha N S"],
  },
  {
    code: "IM353IA",
    name: "Quality Assurance",
    sem: 5,
    domain: "quality",
    description:
      "Building quality into products and processes. Inspection, statistical process control, reliability, and quality systems. Theory and practice.",
    faculty: ["Dr. M N Vijayakumar"],
  },
  {
    code: "IM254TA",
    name: "Finance Accounting and Costing",
    sem: 5,
    domain: "finance",
    description:
      "Financial statements, cost accounting, budgeting, and engineering economics — reading the numbers behind management decisions.",
    faculty: ["Prof. Bhaskar M G"],
  },

  // ── Semester 6 ──
  {
    code: "HS261TA",
    name: "Principles of Management and Economics",
    sem: 6,
    domain: "mgmt",
    description:
      "Core management functions and microeconomic reasoning for engineers who will lead teams and read markets.",
    faculty: ["Dr. C K Nagendra Gupta", "Prof. Bhaskar M G"],
  },
  {
    code: "IM362IA",
    name: "Supply Chain Management",
    sem: 6,
    domain: "scm",
    description:
      "Sourcing, logistics, and distribution. Inventory strategy, network design, and coordination across supply networks. Theory and practice.",
    faculty: ["Dr. K N Subramanya", "Dr. Ramaa A"],
  },
  {
    code: "IM363IA",
    name: "Ergonomics",
    sem: 6,
    domain: "ops",
    description:
      "Human factors engineering — anthropometry, workplace and equipment design fitted to human capabilities and limitations. Theory and practice.",
    faculty: ["Dr. Rajeswara Rao K V S"],
  },
  {
    code: "IM364TA",
    name: "Human Resource Management & Analytics",
    sem: 6,
    domain: "mgmt",
    description:
      "Recruiting, developing, and retaining people — organizational behavior and performance, with analytics applied to workforce decisions.",
    faculty: ["Dr. Rajeswara Rao K V S", "Dr. N S Narahari", "Prof. B Nandini"],
  },

  // ── Semester 7 ──
  {
    code: "HS271TA",
    name: "Indian Knowledge System",
    sem: 7,
    domain: "mgmt",
    description:
      "India's traditional knowledge systems — science, technology, philosophy, and governance — and their relevance to modern engineering practice.",
    faculty: [],
  },
  {
    code: "IM372IA",
    name: "Product Design & Development",
    sem: 7,
    domain: "design",
    description:
      "Turning concepts into manufacturable products. Requirements, design for manufacturing, and development workflows. Theory with integrated lab.",
    faculty: ["Prof. Shruthi M N"],
  },
  {
    code: "IM373TA",
    name: "Total Quality Management",
    sem: 7,
    domain: "quality",
    description:
      "An organization-wide approach to continuous improvement. Six Sigma, customer focus, and a culture of quality.",
    faculty: ["Dr. Vivekanand S Gogi", "Dr. Ramaa A"],
  },
];

export const researchThemes = [
  "Operations Research & Systems Optimization",
  "Manufacturing Systems & Automation",
  "Supply Chain & Logistics Management",
  "Human Factors & Ergonomics",
  "Quality & Reliability Engineering",
  "Data Analytics & Decision Sciences",
  "Sustainability & Circular Economy",
  "Technology Management & Innovation",
];

export const researchMetrics = {
  journalArticles: 202,
  booksChapters: 4,
  otherPublications: 125,
  scopusCitations: 213,
  hIndex: 8,
};

export interface Lab {
  name: string;
  description: string;
  /** Live photo URL from the official RVCE laboratories page */
  photo?: string;
}

export const labs: Lab[] = [
  {
    name: "Nondestructive Testing Laboratory",
    description:
      "Ultrasonic, eddy-current, magnetic-particle and liquid-penetrant testing to inspect materials and components for defects without damage.",
    photo: "/images/labs/nondestructive-testing.jpg",
  },
  {
    name: "Machine Shop",
    description:
      "Hands-on manufacturing — machining, welding and fabrication on conventional machine tools.",
    photo: "/images/labs/machine-shop.jpg",
  },
  {
    name: "Computer Lab",
    description:
      "Workstations running ERP, simulation, CAD and analytics software used across the curriculum.",
    photo: "/images/labs/computer-lab.png",
  },
  {
    name: "Metrology & Inspection Laboratory",
    description:
      "Precision instruments for dimensional metrology, gauging and quality inspection.",
    photo: "/images/labs/metrology.jpg",
  },
  {
    name: "Industrial Engineering Laboratory",
    description:
      "Work study, time-and-motion analysis, plant layout and method engineering.",
    photo: "/images/labs/industrial-engineering.jpg",
  },
  {
    name: "Ergonomics Laboratory",
    description:
      "Human-factors engineering — anthropometry, workplace design and usability assessment.",
    photo: "/images/labs/ergonomics.jpg",
  },
  {
    name: "CNC & Robotics Lab",
    description:
      "CNC machining, robotics and automation for computer-integrated manufacturing.",
    photo: "/images/labs/cnc-robotics.jpg",
  },
  {
    name: "Statistical Quality Control Lab",
    description:
      "Statistical process control, design of experiments and quality-engineering tools.",
    photo: "/images/labs/statistical-qc.jpg",
  },
];

export const faqs = [
  {
    question: "What is Industrial Engineering and Management (IEM)?",
    answer:
      "IEM is a discipline that optimizes integrated systems of people, materials, information, equipment, and energy. It combines core engineering with management (operations, supply chain, quality, finance, HR) and quantitative decision tools (operations research, statistics, simulation). At RVCE, it is a 4-year autonomous B.E. program.",
  },
  {
    question: "How is IEM different from Mechanical Engineering?",
    answer:
      "Mechanical Engineering designs and builds physical machines (CAD, thermodynamics, materials, prototyping). Industrial Engineering optimizes processes and systems (statistics, operations research, supply-chain modeling, systems optimization). Both are technically rigorous; they apply math to different problems.",
  },
  {
    question: "What is the intake and eligibility at RVCE?",
    answer:
      "The UG intake is 60 seats per year. Admission is through KCET or COMEDK (and management/NRI quota). RVCE also offers M.Sc (Engg.) and Ph.D. programs in the department.",
  },
  {
    question: "Is IEM at RVCE accredited?",
    answer:
      "Yes. The B.E. IEM program is NBA-accredited, VTU-autonomous, and the department hosts a VTU-recognized Research Centre for doctoral studies (Ph.D.). RVCE itself is AICTE-approved, NAAC A+ accredited, ranks in NIRF's top engineering band, and is a Centre of Excellence under TEQIP.",
  },
  {
    question: "What are the placement prospects?",
    answer:
      "Official data shows over 70% placement rate over the last 3 years. For the current 2025–26 drive the highest package is ₹22.5 LPA with an average of ₹12.45 LPA. Recruiters include Skyworks, Micron, GlobalFoundries, Applied Materials, Intel, Cisco, Airbus, Amazon, and 80+ more companies across the last four years.",
  },
  {
    question: "What jobs can I get with an IEM degree?",
    answer:
      "Graduates work as Industrial/Manufacturing Engineers, Quality/Six-Sigma Engineers, Operations & Supply-Chain Analysts, Business Analysts, Management Consultants, ERP/SAP Consultants, and PPC Engineers. Career paths span manufacturing, IT, consulting, finance, and analytics.",
  },
  {
    question: "Can I pursue MBA or MS after IEM?",
    answer:
      "Yes. IEM's engineering, management, and analytics base is a strong feeder for MBA (CAT/GMAT), and M.S./M.Tech in Industrial Engineering, Operations Research, Supply Chain, Engineering Management, or Data Science (GRE/GATE).",
  },
  {
    question: "What clubs and associations are in the department?",
    answer:
      "IDEA (InDustrial Engineering Association) is the official department student body. The department also has an IIE student chapter, plus access to institute-wide platforms like E-Cell, IEEE, and ACM chapters.",
  },
  {
    question: "What labs and facilities are available?",
    answer:
      "The department runs eight specialised laboratories — Nondestructive Testing, Machine Shop, Computer (ERP/Simulation), Metrology & Inspection, Industrial Engineering, Ergonomics, CNC & Robotics, and Statistical Quality Control — alongside the first-year IDEA Lab (IoT), a Design Thinking Lab, and four Hi-Tech classrooms with LCD projectors.",
  },
  {
    question: "Are there internship and industry exposure opportunities?",
    answer:
      "Yes. Students intern at industry and R&D organizations (BEL, DRDO, ISRO, BHEL), through Internshala, and at RVCE's 16+ Centres of Excellence. The curriculum includes 2 industry visits per semester, expert lectures, and collaborations with German universities.",
  },
  {
    question:
      "What is the curriculum like? What subjects are taught across the 4 years?",
    answer:
      "The B.E. (IEM) curriculum blends engineering, decision science and management across all four years. Core subjects include Operations Research, Operations Management, Supply Chain Management, Work Systems Design, Statistics for Data Analytics, Statistical Process Control (SPC), Quality Assurance & Total Quality Management, Ergonomics, Manufacturing Processes, CAD/CAM & Robotics, Metrology, Engineering Economics & Costing, Marketing, Human Resource Management, Financial Management and Design Thinking — finishing with a major capstone project. Early years add the IoT-based IDEA Lab and a Design-Thinking lab, and the latest schemes introduce Analytics, AI in Industrial Engineering, Digital Supply Chains and Sustainability Engineering.",
  },
  {
    question:
      "How relevant is the coursework to management, analytics, operations and business roles?",
    answer:
      "Very relevant — it is the branch's core strength. Courses such as Statistics for Data Analytics and Operations Research / Operations Management map directly to analytics and operations roles, while Supply Chain Management, Quality (Lean / Six Sigma), Marketing, Finance and HRM cover the management and business side. That mix is why graduates move comfortably into operations, supply-chain, analytics, consulting and business-analyst roles.",
  },
  {
    question: "What kind of placements do IEM students typically get?",
    answer:
      "Most offers are in operations, supply-chain, data-analytics, quality and consulting roles, across manufacturing, semiconductors, IT/consulting and finance. The department reports 70%+ placement over the last three years, and students note that a strong CGPA (around 8.5+) together with good skills makes placement very likely — though, as in any branch, no placement is guaranteed.",
  },
  {
    question:
      "What are the average, median and highest packages in recent years?",
    answer:
      "For the current 2025–26 drive the department's figures are an average of about ₹12.45 LPA and a highest of ₹22.5 LPA. Recent years: 2024–25 — avg ₹9.5 LPA, highest ₹21.45 LPA; 2023–24 — avg ₹9.23 LPA, highest ₹18 LPA; 2022–23 — avg ₹9.18 LPA, highest ₹16.76 LPA.",
  },
  {
    question: "Which companies recruit from IEM, and for what roles?",
    answer:
      "Regular recruiters include Skyworks, Micron, GlobalFoundries, Applied Materials, Intel, Cisco, HPE, Amazon, J.P. Morgan, Deloitte, EY, Genpact, Airbus, Honda, Bosch and Volvo, alongside operations/lean-consulting firms like Gemba Concepts. Roles are mostly in data analytics, supply-chain management, operations and quality.",
  },
  {
    question:
      "How are internships? Can students get analytics, consulting, operations, supply-chain or product internships?",
    answer:
      "Yes — across all of those areas. Students intern in analytics, operations, supply-chain, consulting and product roles, at industry and R&D organisations (BEL, DRDO, ISRO, BHEL), via platforms like Internshala, and at RVCE's Centres of Excellence, alongside two industry visits per semester.",
  },
  {
    question: "How difficult is it to maintain a high CGPA (8.5–9+) in IEM?",
    answer:
      "Students generally find it quite manageable to score well in IEM relative to the circuit branches, as long as they keep up with the continuous internal assessments, experiential-learning tasks and projects. As always, results come down to consistent effort rather than the branch alone.",
  },
  {
    question:
      "How is the academic workload compared to branches like CSE, ISE or ECE?",
    answer:
      "Students describe the workload as lighter than the theory- and lab-heavy circuit branches such as ECE, and roughly comparable to CSE — with more emphasis on projects, case studies and experiential learning than on dense problem sets. (This is a student perspective; individual experience varies.)",
  },
  {
    question: "How are the professors? Are they supportive and approachable?",
    answer:
      "The faculty are approachable and supportive. A practical tip from students: match the professor to the subject — each has clear specialisations (supply chain, operations research, quality, ergonomics, finance, HR, law, psychology), so approach the right person for the area you're exploring. The Faculty page lists every professor's specialisation, qualifications and contact.",
  },
  {
    question: "Is there a strong peer group in the branch?",
    answer:
      "With a small intake of 60, batches tend to be close-knit. Students report a strong, collaborative peer group, supported by the IDEA student association and plenty of team-based project work. (Peer culture naturally varies from year to year.)",
  },
  {
    question: "Is IEM a good choice for pursuing CAT/MBA after engineering?",
    answer:
      "It is one of the strongest engineering branches for an MBA path. IEM already teaches management, economics, finance, marketing, HR and operations alongside engineering, so moving into CAT/GMAT prep and a B-school curriculum is smoother than from most other branches — and many IEM graduates go on to top B-schools.",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/placements", label: "Placements" },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/faculty", label: "Faculty" },
  { href: "/resources", label: "Resources" },
  { href: "/events", label: "Events" },
  { href: "/research", label: "Research" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
];

// ── Study resources / notes, grouped by semester folder ──────────────
// Notes are attached by adding entries to a folder's `items` array (loose
// files) or grouping them under a named `subfolders` entry (e.g. a subject).
// label = display name, file = path under /public.
export interface ResourceItem {
  label: string;
  file: string;
  size?: string;
  /**
   * Not listed until a visitor clicks "Contact" in the footer (see
   * `components/resources/HiddenExtras.tsx`). Hides the link only: the file
   * under /public is still reachable by URL, so never use it for anything
   * private. Put a hidden item in a subfolder that already has at least one
   * visible item, and keep it last in its list.
   */
  hidden?: boolean;
}
export interface ResourceSubfolder {
  name: string;
  items: ResourceItem[];
  /** Optional acknowledgement shown under the folder's files. */
  credit?: string;
}
export interface ResourceFolder {
  sem: number;
  title: string;
  items: ResourceItem[];
  subfolders: ResourceSubfolder[];
}

// Ordinal helper for folder titles (3rd, 4th, … 8th).
const ordinal = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`;
};

// Per-semester subject subfolders. Keyed by semester number; add subjects
// here as notes are collected.
const semesterSubfolders: Record<number, ResourceSubfolder[]> = {
  3: [
    {
      name: "Work Systems Design",
      items: [
        {
          label: "Unit I Textbook – Work Systems and Productivity",
          file: "/notes/sem3/work-systems-design/unit-1-textbook-work-systems-and-productivity.pdf",
          size: "420 KB",
        },
        {
          label: "Unit I Handwritten Notes – Nature of Work and Productivity",
          file: "/notes/sem3/work-systems-design/unit-1-handwritten-notes-nature-of-work-and-productivity.pdf",
          size: "2.8 MB",
        },
        {
          label: "Unit I Handwritten Notes – Worker–Machine Systems",
          file: "/notes/sem3/work-systems-design/unit-1-handwritten-notes-worker-machine-systems.pdf",
          size: "4.2 MB",
        },
        {
          label: "Unit I Handwritten Notes – Notebook",
          file: "/notes/sem3/work-systems-design/unit-1-handwritten-notes-notebook.pdf",
          size: "3.5 MB",
        },
        {
          label: "Unit II Textbook – Methods Engineering and Operations Analysis",
          file: "/notes/sem3/work-systems-design/unit-2-textbook-methods-engineering-and-operations-analysis.pdf",
          size: "544 KB",
        },
        {
          label: "Unit II Handwritten Notes – Notebook (Part 1)",
          file: "/notes/sem3/work-systems-design/unit-2-handwritten-notes-notebook-part-1.pdf",
          size: "2.9 MB",
        },
        {
          label: "Unit II Handwritten Notes – Notebook (Part 2)",
          file: "/notes/sem3/work-systems-design/unit-2-handwritten-notes-notebook-part-2.pdf",
          size: "3.3 MB",
        },
        {
          label: "Unit III Textbook – Work Measurement",
          file: "/notes/sem3/work-systems-design/unit-3-textbook-work-measurement.pdf",
          size: "634 KB",
        },
        {
          label: "Unit III Handwritten Notes – Notebook (Part 1)",
          file: "/notes/sem3/work-systems-design/unit-3-handwritten-notes-notebook-part-1.pdf",
          size: "4.6 MB",
        },
        {
          label: "Unit III Handwritten Notes – Notebook (Part 2)",
          file: "/notes/sem3/work-systems-design/unit-3-handwritten-notes-notebook-part-2.pdf",
          size: "4.3 MB",
        },
        {
          label: "Unit III Handwritten Notes – Notebook (Part 3)",
          file: "/notes/sem3/work-systems-design/unit-3-handwritten-notes-notebook-part-3.pdf",
          size: "4.7 MB",
        },
        {
          label: "Unit III Handwritten Notes – Notebook (Part 4)",
          file: "/notes/sem3/work-systems-design/unit-3-handwritten-notes-notebook-part-4.pdf",
          size: "4.6 MB",
        },
        {
          label: "Unit IV Textbook – Lean Production",
          file: "/notes/sem3/work-systems-design/unit-4-textbook-lean-production.pdf",
          size: "342 KB",
        },
        {
          label: "Unit IV Handwritten Notes – Notebook (Part 1)",
          file: "/notes/sem3/work-systems-design/unit-4-handwritten-notes-notebook-part-1.pdf",
          size: "2.9 MB",
        },
        {
          label: "Unit IV Handwritten Notes – Notebook (Part 2)",
          file: "/notes/sem3/work-systems-design/unit-4-handwritten-notes-notebook-part-2.pdf",
          size: "2.6 MB",
        },
        {
          label: "Unit V Textbook – Ergonomics and Occupational Safety",
          file: "/notes/sem3/work-systems-design/unit-5-textbook-ergonomics-and-occupational-safety.pdf",
          size: "230 KB",
        },
        {
          label: "Unit V Handwritten Notes – Ergonomics and Occupational Safety",
          file: "/notes/sem3/work-systems-design/unit-5-handwritten-notes-ergonomics-and-occupational-safety.pdf",
          size: "2.1 MB",
        },
        {
          label: "Question Bank – All Units (Unit-wise)",
          file: "/notes/sem3/work-systems-design/question-bank-all-units.pdf",
          size: "242 KB",
        },
      ],
    },
    {
      name: "Manufacturing Processes and Automation",
      items: [
        {
          label: "Unit 1 – Manufacturing, Casting & Special Casting Processes",
          file: "/notes/sem3/manufacturing-processes/unit-1-manufacturing-and-casting-processes.pdf",
          size: "1.4 MB",
        },
        {
          label: "Unit 2 – Theory of Metal Cutting",
          file: "/notes/sem3/manufacturing-processes/unit-2-theory-of-metal-cutting.pdf",
          size: "1.0 MB",
        },
        {
          label: "Unit 3 – Welding Processes",
          file: "/notes/sem3/manufacturing-processes/unit-3-welding-processes.pdf",
          size: "1.5 MB",
        },
        {
          label: "Unit 4 – Automation: Fundamentals, Low-Cost Automation, Types & Strategies",
          file: "/notes/sem3/manufacturing-processes/unit-4-introduction-to-automation.pdf",
          size: "1.1 MB",
        },
        {
          label: "Unit 5 – Drilling & Machine Tools",
          file: "/notes/sem3/manufacturing-processes/unit-5-drilling-and-machine-tools.pdf",
          size: "1.7 MB",
        },
        {
          label: "Unit 5 – Robotics: Classification, Sensors, End Effectors & Programming",
          file: "/notes/sem3/manufacturing-processes/unit-5-robotics.pdf",
          size: "3.7 MB",
        },
      ],
    },
    {
      name: "Human Resource Management and Analytics",
      items: [
        {
          label: "Units 1–2 – Introduction to HRM, HR Planning & Job Analysis",
          file: "/notes/sem3/human-resource-management/units-1-2-introduction-hr-planning-and-job-analysis.pdf",
          size: "1.6 MB",
        },
      ],
    },
    {
      name: "Digital Measurements and Metrology",
      items: [
        {
          label: "Unit 1 – Generalized Measurement System",
          file: "/notes/sem3/digital-metrology/unit-1-generalized-measurement-system.pdf",
          size: "1.2 MB",
        },
        {
          label: "Unit 1 – Characteristics & Errors",
          file: "/notes/sem3/digital-metrology/unit-1-characteristics-and-errors.pdf",
          size: "1.5 MB",
        },
        {
          label: "Unit 1 – Transducers",
          file: "/notes/sem3/digital-metrology/unit-1-transducers.pdf",
          size: "452 KB",
        },
        {
          label: "Unit 2 – Sensors",
          file: "/notes/sem3/digital-metrology/unit-2-sensors.pdf",
          size: "676 KB",
        },
        {
          label: "Unit 3 – Limits, Fits & Tolerances",
          file: "/notes/sem3/digital-metrology/unit-3-limits-fits-and-tolerances.pdf",
          size: "4.6 MB",
        },
        {
          label: "Unit 4 – Optical Interferometry & Form Measurements",
          file: "/notes/sem3/digital-metrology/unit-4-optical-interferometry-and-form-measurements.pdf",
          size: "6.9 MB",
        },
        {
          label: "Unit 4 – Laser Metrology",
          file: "/notes/sem3/digital-metrology/unit-4-laser-metrology.pdf",
          size: "668 KB",
        },
        {
          label: "Unit 5 – Coordinate Measuring Machines",
          file: "/notes/sem3/digital-metrology/unit-5-coordinate-measuring-machines.pdf",
          size: "2.1 MB",
        },
        {
          label: "Unit 5 – CMM (Reading Material)",
          file: "/notes/sem3/digital-metrology/unit-5-cmm-reading-material.pdf",
          size: "424 KB",
        },
      ],
    },
    {
      name: "Statistics, Laplace Transform and Numerical Methods",
      items: [
        {
          label: "Syllabus",
          file: "/notes/sem3/mathematics-iii/syllabus-ma231tb.pdf",
          size: "404 KB",
        },
        {
          label: "Unit 1 – Statistics",
          file: "/notes/sem3/mathematics-iii/unit-1-statistics.pdf",
          size: "1.2 MB",
        },
        {
          label: "Unit 1 – Statistics (Written Notes)",
          file: "/notes/sem3/mathematics-iii/unit-1-statistics-written-notes.pdf",
          size: "3.5 MB",
        },
        {
          label: "Statistics – Supplementary Notes",
          file: "/notes/sem3/mathematics-iii/statistics-supplementary-notes.pdf",
          size: "608 KB",
        },
        {
          label: "Curve Fitting & Correlation",
          file: "/notes/sem3/mathematics-iii/curve-fitting-and-correlation.pdf",
          size: "980 KB",
        },
        {
          label: "Curve Fitting – Solved Examples",
          file: "/notes/sem3/mathematics-iii/curve-fitting-solved-examples.pdf",
          size: "428 KB",
        },
        {
          label: "Laplace Transforms – Notes",
          file: "/notes/sem3/mathematics-iii/laplace-transforms-notes.pdf",
          size: "1.1 MB",
        },
        {
          label: "Complex Analysis – Notes",
          file: "/notes/sem3/mathematics-iii/complex-analysis-notes.pdf",
          size: "536 KB",
        },
        {
          label: "Unit 5 – Numerical Methods for PDE",
          file: "/notes/sem3/mathematics-iii/unit-5-numerical-methods-for-pde.pdf",
          size: "380 KB",
        },
        {
          label: "Assignment – Laplace Transforms",
          file: "/notes/sem3/mathematics-iii/assignment-laplace-transforms.pdf",
          size: "172 KB",
        },
        {
          label: "Assignment – Inverse Laplace Transforms",
          file: "/notes/sem3/mathematics-iii/assignment-inverse-laplace-transforms.pdf",
          size: "136 KB",
        },
        {
          label: "Assignment 2 – Numerical Methods for PDE",
          file: "/notes/sem3/mathematics-iii/assignment-2-numerical-methods-for-pde.pdf",
          size: "452 KB",
        },
        {
          label: "Tutorial Sheets – Statistics",
          file: "/notes/sem3/mathematics-iii/tutorial-sheets-statistics.pdf",
          size: "320 KB",
        },
        {
          label: "MATLAB Manual (Experiential Learning)",
          file: "/notes/sem3/mathematics-iii/matlab-manual-experiential-learning.pdf",
          size: "760 KB",
        },
        {
          label: "Unit 4 – Notes",
          file: "/notes/sem3/mathematics-iii/unit-4-notes.pdf",
          size: "1.8 MB",
        },
        {
          label: "Unit 4 – Inverse Laplace Transform",
          file: "/notes/sem3/mathematics-iii/unit-4-inverse-laplace-transform.pdf",
          size: "900 KB",
        },
        {
          label: "Unit 3 – Laplace Transform Tutorial Sheets",
          file: "/notes/sem3/mathematics-iii/unit-3-laplace-transform-tutorial-sheets.pdf",
          size: "658 KB",
        },
        {
          label: "Laplace Equation",
          file: "/notes/sem3/mathematics-iii/laplace-equation.pdf",
          size: "5.5 MB",
        },
      ],
    },
    {
      name: "Lab Manuals",
      items: [
        {
          label: "Digital Measurements and Metrology Lab Manual",
          file: "/notes/sem3/lab-manuals/digital-metrology-lab-manual.pdf",
          size: "11 MB",
        },
        {
          label: "Manufacturing Processes and Automation Lab Manual",
          file: "/notes/sem3/lab-manuals/manufacturing-processes-lab-manual.pdf",
          size: "5.8 MB",
        },
        {
          label: "Work Systems Design Lab Manual",
          file: "/notes/sem3/lab-manuals/work-systems-design-lab-manual.pdf",
          size: "5.6 MB",
        },
      ],
    },
    {
      name: "Question Papers (CIE & SEE)",
      items: [
        {
          label: "CIE 1",
          file: "/notes/sem3/question-papers/cie-1.pdf",
          size: "265 KB",
        },
        {
          label: "CIE 2",
          file: "/notes/sem3/question-papers/cie-2.pdf",
          size: "407 KB",
        },
        {
          label: "CIE 3",
          file: "/notes/sem3/question-papers/cie-3.pdf",
          size: "236 KB",
        },
        {
          label: "SEE – Past Year Question Papers (2016–2026)",
          file: "/notes/sem3/question-papers/see-past-year-question-papers.pdf",
          size: "6.6 MB",
        },
      ],
    },
    {
      // All basket electives live here (Environment & Sustainability, Material Science, Biosafety), including the papers set in Sem 4
      name: "Electives (CIE & SEE)",
      items: [
        {
          label: "CIE 1",
          file: "/notes/sem3/electives/cie-1.pdf",
          size: "402 KB",
        },
        {
          label: "CIE 2",
          file: "/notes/sem3/electives/cie-2.pdf",
          size: "554 KB",
        },
        {
          label: "CIE 3",
          file: "/notes/sem3/electives/cie-3.pdf",
          size: "289 KB",
        },
        {
          label: "SEE – Past Year Question Papers",
          file: "/notes/sem3/electives/see-past-year-question-papers.pdf",
          size: "282 KB",
        },
      ],
    },
  ],
  4: [
    {
      name: "Probability and Applied Statistics",
      items: [
        {
          label: "Unit 1",
          file: "/notes/sem4/statistics-for-data-analytics/unit-1.pdf",
          size: "590 KB",
        },
        {
          label: "Unit 2",
          file: "/notes/sem4/statistics-for-data-analytics/unit-2.pdf",
          size: "557 KB",
        },
        {
          label: "Unit 3",
          file: "/notes/sem4/statistics-for-data-analytics/unit-3.pdf",
          size: "408 KB",
        },
        {
          label: "Unit 4",
          file: "/notes/sem4/statistics-for-data-analytics/unit-4.pdf",
          size: "459 KB",
        },
        {
          label: "Unit 5",
          file: "/notes/sem4/statistics-for-data-analytics/unit-5.pdf",
          size: "636 KB",
        },
        {
          label: "Master Notes (All Units)",
          file: "/notes/sem4/statistics-for-data-analytics/master-all-units.pdf",
          size: "2.1 MB",
        },
        {
          label: "Unit 1 – Detailed Notes",
          file: "/notes/sem4/statistics-for-data-analytics/unit-1-notes.pdf",
          size: "13.2 MB",
        },
        {
          label: "Unit 2 – Detailed Notes",
          file: "/notes/sem4/statistics-for-data-analytics/unit-2-notes.pdf",
          size: "9.6 MB",
        },
        {
          label: "Unit 3 – Estimation Notes",
          file: "/notes/sem4/statistics-for-data-analytics/unit-3-estimation-notes.pdf",
          size: "10.9 MB",
        },
        {
          label: "Unit 4 – Detailed Notes",
          file: "/notes/sem4/statistics-for-data-analytics/unit-4-notes.pdf",
          size: "1.5 MB",
        },
        {
          label: "Unit 5 – Detailed Notes",
          file: "/notes/sem4/statistics-for-data-analytics/unit-5-notes.pdf",
          size: "8.7 MB",
        },
        {
          label: "Question Bank with Answers (Unit-wise)",
          file: "/notes/sem4/statistics-for-data-analytics/question-bank-unitwise-with-answers.pdf",
          size: "471 KB",
        },
      ],
    },
    {
      name: "CAD/CAM Robotics",
      items: [
        {
          label: "Unit 1",
          file: "/notes/sem4/cad-cam-robotics/unit-1.pdf",
          size: "3.8 MB",
        },
        {
          label: "Unit 2",
          file: "/notes/sem4/cad-cam-robotics/unit-2.pdf",
          size: "1.9 MB",
        },
        {
          label: "Unit 3",
          file: "/notes/sem4/cad-cam-robotics/unit-3.pdf",
          size: "974 KB",
        },
        {
          label: "Unit 4",
          file: "/notes/sem4/cad-cam-robotics/unit-4.pdf",
          size: "3.0 MB",
        },
        {
          label: "Unit 5",
          file: "/notes/sem4/cad-cam-robotics/unit-5.pdf",
          size: "789 KB",
        },
      ],
    },
    {
      name: "Operations Research",
      items: [
        {
          label: "Unit 1",
          file: "/notes/sem4/operations-research/unit-1.pdf",
          size: "2.1 MB",
        },
        {
          label: "Unit 2",
          file: "/notes/sem4/operations-research/unit-2.pdf",
          size: "760 KB",
        },
        {
          label: "Unit 3",
          file: "/notes/sem4/operations-research/unit-3.pdf",
          size: "1.2 MB",
        },
        {
          label: "Unit 4",
          file: "/notes/sem4/operations-research/unit-4.pdf",
          size: "1.7 MB",
        },
        {
          label: "Unit 5",
          file: "/notes/sem4/operations-research/unit-5.pdf",
          size: "818 KB",
        },
      ],
    },
    {
      name: "Question Papers (CIE & SEE)",
      items: [
        {
          label: "CIE 1",
          file: "/notes/sem4/question-papers/cie-1.pdf",
          size: "348 KB",
        },
        {
          label: "CIE 2",
          file: "/notes/sem4/question-papers/cie-2.pdf",
          size: "425 KB",
        },
        {
          label: "CIE 3",
          file: "/notes/sem4/question-papers/cie-3.pdf",
          size: "242 KB",
        },
        {
          label: "SEE – Past Year Question Papers (2016–2025)",
          file: "/notes/sem4/question-papers/see-past-year-question-papers.pdf",
          size: "5.4 MB",
        },
      ],
    },
    {
      name: "Marketing Management",
      items: [
        {
          label:
            "Question Bank with Model Answers (all SEE and CIE papers)",
          file: "/notes/sem4/marketing-management/question-bank-with-model-answers.pdf",
          size: "916 KB",
        },
        {
          label:
            "Unit I: Introduction to Digital Marketing and Content Marketing",
          file: "/notes/sem4/marketing-management/unit-1-introduction-to-digital-marketing-and-content-marketing.pdf",
          size: "599 KB",
        },
        {
          label:
            "Unit II: Social Media Marketing and Search Engine Optimization",
          file: "/notes/sem4/marketing-management/unit-2-social-media-marketing-and-search-engine-optimization.pdf",
          size: "525 KB",
        },
        {
          label:
            "Unit III: Web Analytics, Google Analytics and E-mail Marketing",
          file: "/notes/sem4/marketing-management/unit-3-web-analytics-google-analytics-and-email-marketing.pdf",
          size: "428 KB",
        },
        {
          label: "Unit IV: Web Design and Mobile Marketing",
          file: "/notes/sem4/marketing-management/unit-4-web-design-and-mobile-marketing.pdf",
          size: "431 KB",
        },
        {
          label:
            "Unit V: Conversion Optimization and Digital Analytics",
          file: "/notes/sem4/marketing-management/unit-5-conversion-optimization-and-digital-analytics.pdf",
          size: "396 KB",
        },
        {
          label: "Digital Marketing – Master Notes",
          file: "/notes/sem4/marketing-management/digital-marketing-master-notes.pdf",
          size: "2.9 MB",
        },
      ],
    },
    {
      name: "Universal Human Values",
      items: [
        {
          label: "Unit I: Value Education, Self-exploration and Harmony in the Self",
          file: "/notes/sem4/universal-human-values/unit-1-value-education-and-harmony-in-the-self.pdf",
          size: "1.5 MB",
        },
        {
          label: "Unit II: Harmony in the Family and in the Society",
          file: "/notes/sem4/universal-human-values/unit-2-harmony-in-family-and-society.pdf",
          size: "503 KB",
        },
        {
          label: "Unit III: Harmony in Nature and Existence",
          file: "/notes/sem4/universal-human-values/unit-3-harmony-in-nature-and-existence.pdf",
          size: "608 KB",
        },
        {
          label:
            "Complete Question Bank with Answers — 150 questions, 9 papers, every past paper reproduced",
          file: "/notes/sem4/universal-human-values/complete-question-bank-with-answers.pdf",
          size: "781 KB",
        },
      ],
    },
  ],
  // Sems 5–7: one folder per core course (2022 scheme). Where question
  // papers are available they live under a shared "Question Papers"
  // subfolder; subject folders fill in as notes are collected. Sem 8 has no
  // taught courses (Major Project only), so it stays without subfolders.
  5: [
    {
      name: "Question Papers",
      items: [
        {
          label: "CIE 1",
          file: "/notes/sem5/question-papers/cie-1-by-subject.pdf",
          size: "805 KB",
        },
        {
          label: "CIE 2",
          file: "/notes/sem5/question-papers/cie-2-by-subject.pdf",
          size: "810 KB",
        },
        {
          label: "CIE 3",
          file: "/notes/sem5/question-papers/cie-3-by-subject.pdf",
          size: "954 KB",
        },
        {
          label: "SEE – Past Year Question Papers (2016–2026)",
          file: "/notes/sem5/question-papers/see-past-year-question-papers.pdf",
          size: "6.9 MB",
        },
      ],
    },
    {
      // Sem 5 department (professional core) electives: EIS, Advanced Decision Modelling, Discrete Event Simulation and earlier-scheme electives
      name: "Department Electives (CIE & SEE)",
      items: [
        {
          label: "CIE 1",
          file: "/notes/sem5/electives/cie-1-by-subject.pdf",
          size: "479 KB",
        },
        {
          label: "CIE 2",
          file: "/notes/sem5/electives/cie-2-by-subject.pdf",
          size: "426 KB",
        },
        {
          label: "CIE 3",
          file: "/notes/sem5/electives/cie-3-by-subject.pdf",
          size: "433 KB",
        },
        {
          label: "SEE – Past Year Question Papers",
          file: "/notes/sem5/electives/see-past-year-question-papers.pdf",
          size: "1.9 MB",
        },
      ],
    },
    {
      // HS351TA — official RVCE question bank, typeset from the department's Word files.
      name: "Entrepreneurship & Intellectual Property Rights",
      items: [
        {
          label: "Master Notes (All Units)",
          file: "/notes/sem5/entrepreneurship-and-ipr/master-notes-all-units.pdf",
          size: "20.8 MB",
        },
        {
          label: "Unit I: Entrepreneurship Fundamentals",
          file: "/notes/sem5/entrepreneurship-and-ipr/unit-1-entrepreneurship-fundamentals.pdf",
          size: "203 KB",
        },
        {
          label: "Unit II: Opportunity Evaluation and Venture Finance",
          file: "/notes/sem5/entrepreneurship-and-ipr/unit-2-opportunity-evaluation-and-venture-finance.pdf",
          size: "190 KB",
        },
        {
          label: "Unit III: Marketing, Finance, HR and Legal Aspects",
          file: "/notes/sem5/entrepreneurship-and-ipr/unit-3-marketing-finance-hr-and-legal.pdf",
          size: "324 KB",
        },
        {
          label: "Unit IV: Patent & Trade Mark",
          file: "/notes/sem5/entrepreneurship-and-ipr/unit-4-patent-and-trade-mark.pdf",
          size: "357 KB",
        },
        {
          label: "Unit V: Copyright and Industrial Design",
          file: "/notes/sem5/entrepreneurship-and-ipr/unit-5-copyright-and-industrial-design.pdf",
          size: "248 KB",
        },
      ],
    },
    {
      name: "Operations Management",
      items: [
        {
          label: "Unit I: Using Operations to Compete",
          file: "/notes/sem5/operations-management/unit-1-using-operations-to-compete.pdf",
          size: "859 KB",
        },
        {
          label: "Unit I: Using Operations to Compete (Slides)",
          file: "/notes/sem5/operations-management/unit-1-slides-using-operations-to-compete.pdf",
          size: "978 KB",
        },
        {
          label: "Unit II: Developing a Process Strategy and Planning Capacity",
          file: "/notes/sem5/operations-management/unit-2-process-strategy-and-planning-capacity.pdf",
          size: "1.3 MB",
        },
        {
          label: "Unit II: Process Strategy (Slides)",
          file: "/notes/sem5/operations-management/unit-2-slides-process-strategy.pdf",
          size: "1.2 MB",
        },
        {
          label: "Unit II: Capacity Planning (Slides)",
          file: "/notes/sem5/operations-management/unit-2-slides-capacity-planning.pdf",
          size: "524 KB",
        },
        {
          label: "Unit III: Forecasting Demand",
          file: "/notes/sem5/operations-management/unit-3-forecasting-demand.pdf",
          size: "871 KB",
        },
        {
          label: "Unit III: Forecasting (Slides)",
          file: "/notes/sem5/operations-management/unit-3-slides-forecasting.pdf",
          size: "968 KB",
        },
        {
          label:
            "Unit IV: Managing Process Constraints and Planning Sufficient Resources",
          file: "/notes/sem5/operations-management/unit-4-managing-process-constraints-and-planning-resources.pdf",
          size: "1.4 MB",
        },
        {
          label: "Unit IV: Constraint Management (Slides)",
          file: "/notes/sem5/operations-management/unit-4-slides-constraint-management.pdf",
          size: "672 KB",
        },
        {
          label: "Unit IV: Resource Planning (Slides)",
          file: "/notes/sem5/operations-management/unit-4-slides-resource-planning.pdf",
          size: "846 KB",
        },
        {
          label: "Unit V: Planning and Scheduling Operations",
          file: "/notes/sem5/operations-management/unit-5-planning-and-scheduling-operations.pdf",
          size: "2.5 MB",
        },
        {
          label: "Unit V: Operations Planning and Scheduling (Slides)",
          file: "/notes/sem5/operations-management/unit-5-slides-operations-planning-and-scheduling.pdf",
          size: "725 KB",
        },
        {
          label: "Lab Record: Exercises 1–9 with Results (Excel & Ofbiz)",
          file: "/notes/sem5/operations-management/lab-record-exercises-1-9.pdf",
          size: "1.9 MB",
        },
        {
          label:
            "Lab Excel Workbook: Exercises 1–4 (Break-Even, Forecasting, Aggregate Planning, Scheduling)",
          file: "/notes/sem5/operations-management/lab-excel-workbook-exercises-1-4.xlsx",
          size: "66 KB",
        },
        {
          // Hidden: unlocked by clicking "Contact" in the footer.
          label: "CIE & SEE Question Bank with Model Answers (Units I–V)",
          file: "/notes/sem5/operations-management/question-bank-model-answers.pdf",
          size: "1.5 MB",
          hidden: true,
        },
        {
          // Hidden: unlocked by clicking "Contact" in the footer.
          label: "Course Question Bank — Unit I: Using Operations to Compete",
          file: "/notes/sem5/operations-management/question-bank-unit-1.pdf",
          size: "1.1 MB",
          hidden: true,
        },
        {
          // Hidden: unlocked by clicking "Contact" in the footer.
          label: "Course Question Bank — Unit II: Process Strategy and Planning Capacity",
          file: "/notes/sem5/operations-management/question-bank-unit-2.pdf",
          size: "1.3 MB",
          hidden: true,
        },
        {
          // Hidden: unlocked by clicking "Contact" in the footer.
          label: "Course Question Bank — Unit III: Forecasting Demand",
          file: "/notes/sem5/operations-management/question-bank-unit-3.pdf",
          size: "691 KB",
          hidden: true,
        },
        {
          // Hidden: unlocked by clicking "Contact" in the footer.
          label: "Course Question Bank — Unit IV: Managing Process Constraints and Planning Resources",
          file: "/notes/sem5/operations-management/question-bank-unit-4.pdf",
          size: "1.3 MB",
          hidden: true,
        },
        {
          // Hidden: unlocked by clicking "Contact" in the footer.
          label: "Course Question Bank — Unit V: Planning and Scheduling Operations",
          file: "/notes/sem5/operations-management/question-bank-unit-5.pdf",
          size: "923 KB",
          hidden: true,
        },
      ],
    },
    {
      name: "Quality Assurance",
      items: [
        {
          label:
            "Unit I: Quality Improvement, DMAIC and Statistical Process Control",
          file: "/notes/sem5/quality-assurance/unit-1-quality-and-statistical-process-control.pdf",
          size: "882 KB",
        },
        {
          label: "Unit I: Quality Improvement and Statistical Process Control (Slides)",
          file: "/notes/sem5/quality-assurance/unit-1-slides-quality-and-statistical-process-control.pdf",
          size: "1.8 MB",
        },
        {
          label:
            "Unit II: Control Charts for Variables and Attributes, and Process Capability",
          file: "/notes/sem5/quality-assurance/unit-2-control-charts-and-process-capability.pdf",
          size: "1.1 MB",
        },
        {
          label:
            "Unit II: Control Charts for Variables and Attributes, and Process Capability (Slides)",
          file: "/notes/sem5/quality-assurance/unit-2-slides-control-charts-and-process-capability.pdf",
          size: "2.8 MB",
        },
        {
          label: "Unit III: Advanced Control Charts and Acceptance Sampling",
          file: "/notes/sem5/quality-assurance/unit-3-advanced-control-charts-and-acceptance-sampling.pdf",
          size: "968 KB",
        },
        {
          label: "Unit III: Acceptance Sampling (Slides)",
          file: "/notes/sem5/quality-assurance/unit-3-slides-acceptance-sampling.pdf",
          size: "2.1 MB",
        },
        {
          label: "Unit IV: Experimental Design for Process Improvement",
          file: "/notes/sem5/quality-assurance/unit-4-experimental-design-for-process-improvement.pdf",
          size: "499 KB",
        },
        {
          label: "Unit IV: Design of Experiments (Slides)",
          file: "/notes/sem5/quality-assurance/unit-4-slides-design-of-experiments.pdf",
          size: "4.8 MB",
        },
        {
          label: "Unit V: Probability and Failure-Time Models for Reliability",
          file: "/notes/sem5/quality-assurance/unit-5-failure-models-for-reliability.pdf",
          size: "266 KB",
        },
        {
          label: "Unit V: Reliability and Life Testing (Slides)",
          file: "/notes/sem5/quality-assurance/unit-5-slides-reliability.pdf",
          size: "3.4 MB",
        },
        {
          // Hidden: unlocked by clicking "Contact" in the footer.
          label: "CIE & SEE Question Bank with Model Answers (Units I–V)",
          file: "/notes/sem5/quality-assurance/question-bank-model-answers.pdf",
          size: "773 KB",
          hidden: true,
        },
      ],
    },
    {
      // IM254TA — Units I–III: Tulsian's Financial Accounting for B.Com.
      // (Programme). Units IV–V: OpenStax, Principles of Accounting Volume 2:
      // Managerial Accounting (CC BY-NC-SA 4.0), cut as whole chapters.
      // Unit IV = Ch 2 §2.1–2.2 (cost classification, COGM), Ch 4 Job Order
      // Costing, Ch 5 Process Costing + answer key. The book has no dedicated
      // batch costing section; it is only mentioned in Ch 4.1 and Ch 5.1.
      // Unit V = Ch 8 Standard Costs and Variances + answer key.
      name: "Finance Accounting and Costing",
      items: [
        {
          label: "Unit I: Introduction, GAAP, IFRS and Accounting Equation",
          file: "/notes/sem5/finance-accounting-and-costing/unit-1-introduction-and-accounting-concepts.pdf",
          size: "1.6 MB",
        },
        {
          label: "Unit II: Accounting Process — Journal, Ledger and Cash Book",
          file: "/notes/sem5/finance-accounting-and-costing/unit-2-accounting-process-journal-ledger-cash-book.pdf",
          size: "1.4 MB",
        },
        {
          label: "Unit III: Financial Statements — Trading, P&L and Balance Sheet",
          file: "/notes/sem5/finance-accounting-and-costing/unit-3-financial-statements.pdf",
          size: "1.8 MB",
        },
        {
          label: "Unit IV: Costing — Cost Elements, Job Order and Process Costing",
          file: "/notes/sem5/finance-accounting-and-costing/unit-4-costing-elements-job-and-process-costing.pdf",
          size: "5.6 MB",
        },
        {
          label: "Unit IV: Costing and Standard Costing — Student Notes",
          file: "/notes/sem5/finance-accounting-and-costing/unit-4-costing-and-standard-costing-student-notes.pdf",
          size: "227 KB",
        },
        {
          label: "Unit V: Standard Costing — Standard Costs and Variances",
          file: "/notes/sem5/finance-accounting-and-costing/unit-5-standard-costing-and-variances.pdf",
          size: "3.0 MB",
        },
        {
          label: "Course Question Bank — Unit I: Accounting Concepts",
          file: "/notes/sem5/finance-accounting-and-costing/question-bank-unit-1.pdf",
          size: "428 KB",
        },
        {
          label: "Course Question Bank — Unit II: Journal, Ledger and Trial Balance",
          file: "/notes/sem5/finance-accounting-and-costing/question-bank-unit-2.pdf",
          size: "876 KB",
        },
        {
          label: "Course Question Bank — Unit III: Financial Statements",
          file: "/notes/sem5/finance-accounting-and-costing/question-bank-unit-3.pdf",
          size: "1.1 MB",
        },
        {
          label: "Course Question Bank — Unit IV: Costing and Cost Sheets",
          file: "/notes/sem5/finance-accounting-and-costing/question-bank-unit-4.pdf",
          size: "823 KB",
        },
        {
          label: "Course Question Bank — Unit V: Standard Costing and Variances",
          file: "/notes/sem5/finance-accounting-and-costing/question-bank-unit-5.pdf",
          size: "639 KB",
        },
        {
          // Hidden: unlocked by clicking "Contact" in the footer.
          label: "CIE & SEE Question Bank with Model Answers (Units I–II)",
          file: "/notes/sem5/finance-accounting-and-costing/question-bank-model-answers-units-1-2.pdf",
          size: "327 KB",
          hidden: true,
        },
      ],
    },
    {
      // IM355TBB — Professional Core Elective-I (Group-B).
      name: "Enterprise Information Systems",
      items: [
        {
          label: "Unit I: Chapter 1 — Analysis and Framework to EIS",
          file: "/notes/sem5/enterprise-information-systems/unit-1-chapter-1-analysis-and-framework-to-eis.pdf",
          size: "2.3 MB",
        },
        {
          label: "Unit I: Chapter 2 — Enterprise System Development and Deployment",
          file: "/notes/sem5/enterprise-information-systems/unit-1-chapter-2-enterprise-system-development-and-deployment.pdf",
          size: "3.2 MB",
        },
        {
          label: "Unit I: ERP, CRM & SCM, Decision-Making, Digital Transformation",
          file: "/notes/sem5/enterprise-information-systems/unit-1-erp-crm-scm-decision-making-and-digital-transformation.pdf",
          size: "600 KB",
        },
        {
          label: "Unit II: Automation in Business Processes, RPA, Use of Data for Decision-Making & Data Analytics",
          file: "/notes/sem5/enterprise-information-systems/unit-2-automation-rpa-data-for-decision-making-and-data-analytics.pdf",
          size: "435 KB",
        },
        {
          label: "Unit II: Chapter 5 — Business Process Reengineering and Best Practices",
          file: "/notes/sem5/enterprise-information-systems/unit-2-chapter-5-business-process-reengineering-and-best-practices.pdf",
          size: "3.8 MB",
        },
        {
          label: "Unit II: Chapter 10 — Business Intelligence Systems and EIS",
          file: "/notes/sem5/enterprise-information-systems/unit-2-chapter-10-business-intelligence-systems-and-eis.pdf",
          size: "6.0 MB",
        },
        {
          label: "Unit IV: Chapter 11 — EIS and Supply Chains (Magnitude of EIS in SCM, Web-Enabled EIS/ERP, EIS vs SCM, PLM)",
          file: "/notes/sem5/enterprise-information-systems/unit-4-chapter-11-eis-and-supply-chains.pdf",
          size: "6.8 MB",
        },
        {
          label: "Unit V: Chapter 13 — Future and Contemporary Trends in EIS",
          file: "/notes/sem5/enterprise-information-systems/unit-5-chapter-13-future-and-contemporary-trends-in-eis.pdf",
          size: "3.2 MB",
        },
        {
          label: "Unit V: Basic Overview of Cloud-Based EIS",
          file: "/notes/sem5/enterprise-information-systems/unit-5-basic-overview-of-cloud-based-eis.pdf",
          size: "149 KB",
        },
        {
          label: "Unit V: Introduction to Cybersecurity in EIS",
          file: "/notes/sem5/enterprise-information-systems/unit-5-introduction-to-cybersecurity-in-eis.pdf",
          size: "233 KB",
        },
        {
          label: "Unit V: Trends in EIS — AI Basics, IoT & IIoT, Edge, Low-Code",
          file: "/notes/sem5/enterprise-information-systems/unit-5-ai-basics-iot-and-emerging-trends-in-eis.pdf",
          size: "441 KB",
        },
        {
          label: "Unit V: Overview of Agile Project Management in EIS",
          file: "/notes/sem5/enterprise-information-systems/unit-5-overview-of-agile-project-management-in-eis.pdf",
          size: "288 KB",
        },
      ],
    },
    {
      // IM355TBD — all five units.
      name: "Advanced Decision Modelling",
      credit: "Notes contributed by Rishi P",
      items: [
        {
          label: "Unit I: Queuing Models",
          file: "/notes/sem5/advanced-decision-modelling/unit-1-queuing-models.pdf",
          size: "421 KB",
        },
        {
          label: "Unit II: Markov Chains",
          file: "/notes/sem5/advanced-decision-modelling/unit-2-markov-chains.pdf",
          size: "432 KB",
        },
        {
          label: "Unit III: Inventory Control Models",
          file: "/notes/sem5/advanced-decision-modelling/unit-3-inventory-control-models.pdf",
          size: "469 KB",
        },
        {
          label: "Unit IV: Replacement and Maintenance Models",
          file: "/notes/sem5/advanced-decision-modelling/unit-4-replacement-and-maintenance-models.pdf",
          size: "401 KB",
        },
        {
          label: "Unit V: Sequencing Problems",
          file: "/notes/sem5/advanced-decision-modelling/unit-5-sequencing-problems.pdf",
          size: "399 KB",
        },
      ],
    },
  ],
  6: [
    {
      name: "Question Papers",
      items: [
        {
          label: "CIE 1",
          file: "/notes/sem6/question-papers/cie-1-all-years.pdf",
          size: "431 KB",
        },
        {
          label: "CIE 2",
          file: "/notes/sem6/question-papers/cie-2-all-years.pdf",
          size: "441 KB",
        },
        {
          label: "CIE 3",
          file: "/notes/sem6/question-papers/cie-3-all-years.pdf",
          size: "457 KB",
        },
        {
          label: "SEE – Past Year Question Papers (2016–2026)",
          file: "/notes/sem6/question-papers/see-past-year-question-papers.pdf",
          size: "3.5 MB",
        },
      ],
    },
    {
      // Sem 6 department (professional core) electives: Facilities Planning, Service Operations, TQM, Design of Experiments, ...
      name: "Department Electives (CIE & SEE)",
      items: [
        {
          label: "CIE 1",
          file: "/notes/sem6/department-electives/cie-1-all-years.pdf",
          size: "305 KB",
        },
        {
          label: "CIE 2",
          file: "/notes/sem6/department-electives/cie-2-all-years.pdf",
          size: "375 KB",
        },
        {
          label: "CIE 3",
          file: "/notes/sem6/department-electives/cie-3-all-years.pdf",
          size: "325 KB",
        },
        {
          label: "SEE – Past Year Question Papers",
          file: "/notes/sem6/department-electives/see-past-year-question-papers.pdf",
          size: "2.5 MB",
        },
      ],
    },
    {
      // Institutional electives (open to all branches): Elements of Financial Management, Mathematical Modelling, Intelligent Transport Systems, ...
      name: "Institutional Electives (CIE & SEE)",
      items: [
        {
          label: "CIE 1",
          file: "/notes/sem6/institutional-electives/cie-1-all-years.pdf",
          size: "497 KB",
        },
        {
          label: "CIE 2",
          file: "/notes/sem6/institutional-electives/cie-2-all-years.pdf",
          size: "469 KB",
        },
        {
          label: "CIE 3",
          file: "/notes/sem6/institutional-electives/cie-3-all-years.pdf",
          size: "618 KB",
        },
        {
          label: "SEE – Past Year Question Papers",
          file: "/notes/sem6/institutional-electives/see-past-year-question-papers.pdf",
          size: "678 KB",
        },
      ],
    },
    { name: "Principles of Management and Economics", items: [] },
    { name: "Supply Chain Management", items: [] },
    { name: "Ergonomics", items: [] },
    { name: "Human Resource Management & Analytics", items: [] },
  ],
  7: [
    {
      name: "Question Papers",
      items: [
        {
          label: "CIE 1",
          file: "/notes/sem7/question-papers/cie-1-all-years.pdf",
          size: "440 KB",
        },
        {
          label: "CIE 2",
          file: "/notes/sem7/question-papers/cie-2-all-years.pdf",
          size: "575 KB",
        },
        {
          label: "CIE 3",
          file: "/notes/sem7/question-papers/cie-3-all-years.pdf",
          size: "485 KB",
        },
        {
          label: "SEE – Past Year Question Papers (2016–2026)",
          file: "/notes/sem7/question-papers/see-past-year-question-papers.pdf",
          size: "6.6 MB",
        },
      ],
    },
    { name: "Indian Knowledge System", items: [] },
    { name: "Product Design & Development", items: [] },
    { name: "Total Quality Management", items: [] },
  ],
};

// Semesters 3 → 8. Loose `items` start empty; subject notes live under
// `subfolders`.
export const resourceFolders: ResourceFolder[] = [3, 4, 5, 6, 7, 8].map(
  (sem) => ({
    sem,
    title: `${ordinal(sem)} Semester Resources`,
    items: [],
    subfolders: semesterSubfolders[sem] ?? [],
  }),
);

export interface SyllabusDoc {
  label: string;
  scheme: string;
  file: string;
  size: string;
}

export const syllabusDocs: SyllabusDoc[] = [
  {
    label: "2nd Year · Semesters III–IV",
    scheme: "2025 Scheme (2026 Edition)",
    file: "/syllabus/IEM-2025-2nd-year-III-IV.pdf",
    size: "1.7 MB",
  },
  {
    label: "3rd Year · Semesters V–VI",
    scheme: "2022 Scheme",
    file: "/syllabus/IEM-2022-3rd-year-V-VI.pdf",
    size: "1.9 MB",
  },
  {
    label: "4th Year · Semesters VII–VIII",
    scheme: "2022 Scheme",
    file: "/syllabus/IEM-2022-4th-year-VII-VIII.pdf",
    size: "2.5 MB",
  },
];

// ── Department newsletters ───────────────────────────────────────────
// PDFs render inline (embedded viewer) on the About page — readers scroll
// through them on-site without downloading. Drop the PDF into
// `public/newsletters/` and add an entry here; the About page picks it up
// automatically. Leave the array empty to show the "coming soon" placeholder.
export interface Newsletter {
  /** Display title, e.g. "IEM Newsletter — Spring 2026" */
  title: string;
  /** Path under /public, e.g. "/newsletters/spring-2026.pdf" */
  file: string;
  /** Optional edition label, e.g. "Spring 2026" */
  edition?: string;
}

// "THE INSIGHT" — the IDEA student-association newsletter. Ordered most
// recent first: the top entry renders inline on the About page; the rest are
// offered as downloads.
export const newsletters: Newsletter[] = [
  {
    title: "The Insight — May–June 2026",
    file: "/newsletters/idea-newsletter-may-jun-2026.pdf",
    edition: "May–June 2026",
  },
  {
    title: "The Insight — March–April 2026",
    file: "/newsletters/idea-newsletter-mar-apr-2026.pdf",
    edition: "March–April 2026",
  },
  {
    title: "The Insight — January–February 2026",
    file: "/newsletters/idea-newsletter-jan-feb-2026.pdf",
    edition: "January–February 2026",
  },
  {
    title: "The Insight — November–December 2025",
    file: "/newsletters/idea-newsletter-nov-dec-2025.pdf",
    edition: "November–December 2025",
  },
  {
    title: "The Insight — September–October 2025",
    file: "/newsletters/idea-newsletter-sep-oct-2025.pdf",
    edition: "September–October 2025",
  },
  {
    title: "The Insight — July–August 2025",
    file: "/newsletters/idea-newsletter-jul-aug-2025.pdf",
    edition: "July–August 2025",
  },
  {
    title: "The Insight — May–June 2025",
    file: "/newsletters/idea-newsletter-may-jun-2025.pdf",
    edition: "May–June 2025",
  },
  {
    title: "The Insight — March–April 2025",
    file: "/newsletters/idea-newsletter-mar-apr-2025.pdf",
    edition: "March–April 2025",
  },
  {
    title: "The Insight — January–February 2025",
    file: "/newsletters/idea-newsletter-jan-feb-2025.pdf",
    edition: "January–February 2025",
  },
];

export interface AlumniSpeak {
  name: string;
  /** Batch / years at RVCE, e.g. "2007–2011" */
  batch: string;
  /** Current role & organisation */
  role: string;
  /** Short pull-quote or summary drawn from their newsletter feature */
  quote: string;
  /** Newsletter edition the feature appeared in */
  edition: string;
}

// Alumni featured in "Alumni Speaks" across newsletter editions.
export const alumniSpeaks: AlumniSpeak[] = [
  {
    name: "Pranav Nimbargi",
    batch: "2020–2024",
    role: "Operations Consultant",
    quote:
      "The subject I had cared least about turned out to be one of the two problems I had been sent there to solve. In this degree, nothing exists in isolation — the paper one underrates in the second year is often the one waiting on a shop floor.",
    edition: "May–June 2026",
  },
  {
    name: "Sainath Jain",
    batch: "2007–2011",
    role: "Founder, HIVADO",
    quote:
      "IEM is the only course I know that hands you both halves of the world — the analytical mind of an engineer and the strategic eye of a manager — and trusts you to put them together.",
    edition: "March–April 2026",
  },
  {
    name: "Veena Anantchandran Madhur",
    batch: "2004–2008",
    role: "Director, Product Management, Palo Alto Networks",
    quote:
      "Industrial Engineering is fundamentally about systems thinking — understanding how technology, people and processes interact. That mindset shaped every stage of my career, from Intel and Nintendo to Microsoft.",
    edition: "January–February 2026",
  },
  {
    name: "Sunder Madaakshira",
    batch: "1990–1994",
    role: "Chief Marketing Officer, Sinch India",
    quote:
      "What I learnt at RVCE, and specifically in the Industrial & Production Engineering department, has served me very well over the years. When I see RVCE today, I say 'Those ARE the days' instead of 'Those WERE the days.'",
    edition: "November–December 2025",
  },
];

export interface NotableAlumnus {
  name: string;
  role: string;
  batch?: string;
}

// Alumni who returned to mentor, judge projects, or partner with the
// department (from newsletter features).
export const notableAlumni: NotableAlumnus[] = [
  { name: "Mahidar Jayaram", role: "Director, Wyzmindz", batch: "1998" },
  { name: "Nishith Raj", role: "Director, Product Management, Zepto" },
  {
    name: "Manoj K Y",
    role: "Planning Analyst (formerly Aditya Birla Fashion & Retail)",
  },
  { name: "Revathi J", role: "Business Transformation Manager, Accenture" },
  { name: "Harshita U Kumar", role: "Product Manager, Target" },
];

export interface Patent {
  title: string;
  applicationNo?: string;
  status: string;
  date?: string;
  inventors: string;
}

// Patents filed / granted with department faculty (from newsletters).
export const patents: Patent[] = [
  {
    title: "GENESIS: Automated Urban Layout Planning System and Method Thereof",
    applicationNo: "202641030239 A",
    status: "Published",
    date: "Published 27 March 2026",
    inventors: "Rajeswara Rao K V S (IEM), Somesh Nandi (AIML), et al.",
  },
  {
    title:
      "Real-Time Robotic Ecosystem for Multi-Class Segregation and Monitoring of Electronic Waste",
    applicationNo: "202541099530",
    status: "Filed",
    date: "Filed 15 October 2025",
    inventors:
      "Ramakanth Kumar P, Hemavathy R, Dr. K N Subramanya, H R Aneesh Tejas, Hitesh S P",
  },
  {
    title:
      "A Multi-Layered Mask with Hydrophobic Nanofibers as a Functional Layer with a Smart Valve for Protection against Aerosol Transmission of COVID-19",
    applicationNo: "202041019902",
    status: "Granted",
    date: "04 February 2025",
    inventors:
      "Dr. Shireesha G, Prof. Sudha R Karbari, Dr. Uttara Kumari M, Dr. Subramanya K N",
  },
  {
    title: "Laser Marking Machine",
    applicationNo: "444771-001",
    status: "Applied",
    date: "Filed 20 January 2025",
    inventors: "Dr. Bharatish A, Muhammad Anas, Dr. Vijaya Kumar M N, Vineeth Rao",
  },
  {
    title: "Flat Plate Solar Collector with Wavy Shaped Riser Tubes",
    status: "Granted (Design)",
    date: "Filed 08 August 2023",
    inventors:
      "Lakshmikant Shivanayak, Gowreesh Subramanya S, Sreenivasalu Reddy N, Vijaya Kumar M N, Channaveerayya, Kailash",
  },
];

export interface FundedProject {
  title: string;
  faculty: string;
  agency: string;
  amount: string;
  /** Sanction / disbursement note, shown as a badge when present. */
  status?: string;
}

// Sponsored / consultancy projects (from newsletters).
export const fundedProjects: FundedProject[] = [
  {
    title:
      "A Hybrid LLM–Knowledge Graph Framework for Context-Aware AI Psychotherapy",
    faculty: "Dr. Anala, Dr. C. Bindu Ashwini, Dr. Somesh Nandi",
    agency: "Thought Echo Technologies",
    amount: "₹6,00,000",
    status: "Sanctioned — awaiting release",
  },
  {
    title:
      "AI-based Automated Threat Detection and Incident Response System",
    faculty: "Dr. Ramakanth Kumar, Dr. Minal, Dr. Pavithra, Dr. Ramaa A, Dr. Shilpa",
    agency: "Secureinteli Technologies Pvt Ltd",
    amount: "₹20,00,000",
  },
  {
    title:
      "Impact Damage Assessment of 3D-Woven Composites Using Fiber Bragg Grating (FBG) Sensors for Aerospace Applications",
    faculty: "Dr. Ramesh S Sharma, Dr. Vijayakumar M N, Dr. Somesh Nandi",
    agency: "RSST Seed Grant under FIRF (Prototype Development, TRL 4)",
    amount: "₹4,00,000",
  },
];

export interface ResearchProposal {
  title: string;
  /** Principal investigator first, then co-investigators. */
  faculty: string;
  agency: string;
  /** Budget as quoted in the proposal, e.g. "Up to ₹1 crore". */
  budget: string;
  status: string;
}

// Project / consultancy proposals submitted to funding agencies and still
// under review — kept separate from `fundedProjects` so sanctioned-funding
// totals stay accurate.
export const researchProposals: ResearchProposal[] = [
  {
    title:
      "Immersive Cognitive Digital Twins for Human–AI Collaborative Decision Intelligence in Semiconductor Supply Chains",
    faculty:
      "Dr. Ramaa A (PI), Dr. K N Subramanya, Dr. Andhe Dharani, Dr. Sowmyarani, Dr. Padmashree",
    agency: "ANRF — Advanced Research Grant",
    budget: "Up to ₹1 crore",
    status: "Pre-proposal submitted",
  },
];

export interface FacultyEngagement {
  /** Grouping label, e.g. "Invited Talk" or "Peer Review". */
  kind: string;
  faculty: string;
  title: string;
  detail: string;
  date: string;
}

// Professional service and outreach by department faculty — invited talks,
// external body memberships, jury roles, journal reviewing and training
// attended (from the department's bi-monthly activity reports).
export const facultyEngagements: FacultyEngagement[] = [
  {
    kind: "Invited Talk",
    faculty: "Dr. N S Narahari",
    title: "Decision Making & Problem Solving",
    detail:
      "2-Day Leadership Workshop for NTTF faculty, organised under RVCE's Centre for Education, Digital Learning and Research (CEDLR) and IQAC.",
    date: "24–25 June 2026",
  },
  {
    kind: "Invited Talk",
    faculty: "Dr. K N Subramanya",
    title: "Strategic Planning & Implementation — Role of Leadership",
    detail:
      "2-Day Leadership Workshop for NTTF faculty, organised under RVCE's CEDLR and IQAC.",
    date: "24–25 June 2026",
  },
  {
    kind: "Invited Talk",
    faculty: "Dr. Rajeswara Rao K V S",
    title: "Change Management & Innovation",
    detail:
      "2-Day Leadership Workshop for NTTF faculty, organised under RVCE's CEDLR and IQAC.",
    date: "24–25 June 2026",
  },
  {
    kind: "Academic Body",
    faculty: "Dr. C K Nagendra Gupta",
    title: "Board of Studies member",
    detail:
      "Department of Industrial Engineering & Management, Siddaganga Institute of Technology, Tumkur — attended the Board of Studies meeting.",
    date: "9 May 2026",
  },
  {
    kind: "Academic Body",
    faculty: "Dr. C K Nagendra Gupta",
    title: "Board of Examinations meeting",
    detail:
      "Department of Industrial Engineering & Management, Ramaiah Institute of Technology, Bengaluru.",
    date: "5 May 2026",
  },
  {
    kind: "Jury",
    faculty: "Dr. C K Nagendra Gupta · Dr. Rajeswara Rao K V S",
    title: "Jury panel, TOPS Convention",
    detail:
      "Indian Society for Quality (ISQ) TOPS Convention hosted at RV College of Engineering.",
    date: "8 May 2026",
  },
  {
    kind: "Jury",
    faculty: "Dr. Ramaa A",
    title: "Viva voce examiner — IIIE Graduateship examination",
    detail:
      "Conducted the viva voce for Indian Institution of Industrial Engineering graduateship students at Vallika Technologies.",
    date: "2 May 2026",
  },
  {
    kind: "Jury",
    faculty: "Dr. Ramaa A",
    title: "Best Major Project evaluation",
    detail:
      "Jury member for the evaluation and selection of the Best Major Project, Department of Mechanical Engineering, RVCE.",
    date: "2 June 2026",
  },
  {
    kind: "Jury",
    faculty: "Dr. N S Narahari",
    title: "Faculty Conclave — Enhancing Academic Excellence",
    detail:
      "Jury member for the faculty dialogue on best practices at The National Institute of Engineering, Mysuru.",
    date: "6 June 2026",
  },
  {
    kind: "Jury",
    faculty: "Dr. N S Narahari",
    title: "Global audit jury — Wadhwani Ignite",
    detail:
      "Evaluated student start-up proposals from across the globe through the year.",
    date: "2025",
  },
  {
    kind: "Peer Review",
    faculty: "Dr. Ramaa A",
    title:
      "Analyzing the Linkage of Hard Total Quality Management Practices with Supply Chain Digitalization: Evidence of Manufacturing Firms of Jordan",
    detail:
      "Reviewed for the Journal of Industrial Integration and Management: Innovation and Entrepreneurship.",
    date: "May 2026",
  },
  {
    kind: "Peer Review",
    faculty: "Dr. N S Narahari",
    title:
      "Performance Evaluation, Monitoring and Measurement of Academic Functional Areas at Compound Annual Growth Rate: A Systematic Approach",
    detail: "Reviewed for the Journal of Engineering Education Transformations.",
    date: "May 2026",
  },
  {
    kind: "Training Attended",
    faculty: "Dr. Rajeswara Rao K V S · Dr. Ramaa A · Dr. M N Vijayakumar",
    title:
      "Operationalising the New Tier-1 Format — A Strategic Workshop for Academic Leadership",
    detail: "A three-day faculty development programme held at RVCE.",
    date: "22, 25 & 27 May 2026",
  },
  {
    kind: "Training Attended",
    faculty: "Dr. Shobha N S · Prof. B Nandini · Dr. Bindu Ashwini C",
    title: "NEP: Orientation and Sensitization Programme",
    detail:
      "Faculty development programme by the UGC — Malaviya Mission Teacher Training Centre (MMTTC), SMVDU, conducted online.",
    date: "18–26 June 2026",
  },
  {
    kind: "Training Attended",
    faculty: "Dr. Rajeswara Rao K V S",
    title: "Nurturing Future Leadership Programme (Batch 3)",
    detail: "A five-day leadership training programme at RV University.",
    date: "29 June – 3 July 2026",
  },
  {
    kind: "Industry Outreach",
    faculty: "Dr. Ramaa A",
    title: "Zoho Creator Education Summit 2026",
    detail: "Attended the summit at Shangri-La Hotel, Bengaluru.",
    date: "12 May 2026",
  },
  {
    kind: "Industry Outreach",
    faculty: "Prof. Bhaskar M G",
    title: "Interactive session with Prof. Tarun Khanna (Harvard)",
    detail:
      "Attended at Narayana Health City, followed by a meeting with Mr. Viren Shetty, Vice-Chairman of Narayana Hrudayalaya and an RVCE alumnus.",
    date: "25 June 2026",
  },
];

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  scope?: "International" | "National";
  /** Full DOI URL, rendered as a link when present. */
  doi?: string;
}

// A selection of recent student–faculty publications reported in the IDEA
// newsletters (2025–2026). Not exhaustive — see the newsletters for the full
// record.
export const publications: Publication[] = [
  {
    title:
      "AI-Driven Retail Decision Optimization through Forecasting, Segmentation, and Risk Analytics",
    authors:
      "Charoo Ranjan, Harsh Agrawal, Kotra Sasank, Dr. Vivekanand S Gogi",
    venue:
      "Journal of Innovative Research in Technology, Vol. 13, Issue 1, pp. 7343–7350 (ISSN 2349-6002), June 2026",
    scope: "International",
  },
  {
    title:
      "Hybrid Movie Recommendation System Combining Content-Based and Collaborative Filtering",
    authors: "Meghana J L, Mithra N Gowda, Dr. Vivekanand S Gogi",
    venue:
      "International Journal of Innovative Research in Technology, Vol. 13, Issue 1, pp. 8327–8333 (ISSN 2349-6002), June 2026",
    scope: "International",
  },
  {
    title:
      "A Comparative Analysis of Metaheuristic Algorithms for the Vehicle Routing Problem with Time Windows in E-commerce Last-Mile Delivery",
    authors: "Kavya, Sumikha D Prasad, Shreyas, Dr. Vivekanand S Gogi",
    venue:
      "International Journal for Research Trends and Innovation, Vol. 11, Issue 6, pp. b1–b9",
    scope: "International",
  },
  {
    title:
      "Ergonomic Assessment and Evaluation of Driver Seat in Public Transport Vehicles: A Case Study in Indian Scenario",
    authors:
      "Mahantesh M. Math, K. V. S. Rajeswara Rao, Vikram N B, V. N. Shailaja, Y. A. Reena, A. C. Prapul Chandra, N. S. Narahari, K. N. Subramanya",
    venue:
      "International Journal on Interactive Design and Manufacturing (IJIDeM), May 2026 · Q2",
    scope: "International",
    doi: "https://doi.org/10.1007/s12008-026-02591-9",
  },
  {
    title:
      "Design Optimization and Structural Evaluation of a Hybrid Frame for Next Generation Electric Scooters",
    authors:
      "Sridhar R, Mahantesh M Math, Sujan Chakraborty, Sourabh H, Vivekanand S Gogi, Jeevanth R",
    venue: "IIUM Engineering Journal, Vol. 27, No. 2, pp. 450–466 · Q3",
    scope: "International",
    doi: "https://doi.org/10.31436/iiumej.v27i2.4068",
  },
  {
    title:
      "Patent Guard: Transfer Risk Prediction for Cross-Domain Patent Classification via IPC Ontology and Meta-Learning",
    authors: "Dr. Vikram N Bahadurdesai",
    venue:
      "International Conference on Trustworthy AI for Intelligent Computing Systems, Amruta Institute of Engineering & Management Sciences, 29–30 May 2026",
    scope: "International",
  },
  {
    title:
      "Copyright of AI-Generated Work: A Comparative Legal Study across Major Jurisdictions",
    authors: "Dr. Vikram N Bahadurdesai",
    venue:
      "International Conference on Trustworthy AI for Intelligent Computing Systems, Amruta Institute of Engineering & Management Sciences, 29–30 May 2026",
    scope: "International",
  },
  {
    title:
      "Domain-Adaptive Transfer Learning for Privacy-Preserving Scam Call Detection",
    authors: "Ibrahim Bagwan, Adheesh Mudgal, B. Nandini",
    venue: "IEEE Access, Vol. 14, pp. 39391–39399 (2026)",
    scope: "International",
  },
  {
    title:
      "Imparting System-Development Skills and Project Based Learning to First-Year Engineering Students",
    authors:
      "C. P. Ravikumar, S. Kendaganna Swamy, K. N. Subramanya, P. M. Rajashree, P. Shruthi",
    venue: "IETE Journal of Education (Taylor & Francis), 2026",
    scope: "International",
  },
  {
    title:
      "A Digital Twin Framework for Dual-Path Estimation of Battery State of Charge and State of Health Using Hybrid Physics-Informed Machine Learning",
    authors:
      "Andhe Dharani, Siva Subbarao Patange, M. Krishna, Raja Vidya, R. Bindu, K. N. Subramanya",
    venue: "IEEE Access (Scopus)",
    scope: "International",
  },
  {
    title:
      "Forecast Accuracy Improvement and Purchase Order Automation Using a Multi-Model Approach in Semiconductor Supply Chain: A Case Study",
    authors:
      "J. Gohitha Maheshwari, N. Tanushri, Ramana Gowda, Vatsal Singh Bhutiyal, K. V. S. Rajeswara Rao",
    venue: "IEEE Access, Vol. 14 (Scopus)",
    scope: "International",
  },
  {
    title:
      "A Comprehensive Review of Temperature Monitoring and Cold-Chain Integrity Across IoT in Vaccine Storage",
    authors: "Yashwanth L, Sneha S. Shrigiri, Sinchana Chetan, Ritika S. Ghattad",
    venue: "IJESE, Vol. 14, Issue 3",
    scope: "International",
  },
  {
    title:
      "Psychological Profiling of Digital Dependency Using Machine Learning and Behavioral Clustering Techniques",
    authors: "C. Bindu Ashwini, C. S. Harsha, B. M. Sreekar, Harshith K. Murthy",
    venue: "IEEE Access, Vol. 14 (Scopus)",
    scope: "International",
  },
  {
    title:
      "A Comparative Study and Review of Optimization Methods for Strategic Allocation of EV Charging Stations",
    authors:
      "Dr. C. K. Nagendra Gupta, Rishabh Patawri, Samadrito Mukherjee, Satyam Kumar",
    venue: "Industrial Engineering Journal, Vol. XIX, Issue 01",
    scope: "National",
  },
  {
    title:
      "Plasmonics-Driven Graphene Electronics for Beyond-5G and 6G Communication Systems",
    authors: "Dr. Vikram N. Bahadurdesai",
    venue: "Journal of Material Science",
    scope: "International",
  },
  {
    title:
      "Competitiveness Enablers in Handicraft Toy Manufacturing Industries Based on ISM-Fuzzy MICMAC Analysis",
    authors: "V. Meghasree, Dr. C. K. Nagendra Guptha",
    venue: "IEEE Access, Vol. 13 (June 2025)",
    scope: "International",
  },
  {
    title:
      "Technology-Driven Methodology for Wind Resource Assessment and Energy Yield Optimization in Wind Farm Development",
    authors: "Inchara N Aradhya, Suraj R S, R Chandra Kumar, Prof. Nandini B",
    venue: "14th ICRCET (IFERP), Scopus-indexed",
    scope: "International",
  },
  {
    title:
      "Stochastic Profit Optimization in Agile Supply Chains Using Monte Carlo Simulations and Markov Decision Processes",
    authors:
      "Siddhanth N Kagganty, Tulasi Ram K Naik, Inchara N Aradhya, Nishaanth S, Nivya Muchikel, Y Sailaja",
    venue: "IEEE Conference",
    scope: "International",
  },
  {
    title:
      "Quality 4.0 in Higher Education Institutions: A Framework for Digital Transformation (Best Paper Award)",
    authors: "Dr. Ramaa A, Dr. Subramanya K N",
    venue: "Symposium on Digital Transformation through Quality 4.0 (ISQ × RVCE)",
    scope: "National",
  },
  {
    title:
      "AI-Driven Quality Management: Transforming Operational Excellence in the Digital Era",
    authors:
      "N. S. Narahari, K. N. Subramanya, C. K. Nagendraguptha, M. N. Vijayakumar",
    venue: "23rd Asian Network for Quality (ANQ) Congress 2025",
    scope: "International",
  },
];

export const hodMessage = {
  name: "Dr. Rajeswara Rao K V S",
  title: "Associate Professor & Head of Department",
  photo: "/images/faculty/rajeswara-rao.png",
  credentials:
    "Ph.D. (Kuvempu University) · M.S. Manufacturing Management (BITS Pilani) · B.E. Industrial & Production Engineering (RVCE)",
  paragraphs: [
    "It gives me great pleasure to welcome you to our dynamic and forward-looking department, dedicated to excellence in education, research, and innovation. We strive to nurture creative problem-solvers and future-ready professionals through a learner-centric, outcome-based education (OBE) framework.",
    "The B.E. (IEM) programme emphasizes both theoretical and practical learning through project-based pedagogy, hackathons, tech fests, and student clubs. Our curriculum builds a strong foundation in Operations Research, Supply Chain Management, Quality Engineering, Ergonomics & Human Factors, Systems Engineering and Simulation — extended with cutting-edge modules in Analytics, Artificial Intelligence in Industrial Engineering, Digital Supply Chains, and Sustainability Engineering.",
  ],
};

export interface StudentAchievement {
  tag: string;
  title: string;
  detail: string;
}

export const studentAchievements: StudentAchievement[] = [
  {
    tag: "First Prize",
    title: "Idea to Impact Start-Up Pitch — IEEE PELS Day 2026",
    detail:
      "27 students from the Service Operations Management course (Prof. Bhaskar M G) won first prize at the start-up pitch competition held at SSIT, Tumkur on 22 June 2026.",
  },
  {
    tag: "First Place",
    title: "IEEE PELS State-Level Competition — SSIT",
    detail:
      "Sixth-semester students Chaithan Gowda R, Aadarsh P Navalgund, VK Diksha Karan and Sushmitha S took first place at Sri Siddhartha Institute of Technology, 22–24 June 2026.",
  },
  {
    tag: "Theatre",
    title: "“Crushed” — CARV English Club",
    detail:
      "Sapna B G (6th semester) directed the play on 20 June 2026, on the self-critical voices people carry, their toll on emotional well-being, and the value of having someone to talk to.",
  },
  {
    tag: "Design",
    title: "Design-A-Thon — Honeywell Aerospace",
    detail:
      "Priyanshu, a third-year student, won a prize at the design contest organised by Honeywell Aerospace on 12 June 2026.",
  },
  {
    tag: "Theatre",
    title: "Best Actress & Best Technical Design — CARVINAL 4.0",
    detail:
      "At the Kannada CARV theatre festival on 12 June 2026, Lekhanna S (2nd semester) won Best Actress as Maaya in Avyakta and the team took Best Technical Design. Manoj S Bhat, Moulya T D (Anthargarjane) and Tejas N C (Bhava Bhramana) also performed.",
  },
  {
    tag: "Sports",
    title: "VTU Inter-Collegiate Hockey — division champions",
    detail:
      "Nischal B D (4th semester) won the Bengaluru South Division tournament at ACS College of Engineering on 9 May 2026, then placed third at the state-level tournament on 10–11 May 2026.",
  },
  {
    tag: "Innovation",
    title:
      "Project Chimera — India's first indigenous hybrid-electric vehicle prototype",
    detail:
      "Developed by final-year students across Mechanical, Electrical, Computer Science and Industrial Engineering (reported by The Hindu).",
  },
  {
    tag: "Best Paper",
    title: "Warehouse layout design using the CORELAP algorithm",
    detail:
      "Best Paper Award at the 13th International Conference on Science, Management & Engineering (ICSME 2017).",
  },
  {
    tag: "First Prize",
    title:
      "Ergonomic interventions in buses for physically-challenged commuters",
    detail:
      "First Prize at cogNIEscience 2019, The National Institute of Engineering, Mysuru.",
  },
  {
    tag: "Best Paper",
    title:
      "Critical thinking to augment waste management — a design-thinking approach",
    detail:
      "Best Paper (Critical Thinking in Technology) at AICTE/ISTE CTGZMA-2021, RVCE.",
  },
  {
    tag: "Research",
    title: "Capstone projects published as papers",
    detail:
      "Faculty mentor final-year students to convert major projects into journal and conference publications.",
  },
  {
    tag: "Platforms",
    title: "Institute-wide student teams open to IEM",
    detail:
      "Team Antariksh (student satellites), Ashwa Racing (Formula SAE), E-Cell, and IEEE/ACM chapters.",
  },
  {
    tag: "First Place",
    title: "Ashwa Racing — Formula Bharat 2026",
    detail:
      "Srividya Sriraman, Pranav Ramakrishnan and Syed Nadeem secured 2nd place in the Business Plan Presentation and P6 overall at Kari Motor Speedway, Coimbatore.",
  },
  {
    tag: "Hackathon",
    title: "1st Place — “The Lazarus Missions: Nuclear Winter”",
    detail:
      "Adhar Chaudhari (2nd sem) won the UG Batch 2029 category at the hackathon by IEEE CIS, NIT Karnataka.",
  },
  {
    tag: "Best Paper",
    title: "Electrostatic Foam Suppression Module",
    detail:
      "Shreni C Shetty and R Shradha (with peers) published in IJRASET and won Best Paper — First Prize at Jain (Deemed-to-be University), School of Sciences.",
  },
  {
    tag: "Case Comp",
    title: "1st Place — Case Alchemy, BITS Goa",
    detail:
      "Team Equilibrium (Ningraju M, Sriram Hegde) topped 444 teams with a five-year strategic roadmap for an EV-battery-components manufacturer.",
  },
  {
    tag: "Business Plan",
    title: "MANTHAN 2025 — “Green Pay” (FKCCI)",
    detail:
      "An IEM team placed 4th out of 537 teams with a ₹75,000 cash award at the FKCCI business-plan competition.",
  },
  {
    tag: "Dance",
    title: "Team Enigma — intercollegiate champions",
    detail:
      "Saptarshi Mandal helped Team Enigma secure 1st place in Western dance across St. Xavier's, BMSCE, IIT Bangalore, Mount Carmel, NMIT, JSS, SJB and more.",
  },
  {
    tag: "Sports",
    title: "Women's Football — VTU champions",
    detail:
      "The RVCE Women's Football Team (the college's first-ever) won the VTU Tournament 2026 and the CMRIT tournament, with IEM students Poorvi Girish and Disha Agarwal on the team.",
  },
  {
    tag: "Sports",
    title: "Cricket, Kho-Kho, Hockey & Basketball at the state and national level",
    detail:
      "Pavan R. Sheshagiri won the VTU Inter-Collegiate State-Level Cricket Tournament; the Kho-Kho team won the VTU Interzone and South Zone titles; Sai Samyam V took bronze at the U-23 National Basketball Championship; and the Men's Basketball team were VTU South Division champions.",
  },
  {
    tag: "Sports",
    title: "Archery — VTU State-Level runner-up",
    detail:
      "Hemavathi A secured 2nd place in the Indian Women Category (30 m) at the VTU State-Level Archery Championship.",
  },
  {
    tag: "Debate",
    title: "Vimarsha BMSCE Debating Tournament — Runner-Up",
    detail:
      "Maanav Talwar reached the runner-up position, showcasing strong public speaking and critical thinking.",
  },
  {
    tag: "Design Thinking",
    title: "IASF Design Thinking — Runner-Up (“Caffeine Trap”)",
    detail:
      "Shiksha Pandey, Anvitha R, Satvik Paliwal and Shaurya Kesarwani were runners-up at the IUCEE Annual Student Forum, Hyderabad.",
  },
  {
    tag: "Chapter Award",
    title: "IUCEE — Best Student Chapter Award",
    detail:
      "RVCE received the Best Student Chapter Award at the IUCEE Annual Student Forum (IASF) 2025.",
  },
  {
    tag: "Quiz",
    title: "IIMM Materials Management Day — 1st & 2nd places",
    detail:
      "IEM teams took first (Abhishek S, Chinmaya Nadig) and second (Eshwar R, T Ankshith Shetty) place in the IIMM quiz; Gohitha Maheshwari J won the Technical Essay Competition.",
  },
  {
    tag: "Innovation",
    title: "Technex'25, IIT Varanasi — IoT Competition",
    detail:
      "Nikhitha Sunil and team advanced with “Smart Home Automation Using RFID and Solar PV,” after winning the zonal round at RVCE.",
  },
  {
    tag: "Gold Medal",
    title: "Diya K Mutha — Department topper, Class of 2025",
    detail:
      "First rank (CGPA 9.36) with the 'Sri A Chamaraju' Gold Medal and the 'Sri M Prahalada Rao Award' for best performance in the Industrial Engineering stream.",
  },
  {
    tag: "Global",
    title: "The Dortmund Project — Circular Economy research",
    detail:
      "Dhanush A P worked with FH Dortmund students on a Circular Economy Readiness Index (CERI) spanning India, Germany and Colombia, under an ASA-Programme-funded project.",
  },
];
