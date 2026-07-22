export const collegeInfo = {
  id: "cocsit-info-1",
  name: "College of Computer Science and Information Technology (COCSIT), Latur",
  tagline: "Empowering Minds, Shaping Futures through Quality IT Education",
  about: "College of Computer Science and Information Technology (COCSIT), Latur was established in 1999 by the Royal Education Society. It is affiliated with Swami Ramanand Teerth Marathwada University (SRTMUN), Nanded, and is re-accredited by NAAC with a B+ Grade. COCSIT has pioneered computer science education in the Marathwada region and has grown into a premier hub for technical, management, and biotechnological learning.",
  vision: "To render quality education and training in Computer Science, Information Technology, Biotechnology, and Management, preparing students for successful professional careers and societal leadership.",
  mission: "To create an academic environment that fosters innovation, ethical leadership, and excellence. We aim to equip students with industry-relevant skills, research acumen, and a commitment to serving community needs through technology.",
  address: "COCSIT Campus, Ambajogai Road, Latur - 413531, Maharashtra, India",
  phone: "02382-229191, 02382-227779",
  email: "cocsit365@rediffmail.com",
  naacGrade: "B+ (Re-accredited)",
  established: "1999",
  updatedAt: new Date().toISOString()
};

export const departments = [
  {
    id: "dept-cs",
    name: "Computer Science & Engineering",
    code: "CS",
    description: "Focuses on fundamental software systems, algorithms, computing architectures, and software engineering methodologies."
  },
  {
    id: "dept-ca",
    name: "Computer Applications",
    code: "CA",
    description: "Centers on applied computing technologies, system administration, networking, database management, and mobile/web development."
  },
  {
    id: "dept-mgmt",
    name: "Management Sciences",
    code: "MGMT",
    description: "Nurtures business acumen, leadership skills, and executive decision-making capabilities through theory and industry case studies."
  },
  {
    id: "dept-biotech",
    name: "Biotechnology & Sciences",
    code: "BIOTECH",
    description: "Explores the frontier of biosciences, microbiology, genetic engineering, and environmental biotechnology applications."
  }
];

