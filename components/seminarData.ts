export interface SeminarSpeaker {
  _id: string;
  name: string;
  role: string;
  affiliation: string;
  talkTitle: string;
  abstract?: string;
  bio?: string;
  track?: string;
  order: number;
  imageUrl?: string;
}

export interface SeminarCommitteeMember {
  _id: string;
  name: string;
  role: string;
  designation: string;
  section: "Patron" | "Chairperson" | "Coordinator" | "Student Coordinators" | "Advisory";
  category: "Local Organizing Committee" | "Central Advisory Committee";
  email?: string;
  phone?: string;
  order: number;
  imageUrl?: string;
}

export const SEMINAR_INFO = {
  shortTitle: "AI/ML & Quantum Tech for Antenna/RF",
  badgeLabel: "5-Day Hybrid Seminar • ECE Dept, NIT Rourkela",
  headlinePrefix: "A 5-Day Seminar",
  fullTitle:
    "Recent Advancements in AI/ML and Quantum Technology for Antenna/RF Design",
  mode: "Hybrid Mode",
  dates: "22nd – 26th January, 2027",
  datesShort: "JAN 22–26, 2027",
  registrationDeadline: "January 15, 2027",
  department: "Department of Electronics and Communication Engineering",
  lab: "Computational Electromagnetics (CEM) Lab",
  institute: "National Institute of Technology Rourkela",
  address: "Rourkela-769008, Odisha, India",
  registrationUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfJT4jDrrbNeREQrHaoOu80iKuqRmXUmlGSLgkYxu7bkQthKQ/viewform",
  brochurePdfUrl: "/Seminar_Brochure.pdf",
  contactPhone: "+91-661-246-2470",
  contactEmail: "ghosals@nitrkl.ac.in",
  links: {
    nitrkl: "https://www.nitrkl.ac.in/",
    eceDept: "https://www.nitrkl.ac.in/EC/",
  },
  aboutCourse: [
    'The 5-day seminar on "Recent Advancements in AI/ML and Quantum Technology for Antenna/RF Design" is designed to provide an in-depth understanding of the conventional and emerging machine learning and quantum electromagnetic techniques used to attack various engineering challenges.',
    "The curriculum spans from the forward and inverse design of antenna and RF structures, quantum dot antenna arrays, quantum Rydberg receiver design, quantum sensing, photonics, physics-informed machine learning in electromagnetics, and next-generation wireless communication technologies.",
    "Offered with several years of academic and industrial research expertise from current and previous members of the Computational Electromagnetics Lab, ECE Department, NIT Rourkela, the seminar combines foundational lectures with hands-on simulation demonstrations by experienced researchers and industry experts.",
  ],
  targetAudience:
    "UG/PG/MS/Ph.D. students, research scholars, staff/faculty members, and industry professionals interested in learning emerging AI/ML and quantum computing methods for Antenna and RF engineering.",
  certificateNote:
    "Certificates will be provided to all registered participants upon successfully completing the course.",
  highlights: [
    "Introduction to Advanced AI/ML Techniques",
    "Introduction to Quantum Computing",
    "Introduction to Quantum Electromagnetics",
    "Quantum Machine Learning",
    "Edge ML Deployment on Raspberry Pi, Arduino, and ESP-32",
    "Introduction to Quantum Antenna Toolbox",
    "Hands-On Training using Python and Qiskit",
    "Integration of various commercial EM simulators",
  ],
  topics: [
    "Forward and Inverse Design of Antenna & RF Structures",
    "Physics-Informed Machine Learning (PIML) in Electromagnetics",
    "Deep Learning & Surrogate Modeling for Antenna Optimization",
    "Quantum Computing Fundamentals & Qiskit Workflows",
    "Quantum Machine Learning (QML) for RF & Microwave Engineering",
    "Quantum Electromagnetics & Quantum Antenna Toolbox",
    "Quantum Dot Antenna Arrays & Nanophotonics",
    "Quantum Rydberg Atom Receiver Design & RF Sensing",
    "Quantum Sensing & Next-Generation Wireless Technologies",
    "Edge ML Deployment on Raspberry Pi, Arduino & ESP-32",
    "Hands-On Training using Python, Qiskit & ML Frameworks",
    "Integration of Commercial Full-Wave EM Simulators with AI/ML",
  ],
  fees: [
    {
      category: "Student / Technical Staff",
      amount: "₹4,000",
      note: "Inclusive of 18% GST",
    },
    {
      category: "Faculty Member",
      amount: "₹5,000",
      note: "Inclusive of 18% GST",
    },
    {
      category: "Industry Personnel",
      amount: "₹10,000",
      note: "Inclusive of 18% GST",
    },
  ],
  bankDetails: {
    accountName: "Conference , NIT Rourkela",
    accountNumber: "36734418111",
    bankName: "State Bank of India",
    branchName: "NIT Rourkela Campus (2109)",
    ifscCode: "SBIN0002109",
  },
};