export const courses = [
  // Computer Science
  {
    id: "course-bsc-cs",
    name: "B.Sc. (Computer Science)",
    code: "BScCS",
    degreeType: "UG",
    duration: "3 Years",
    eligibility: "12th Science pass with Mathematics or equivalent technical qualification.",
    intake: 120,
    syllabusUrl: "/downloads/syllabus_bsc_cs.pdf",
    departmentId: "dept-cs"
  },
  {
    id: "course-bsc-se",
    name: "B.Sc. (Software Engineering)",
    code: "BScSE",
    degreeType: "UG",
    duration: "3 Years",
    eligibility: "12th Science pass with Mathematics or equivalent technical qualification.",
    intake: 80,
    syllabusUrl: "/downloads/syllabus_bsc_se.pdf",
    departmentId: "dept-cs"
  },
  {
    id: "course-msc-cs",
    name: "M.Sc. (Computer Science)",
    code: "MScCS",
    degreeType: "PG",
    duration: "2 Years",
    eligibility: "B.Sc. (CS), B.Sc. (SE), BCA or equivalent degree with minimum 50% marks.",
    intake: 60,
    syllabusUrl: "/downloads/syllabus_msc_cs.pdf",
    departmentId: "dept-cs"
  },
  {
    id: "course-msc-se",
    name: "M.Sc. (Software Engineering)",
    code: "MScSE",
    degreeType: "PG",
    duration: "2 Years",
    eligibility: "B.Sc. (CS/SE) or BCA with minimum 50% marks.",
    intake: 30,
    syllabusUrl: "/downloads/syllabus_msc_se.pdf",
    departmentId: "dept-cs"
  },
  // Computer Applications
  {
    id: "course-bca",
    name: "Bachelor of Computer Applications (BCA)",
    code: "BCA",
    degreeType: "UG",
    duration: "3 Years",
    eligibility: "12th Pass (Any Stream - Science, Commerce, or Arts) with English.",
    intake: 180,
    syllabusUrl: "/downloads/syllabus_bca.pdf",
    departmentId: "dept-ca"
  },
  {
    id: "course-bsc-nt",
    name: "B.Sc. (Networking Technology)",
    code: "BScNT",
    degreeType: "UG",
    duration: "3 Years",
    eligibility: "12th Science pass with Mathematics or equivalent technical qualification.",
    intake: 60,
    syllabusUrl: "/downloads/syllabus_bsc_nt.pdf",
    departmentId: "dept-ca"
  },
  {
    id: "course-mca",
    name: "Master of Computer Applications (MCA)",
    code: "MCA",
    degreeType: "PG",
    duration: "2 Years",
    eligibility: "Passed BCA/B.Sc.(CS/IT) or equivalent degree, or passed B.Sc./B.Com./B.A. with Mathematics at 10+2 level or Graduation level (with additional bridge courses).",
    intake: 60,
    syllabusUrl: "/downloads/syllabus_mca.pdf",
    departmentId: "dept-ca"
  },
  // Management Sciences
  {
    id: "course-bba",
    name: "Bachelor of Business Administration (BBA)",
    code: "BBA",
    degreeType: "UG",
    duration: "3 Years",
    eligibility: "12th Pass (Any Stream) with English.",
    intake: 120,
    syllabusUrl: "/downloads/syllabus_bba.pdf",
    departmentId: "dept-mgmt"
  },
  {
    id: "course-mba",
    name: "Master of Business Administration (MBA)",
    code: "MBA",
    degreeType: "PG",
    duration: "2 Years",
    eligibility: "Any graduate with minimum 50% marks (45% for reserved category) and cleared state level MBA CET/CAT/MAT.",
    intake: 60,
    syllabusUrl: "/downloads/syllabus_mba.pdf",
    departmentId: "dept-mgmt"
  },
  // Biotechnology
  {
    id: "course-bsc-bt",
    name: "B.Sc. (Biotechnology)",
    code: "BScBT",
    degreeType: "UG",
    duration: "3 Years",
    eligibility: "12th Science pass with Biology as a compulsory subject.",
    intake: 80,
    syllabusUrl: "/downloads/syllabus_bsc_bt.pdf",
    departmentId: "dept-biotech"
  },
  {
    id: "course-msc-bt",
    name: "M.Sc. (Biotechnology)",
    code: "MScBT",
    degreeType: "PG",
    duration: "2 Years",
    eligibility: "B.Sc. in Biotechnology, Biology, Microbiology, or equivalent life science degree.",
    intake: 30,
    syllabusUrl: "/downloads/syllabus_msc_bt.pdf",
    departmentId: "dept-biotech"
  }
];