export const SEMINAR_IMPORTANT_DATES = [
  {
    id: 1,
    title: "Registration Open",
    date: new Date("2026-11-20T00:00:00+05:30"),
    displayDate: "Open Now",
    statusOverride: "Active",
  },
  {
    id: 2,
    title: "Registration Deadline",
    date: new Date("2027-01-15T23:59:59+05:30"),
    displayDate: "Jan 15, 2027",
  },
  {
    id: 3,
    title: "Seminar Inauguration (Day 1)",
    date: new Date("2027-01-22T09:30:00+05:30"),
    displayDate: "Jan 22, 2027",
  },
  {
    id: 4,
    title: "Hands-On Qiskit & EM Labs",
    date: new Date("2027-01-24T10:00:00+05:30"),
    displayDate: "Jan 22–26, 2027",
  },
  {
    id: 5,
    title: "Valedictory & Certificates",
    date: new Date("2027-01-26T17:00:00+05:30"),
    displayDate: "Jan 26, 2027",
  },
];

export const SEMINAR_SPEAKERS: SeminarSpeaker[] = [
  {
    _id: "spk-1",
    name: "Dr. Samiran Das",
    role: "Assistant Professor, IISER Bhopal",
    affiliation: "IISER Bhopal",
    talkTitle: "Quantum Systems & Emerging Computational Electromagnetics",
    track: "Quantum Technology & Electromagnetics",
    abstract:
      "Invited lecture & technical session as part of the 5-Day Hybrid Seminar on Recent Advancements in AI/ML and Quantum Technology for Antenna/RF Design. Detailed talk title and abstract will be updated soon.",
    bio: "Dr. Samiran Das is an Assistant Professor at IISER Bhopal. His research and session contribute to the seminar's core focus on quantum methods and electromagnetic engineering.",
    order: 1,
  },
  {
    _id: "spk-2",
    name: "Dr. Raktim Halder",
    role: "Assistant Professor, IIT Bhubaneswar",
    affiliation: "IIT Bhubaneswar",
    talkTitle: "Advanced RF & Microwave Systems with Intelligent Modeling",
    track: "Antenna/RF Design & Optimization",
    abstract:
      "Invited lecture & simulation insight for the 5-Day Hybrid Seminar on Recent Advancements in AI/ML and Quantum Technology for Antenna/RF Design. Detailed talk abstract will be updated soon.",
    bio: "Dr. Raktim Halder is an Assistant Professor at IIT Bhubaneswar, bringing expertise in RF/microwave engineering and advanced electromagnetic design.",
    order: 2,
  },
  {
    _id: "spk-3",
    name: "Dr. Anirban Bhowal",
    role: "Assistant Professor, NIT Rourkela",
    affiliation: "Department of ECE, NIT Rourkela",
    talkTitle: "Next-Generation Wireless Communication & Quantum Links",
    track: "Next-Gen Wireless & Quantum Sensing",
    abstract:
      "Invited seminar session covering next-generation wireless communication architectures and emerging physical-layer technologies. Detailed abstract to be updated soon.",
    bio: "Dr. Anirban Bhowal is an Assistant Professor in the Department of Electronics and Communication Engineering at NIT Rourkela.",
    order: 3,
  },
  {
    _id: "spk-4",
    name: "Dr. Jogesh Chandra Dash",
    role: "Assistant Professor, NIT Rourkela",
    affiliation: "Department of ECE, NIT Rourkela",
    talkTitle: "Modern Antenna Design & EM Simulator Integration",
    track: "Forward & Inverse Antenna Design",
    abstract:
      "Invited session on modern antenna structures, simulation workflows, and AI-assisted microwave design. Detailed abstract to be updated soon.",
    bio: "Dr. Jogesh Chandra Dash is an Assistant Professor in the Department of Electronics and Communication Engineering at NIT Rourkela.",
    order: 4,
  },
  {
    _id: "spk-5",
    name: "Mr. Sunkara Sai Nithin",
    role: "Engineer, John Deere Technology India",
    affiliation: "John Deere Technology India",
    talkTitle: "Edge ML Deployment on Raspberry Pi, Arduino & ESP-32",
    track: "Edge ML & Embedded RF Systems",
    abstract:
      "Industry expert hands-on simulation and hardware demonstration covering practical Edge ML deployment workflows for embedded platforms. Detailed abstract to be updated soon.",
    bio: "Mr. Sunkara Sai Nithin is an Engineer at John Deere Technology India and an alumnus/collaborator bringing industrial embedded AI/ML expertise.",
    order: 5,
  },
  {
    _id: "spk-6",
    name: "Mr. Avula Uttej Kumar",
    role: "Engineer, ICRISAT (International Crops Research Institute for the Semi-Arid Tropics)",
    affiliation: "ICRISAT",
    talkTitle: "Applied AI/ML Pipelines & Sensor-Driven RF Applications",
    track: "Applied AI/ML & Quantum Sensing",
    abstract:
      "Industry expert session and hands-on demonstration on applied machine learning pipelines and sensor integration. Detailed abstract to be updated soon.",
    bio: "Mr. Avula Uttej Kumar serves as an Engineer at the International Crops Research Institute for the Semi-Arid Tropics (ICRISAT).",
    order: 6,
  },
  {
    _id: "spk-7",
    name: "Dr. Sandip Ghosal",
    role: "Assistant Professor, NIT Rourkela (Coordinator)",
    affiliation: "Computational Electromagnetics Lab, ECE, NIT Rourkela",
    talkTitle: "Quantum Antenna Toolbox, Physics-Informed ML & Qiskit Hands-On",
    track: "Quantum Antenna Toolbox & PIML",
    abstract:
      "Lead coordinator session introducing the Quantum Antenna Toolbox, physics-informed machine learning in electromagnetics, and hands-on training using Python, Qiskit, and commercial EM simulators.",
    bio: "Dr. Sandip Ghosal is an Assistant Professor in the Department of ECE at NIT Rourkela and leads the Computational Electromagnetics (CEM) Lab.",
    order: 7,
  },
];