export const faculty = [
  // Computer Science & App
  {
    id: "fac-nszulpe",
    name: "Dr. N. S. Zulpe",
    designation: "Principal",
    qualification: "M.Sc. (CS), Ph.D. in Computer Science",
    experience: "24 Years",
    imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256",
    email: "principal@cocsit.org.in",
    departmentId: "dept-cs",
    sortOrder: 1
  },
  {
    id: "fac-svdeshmukh",
    name: "Mr. S. V. Deshmukh",
    designation: "Head of Department (Computer Science)",
    qualification: "M.Sc. (SE), M.Phil.",
    experience: "16 Years",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=256",
    email: "sv.deshmukh@cocsit.org.in",
    departmentId: "dept-cs",
    sortOrder: 2
  },
  {
    id: "fac-kipatil",
    name: "Mr. K. I. Patil",
    designation: "Head of Department (Computer Applications)",
    qualification: "MCA, NET",
    experience: "14 Years",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=256",
    email: "ki.patil@cocsit.org.in",
    departmentId: "dept-ca",
    sortOrder: 1
  },
  {
    id: "fac-rvsurwase",
    name: "Mrs. R. V. Surwase",
    designation: "Assistant Professor",
    qualification: "M.Sc. (CS), SET",
    experience: "10 Years",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256",
    email: "rv.surwase@cocsit.org.in",
    departmentId: "dept-cs",
    sortOrder: 3
  },
  {
    id: "fac-nmpatil",
    name: "Mr. N. M. Patil",
    designation: "Assistant Professor",
    qualification: "MCA, M.Tech",
    experience: "8 Years",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256",
    email: "nm.patil@cocsit.org.in",
    departmentId: "dept-ca",
    sortOrder: 2
  },
  // Management
  {
    id: "fac-drpatil",
    name: "Dr. D. R. Patil",
    designation: "Head of Department (Management Sciences)",
    qualification: "MBA, Ph.D. in Management",
    experience: "15 Years",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=256",
    email: "dr.patil@cocsit.org.in",
    departmentId: "dept-mgmt",
    sortOrder: 1
  },
  {
    id: "fac-asjoshi",
    name: "Mrs. A. S. Joshi",
    designation: "Assistant Professor",
    qualification: "MBA, M.Com, SET",
    experience: "9 Years",
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=256",
    email: "as.joshi@cocsit.org.in",
    departmentId: "dept-mgmt",
    sortOrder: 2
  },
  // Biotech
  {
    id: "fac-drshinde",
    name: "Dr. S. S. Shinde",
    designation: "Head of Department (Biotechnology)",
    qualification: "M.Sc. (Biotech), Ph.D. in Microbiology",
    experience: "12 Years",
    imageUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=256",
    email: "ss.shinde@cocsit.org.in",
    departmentId: "dept-biotech",
    sortOrder: 1
  },
  {
    id: "fac-pbkamble",
    name: "Mr. P. B. Kamble",
    designation: "Assistant Professor",
    qualification: "M.Sc. (Biotechnology)",
    experience: "7 Years",
    imageUrl: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=256",
    email: "pb.kamble@cocsit.org.in",
    departmentId: "dept-biotech",
    sortOrder: 2
  }
];

export const notices = [
  {
    id: "notice-admission-2026",
    title: "Admission Open for academic year 2026-27 (UG & PG Programs)",
    content: "Registrations are now open for BCA, B.Sc. (Computer Science), B.Sc. (Biotechnology), MCA, M.Sc., and MBA courses. Students can apply online through our official admission portal or visit the campus admission desk.",
    category: "Admission",
    isUrgent: true,
    fileUrl: "/downloads/admission_guidelines_2026.pdf",
    publishDate: "2026-07-20T00:00:00.000Z",
    expiryDate: "2026-08-31T00:00:00.000Z"
  },
  {
    id: "notice-semester-exam",
    title: "SRTMUN Semester Examination Timetable - Winter 2026",
    content: "The university theory examinations for BCA & B.Sc. classes are scheduled to begin from November 10, 2026. Detailed timetable has been published on the bulletin board. Students must collect their Hall Tickets from their respective departments.",
    category: "Examination",
    isUrgent: true,
    fileUrl: "/downloads/exam_timetable_winter_2026.pdf",
    publishDate: "2026-07-22T00:00:00.000Z",
    expiryDate: "2026-11-20T00:00:00.000Z"
  },
  {
    id: "notice-academic-cal",
    title: "Academic Calendar for Odd Semesters 2026-27",
    content: "All departments are hereby notified that the academic classes for Odd Semesters will follow the attached schedule. College activities, guest lectures, internal tests, and student cultural events are detailed in the calendar.",
    category: "Academic",
    isUrgent: false,
    fileUrl: "/downloads/academic_calendar_2026_27.pdf",
    publishDate: "2026-07-15T00:00:00.000Z",
    expiryDate: "2026-12-31T00:00:00.000Z"
  },
  {
    id: "notice-scholarship",
    title: "MahaDBT Scholarship Application Extension Notice",
    content: "The government has extended the last date for submitting MahaDBT scholarship applications for SC, ST, OBC, and EBC students. Ensure all required income certificates and academic documents are verified by the college office.",
    category: "General",
    isUrgent: false,
    fileUrl: "/downloads/mahadbt_extension_circular.pdf",
    publishDate: "2026-07-18T00:00:00.000Z",
    expiryDate: "2026-08-15T00:00:00.000Z"
  }
];