export const SEMINAR_COMMITTEE: SeminarCommitteeMember[] = [
  {
    _id: "org-patron",
    name: "Prof. K. Umamaheshwar Rao",
    role: "Director",
    designation: "National Institute of Technology, Rourkela",
    section: "Patron",
    category: "Local Organizing Committee",
    order: 1,
  },
  {
    _id: "org-chair",
    name: "Prof. Umesh Chandra Pati",
    role: "HoD, ECE",
    designation: "National Institute of Technology, Rourkela",
    section: "Chairperson",
    category: "Local Organizing Committee",
    order: 2,
  },
  {
    _id: "org-coord",
    name: "Dr. Sandip Ghosal",
    role: "Assistant Professor, ECE",
    designation: "National Institute of Technology, Rourkela",
    section: "Coordinator",
    category: "Local Organizing Committee",
    email: "ghosals@nitrkl.ac.in",
    phone: "+91-661-246-2470",
    order: 3,
  },
  {
    _id: "org-stu-1",
    name: "Mr. Angeru Pavan Kumar",
    role: "Student Coordinator",
    designation: "Department of ECE, NIT Rourkela",
    section: "Student Coordinators",
    category: "Local Organizing Committee",
    email: "225EC8001@nitrkl.ac.in",
    phone: "+91-9100459369",
    order: 4,
  },
  {
    _id: "org-stu-2",
    name: "Mr. G. Bhargava Ramarao",
    role: "Student Coordinator",
    designation: "Department of ECE, NIT Rourkela",
    section: "Student Coordinators",
    category: "Local Organizing Committee",
    email: "225EC8010@nitrkl.ac.in",
    phone: "+91-7680822464",
    order: 5,
  },
  // Tentative Invited Resource Persons & Advisory
  {
    _id: "adv-1",
    name: "Dr. Samiran Das",
    role: "Tentative Resource Person",
    designation: "Assistant Professor, IISER Bhopal",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 1,
  },
  {
    _id: "adv-2",
    name: "Dr. Raktim Halder",
    role: "Tentative Resource Person",
    designation: "Assistant Professor, IIT Bhubaneswar",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 2,
  },
  {
    _id: "adv-3",
    name: "Dr. Anirban Bhowal",
    role: "Tentative Resource Person",
    designation: "Assistant Professor, Department of ECE, NIT Rourkela",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 3,
  },
  {
    _id: "adv-4",
    name: "Dr. Jogesh Chandra Dash",
    role: "Tentative Resource Person",
    designation: "Assistant Professor, Department of ECE, NIT Rourkela",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 4,
  },
  {
    _id: "adv-5",
    name: "Mr. Sunkara Sai Nithin",
    role: "Tentative Industry Resource Person",
    designation: "Engineer, John Deere Technology India",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 5,
  },
  {
    _id: "adv-6",
    name: "Mr. Avula Uttej Kumar",
    role: "Tentative Industry Resource Person",
    designation: "Engineer, ICRISAT",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 6,
  },
];

export const SEMINAR_GALLERY_IMAGES = [
  "/seminar-anechoic-chamber.jpg",
  "/seminar-antenna-array.jpg",
  "/seminar-quantum-processor.jpg",
  "/seminar-ai-em-lab.jpg",
  "/seminar-edge-ml.jpg",
  "/ece-dept.jpg",
  "/photo1NIT.jpeg",
  "/photo2NIT.jpeg",
  "/photo3NIT.jpeg",
  "/photo5NIT.jpeg",
];