export const newsEvents = [
  {
    id: "news-conference",
    title: "COCSIT Hosts National Conference on Generative AI and Cloud Architectures",
    content: "The Department of Computer Science at COCSIT successfully organized a two-day national level conference on 'Emerging Trends in Generative AI'. Renowned scientists and technology leads from companies like Google, TCS, and Infosys presented keynotes. More than 45 research papers were presented by delegates across India.",
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800",
    category: "Workshop",
    date: "2026-07-10T10:00:00.000Z",
    location: "Auditorium, COCSIT Campus"
  },
  {
    id: "news-placement-drive",
    title: "Mega Placement Drive: 142 Students Recruited by Top IT MNCs",
    content: "COCSIT's Training & Placement Cell organized a mega joint recruitment drive. Leading MNCs including TCS, Wipro, L&T Infotech, and Cognizant participated. Through our robust pre-placement training modules, 142 of our final year BCA and B.Sc. CS students bagged offers with competitive packages.",
    imageUrl: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800",
    category: "Achievement",
    date: "2026-06-25T11:30:00.000Z",
    location: "Seminar Hall, COCSIT"
  },
  {
    id: "news-sports-championship",
    title: "COCSIT Wins Inter-Collegiate Cricket Championship",
    content: "The COCSIT cricket team emerged victorious in the SRTMUN Latur Zone Inter-Collegiate Cricket Tournament by defeating Dayanand College in a thrilling final match. Our team captain, Rahul Mane, was awarded 'Man of the Series' for his outstanding performance of 185 runs and 8 wickets.",
    imageUrl: "https://images.unsplash.com/photo-1531415080290-bc9b1619839b?auto=format&fit=crop&q=80&w=800",
    category: "Sports",
    date: "2026-05-18T09:00:00.000Z",
    location: "District Sports Stadium, Latur"
  }
];

export const galleryImages = [
  {
    id: "gal-1",
    url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800",
    caption: "Main Administrative Building, COCSIT Campus",
    category: "Campus"
  },
  {
    id: "gal-2",
    url: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=800",
    caption: "Advanced Computing and AI/ML Laboratory",
    category: "Labs"
  },
  {
    id: "gal-3",
    url: "https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&q=80&w=800",
    caption: "Students performing molecular experiments in the Biotechnology Lab",
    category: "Labs"
  },
  {
    id: "gal-4",
    url: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800",
    caption: "National Conference Inauguration Ceremony",
    category: "Events"
  },
  {
    id: "gal-5",
    url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
    caption: "Interactive Coding Workshop in Seminar Hall",
    category: "Events"
  },
  {
    id: "gal-6",
    url: "https://images.unsplash.com/photo-1567057419565-4349c49d8a04?auto=format&fit=crop&q=80&w=800",
    caption: "Well-equipped Central Digital Library reading room",
    category: "Campus"
  }
];

export const downloads = [
  {
    id: "dl-prospectus",
    title: "COCSIT Academic Prospectus 2026-27",
    fileUrl: "/downloads/cocsit_prospectus_2026.pdf",
    category: "Prospectus"
  },
  {
    id: "dl-bca-syl",
    title: "BCA Choice Based Credit System (CBCS) Syllabus",
    fileUrl: "/downloads/syllabus_bca.pdf",
    category: "Syllabus"
  },
  {
    id: "dl-bsc-cs-syl",
    title: "B.Sc. (Computer Science) SRTMUN Syllabus",
    fileUrl: "/downloads/syllabus_bsc_cs.pdf",
    category: "Syllabus"
  },
  {
    id: "dl-iqac-rep",
    title: "Annual Quality Assurance Report (AQAR) 2024-25",
    fileUrl: "/downloads/aqar_report_2024_25.pdf",
    category: "IQAC"
  },
  {
    id: "dl-naac-cert",
    title: "NAAC Cycle-2 Accreditation Grade Certificate",
    fileUrl: "/downloads/naac_accreditation_certificate.pdf",
    category: "NAAC"
  }
];

export const facilities = [
  {
    id: "fac-computing",
    name: "Advanced Computer Laboratories",
    description: "COCSIT features six state-of-the-art computer labs with over 400 modern Core-i7/i9 desktop systems, high-speed 200 Mbps dedicated fiber internet connection, and the latest licensed software suites. Separate specialized labs are allocated for AI/ML, Software Engineering, and Cisco Networking.",
    imageUrl: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=800",
    icon: "Monitor"
  },
  {
    id: "fac-girls-hostel",
    name: "Girls' Hostel (Ambajogai Road)",
    description: "A secure, premium girls' hostel is located on the campus. It has the capacity to comfortably house 240 students. The hostel provides round-the-clock professional security, dynamic CC-TV monitoring, clean treated drinking water, continuous power supply with backup, an in-house medical officer, and a spacious mess hall serving hygienic veg meals.",
    imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=800",
    icon: "Home"
  },
  {
    id: "fac-digital-lib",
    name: "Central Library & E-Resource Center",
    description: "The spacious library houses over 15,000 reference books, encyclopedias, and international journals. It provides a computer-assisted OPAC cataloging service. The E-Resource section provides access to IEEE journals, DELNET, N-LIST, and other global academic libraries for student research papers.",
    imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800",
    icon: "BookOpen"
  },
  {
    id: "fac-biotech-lab",
    name: "Modern Biotechnology Labs",
    description: "Equipped with advanced instruments including spectrophotometers, PCR thermal cyclers, laminar flow chambers, autoclaves, and cooling centrifuges. It supports hands-on molecular research, plant tissue culture studies, and microbiology coursework.",
    imageUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800",
    icon: "FlaskConical"
  }
];

export const committees = [
  {
    id: "com-iqac",
    name: "Internal Quality Assurance Cell (IQAC)",
    description: "Responsible for initiating, planning, and supervising various activities that are necessary to increase the academic quality of education in COCSIT. Coordinates university audits, faculty feedback evaluations, and NAAC accreditation processes.",
    head: "Dr. N. S. Zulpe (Coordinator)",
    members: ["Dr. M. R. Patil", "Mr. S. V. Deshmukh", "Mr. K. I. Patil", "Mrs. A. S. Joshi", "Dr. S. S. Shinde"]
  },
  {
    id: "com-nss",
    name: "National Service Scheme (NSS)",
    description: "Promotes community service values among students. Coordinates blood donation camps, digital literacy drives in adopted villages, environmental awareness rallies, and youth leadership camps.",
    head: "Mr. Somdev Shinde (Program Officer)",
    members: ["Mr. P. B. Kamble", "Ms. S. R. Mane", "50+ Active Student Volunteers"]
  },
  {
    id: "com-anti-ragging",
    name: "Anti-Ragging Committee",
    description: "Ensures a 100% ragging-free campus. Monitors campus activities, educates students on anti-ragging policies, and acts promptly on any complaints to maintain a secure learning environment.",
    head: "Dr. N. S. Zulpe (Chairman)",
    members: ["Mr. S. V. Deshmukh", "Police Sub-Inspector (Latur Rural)", "Representative of Parents", "Student Representatives"]
  }
];

// In-Memory inquiries database mock storage
export const inquiries: any[] = [];
