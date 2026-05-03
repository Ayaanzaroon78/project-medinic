import {
  Activity,
  Ambulance,
  Baby,
  BadgeCheck,
  Brain,
  CalendarDays,
  Cross,
  Dna,
  Eye,
  HeartPulse,
  Microscope,
  Pill,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Syringe,
  UserRoundCheck
} from "lucide-react";

export const heroSlides = [
  {
    title: "Providing Best Medical Care",
    eyebrow: "MEDNIC Healthcare Group",
    text: "Advanced medicine, compassionate teams, and frictionless appointment booking in one trusted hospital experience.",
    cta: "Book Appointment",
    link: "/appointments",
    image:
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1800&q=85"
  },
  {
    title: "Trusted by 50,000+ Patients",
    eyebrow: "Care with measurable outcomes",
    text: "Find specialists, compare availability, and choose the right clinician with confidence.",
    cta: "Meet Our Doctors",
    link: "/doctors",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1800&q=85"
  },
  {
    title: "Advanced Technology, Human Touch",
    eyebrow: "Diagnostics and emergency care",
    text: "From imaging suites to urgent response teams, MEDNIC combines precision equipment with warm patient support.",
    cta: "Explore Departments",
    link: "/departments",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1800&q=85"
  }
];

export const serviceBadges = [
  { label: "Examination", icon: Stethoscope },
  { label: "Prescription", icon: Pill },
  { label: "Cardiogram", icon: Activity },
  { label: "Blood Pressure", icon: HeartPulse }
];

export const stats = [
  { label: "Patients", value: 50000, suffix: "+" },
  { label: "Specialists", value: 200, suffix: "+" },
  { label: "Departments", value: 18, suffix: "" },
  { label: "Years Experience", value: 35, suffix: "+" },
  { label: "Satisfaction", value: 98, suffix: "%" }
];

export const departments = [
  {
    id: "cardiology",
    name: "Cardiology",
    category: "Specialist",
    icon: HeartPulse,
    hod: "Dr. Sarah Ahmed",
    team: 24,
    services: 16,
    equipment: "Cath lab, ECG, Holter monitoring, echocardiography",
    description: "Preventive, diagnostic, and interventional cardiac care for adults and high-risk patients."
  },
  {
    id: "dermatology",
    name: "Dermatology",
    category: "Specialist",
    icon: Sparkles,
    hod: "Dr. Maya Chen",
    team: 11,
    services: 12,
    equipment: "Dermatoscopy, phototherapy, laser treatment suites",
    description: "Clinical and cosmetic skin care covering chronic conditions, lesions, and laser procedures."
  },
  {
    id: "neurology",
    name: "Neurology",
    category: "Specialist",
    icon: Brain,
    hod: "Dr. Omar Rahman",
    team: 19,
    services: 14,
    equipment: "EEG, EMG, neuroimaging review, stroke response unit",
    description: "Specialized evaluation and treatment for brain, nerve, spine, seizure, and stroke conditions."
  },
  {
    id: "ophthalmology",
    name: "Ophthalmology",
    category: "Diagnostic",
    icon: Eye,
    hod: "Dr. Elena Brooks",
    team: 10,
    services: 10,
    equipment: "OCT, slit lamp, retinal imaging, laser therapy",
    description: "Comprehensive eye exams, retinal care, cataract evaluation, and vision-preserving procedures."
  },
  {
    id: "orthopedics",
    name: "Orthopedics & Trauma",
    category: "Surgical",
    icon: Cross,
    hod: "Dr. James Carter",
    team: 22,
    services: 18,
    equipment: "Arthroscopy suites, trauma theater, digital X-ray",
    description: "Joint, spine, sports injury, fracture, and trauma care supported by modern operating suites."
  },
  {
    id: "gynecology",
    name: "Gynecology & Obstetrics",
    category: "Surgical",
    icon: Baby,
    hod: "Dr. Priya Nair",
    team: 17,
    services: 13,
    equipment: "Labor suites, fetal monitoring, ultrasound, neonatal support",
    description: "Women's health, maternity, fertility guidance, and safe delivery support across every stage."
  },
  {
    id: "pediatrics",
    name: "Pediatrics & Neonatology",
    category: "Specialist",
    icon: Baby,
    hod: "Dr. Ethan Moore",
    team: 20,
    services: 15,
    equipment: "NICU, pediatric imaging, vaccination clinic",
    description: "Child-focused preventive, acute, and neonatal care with family-centered communication."
  },
  {
    id: "emergency",
    name: "Emergency Medicine",
    category: "Emergency",
    icon: Ambulance,
    hod: "Dr. Aisha Khan",
    team: 38,
    services: 20,
    equipment: "Trauma bays, ambulance dock, triage monitors, resuscitation rooms",
    description: "24/7 triage, stabilization, trauma response, and rapid referral into specialist units."
  },
  {
    id: "oncology",
    name: "Oncology",
    category: "Specialist",
    icon: Dna,
    hod: "Dr. Noah Kim",
    team: 18,
    services: 13,
    equipment: "Infusion suites, tumor board rooms, imaging coordination",
    description: "Integrated cancer diagnosis, treatment planning, chemotherapy, and survivorship support."
  },
  {
    id: "internal-medicine",
    name: "Internal Medicine",
    category: "Diagnostic",
    icon: Stethoscope,
    hod: "Dr. Sofia Martinez",
    team: 27,
    services: 22,
    equipment: "Diagnostic labs, chronic care clinic, preventive screening",
    description: "Primary adult medicine, chronic disease management, diagnostics, and preventive health plans."
  },
  {
    id: "radiology",
    name: "Radiology & Imaging",
    category: "Diagnostic",
    icon: ScanLine,
    hod: "Dr. Leo Anderson",
    team: 16,
    services: 11,
    equipment: "MRI, CT, ultrasound, digital mammography",
    description: "Precise imaging and interventional support with fast reporting for clinical decisions."
  },
  {
    id: "psychiatry",
    name: "Psychiatry",
    category: "Specialist",
    icon: ShieldCheck,
    hod: "Dr. Hannah Lewis",
    team: 12,
    services: 9,
    equipment: "Private therapy suites, telehealth rooms, assessment tools",
    description: "Confidential mental health assessment, therapy coordination, and medication management."
  }
];

export const services = [
  { title: "Cardiology", icon: HeartPulse, text: "Heart screening, diagnostics, and long-term cardiac care." },
  { title: "Neurology", icon: Brain, text: "Brain, spine, stroke, nerve, and seizure specialist support." },
  { title: "Orthopedics", icon: Cross, text: "Bone, joint, trauma, and sports injury treatment." },
  { title: "Pediatrics", icon: Baby, text: "Preventive and acute care for children and newborns." },
  { title: "Oncology", icon: Dna, text: "Cancer diagnosis, infusion care, and treatment planning." },
  { title: "Radiology", icon: ScanLine, text: "MRI, CT, ultrasound, and rapid diagnostic imaging." },
  { title: "Dermatology", icon: Sparkles, text: "Skin, hair, nail, and laser treatment programs." },
  { title: "Emergency Medicine", icon: Ambulance, text: "Round-the-clock triage and trauma response." },
  { title: "Pharmacy", icon: Pill, text: "Medication counseling, refills, and inpatient supply." }
];

export const doctors = [
  {
    id: "sarah-ahmed",
    name: "Dr. Sarah Ahmed, FRCS",
    specialty: "Interventional Cardiologist",
    department: "Cardiology",
    rating: 4.9,
    reviews: 286,
    experience: 16,
    availability: "Today",
    languages: ["English", "Arabic", "Hindi"],
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
    bio: "Dr. Sarah Ahmed leads MEDNIC's cardiac program with a focus on prevention, minimally invasive procedures, and patient education. Her clinics are known for clear communication, thoughtful risk planning, and coordinated follow-up for complex cardiovascular conditions.",
    education: ["MD, Columbia University", "Residency, NewYork-Presbyterian", "Fellowship, Interventional Cardiology"],
    specializations: ["Coronary artery disease", "Hypertension", "Heart failure", "Preventive cardiology"]
  },
  {
    id: "omar-rahman",
    name: "Dr. Omar Rahman, MD",
    specialty: "Consultant Neurologist",
    department: "Neurology",
    rating: 4.8,
    reviews: 204,
    experience: 14,
    availability: "Tomorrow",
    languages: ["English", "Bengali"],
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
    bio: "Dr. Omar Rahman treats headache, epilepsy, neuropathy, and stroke recovery with a careful diagnostic process. He partners with radiology and rehabilitation teams to create practical care plans for patients and caregivers.",
    education: ["MD, Johns Hopkins School of Medicine", "Neurology Residency, Mount Sinai", "Stroke Fellowship, NYU Langone"],
    specializations: ["Stroke care", "Epilepsy", "Migraine", "Neuropathy"]
  },
  {
    id: "priya-nair",
    name: "Dr. Priya Nair, FACOG",
    specialty: "Gynecologist & Obstetrician",
    department: "Gynecology & Obstetrics",
    rating: 4.9,
    reviews: 318,
    experience: 18,
    availability: "Today",
    languages: ["English", "Hindi", "Malayalam"],
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80",
    bio: "Dr. Priya Nair supports women's health from adolescence through maternity and menopause. Her approach combines evidence-based care with calm, practical guidance during sensitive decisions.",
    education: ["MBBS, University of Kerala", "OB-GYN Residency, Cleveland Clinic", "Fellowship, Maternal-Fetal Medicine"],
    specializations: ["High-risk pregnancy", "Women's wellness", "Fertility counseling", "Minimally invasive procedures"]
  },
  {
    id: "james-carter",
    name: "Dr. James Carter, FAAOS",
    specialty: "Orthopedic Surgeon",
    department: "Orthopedics & Trauma",
    rating: 4.7,
    reviews: 172,
    experience: 15,
    availability: "This Week",
    languages: ["English", "Spanish"],
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80",
    bio: "Dr. James Carter specializes in joint preservation, trauma reconstruction, and sports injury recovery. He works closely with physiotherapy so patients leave with a realistic path back to movement.",
    education: ["MD, Duke University", "Orthopedic Residency, HSS", "Sports Medicine Fellowship"],
    specializations: ["Joint replacement", "Arthroscopy", "Fracture care", "Sports injuries"]
  },
  {
    id: "maya-chen",
    name: "Dr. Maya Chen, MD",
    specialty: "Dermatology Consultant",
    department: "Dermatology",
    rating: 4.8,
    reviews: 147,
    experience: 11,
    availability: "Tomorrow",
    languages: ["English", "Mandarin"],
    image:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=800&q=80",
    bio: "Dr. Maya Chen treats inflammatory skin disease, lesion assessment, acne, and laser procedures. She focuses on skin health plans patients can maintain confidently at home.",
    education: ["MD, Stanford University", "Dermatology Residency, UCSF", "Laser Medicine Certification"],
    specializations: ["Acne", "Eczema", "Skin cancer screening", "Laser dermatology"]
  },
  {
    id: "aisha-khan",
    name: "Dr. Aisha Khan, FACEP",
    specialty: "Emergency Physician",
    department: "Emergency Medicine",
    rating: 4.9,
    reviews: 331,
    experience: 13,
    availability: "Today",
    languages: ["English", "Urdu"],
    image:
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80",
    bio: "Dr. Aisha Khan directs emergency triage, trauma stabilization, and rapid response readiness. Her team focuses on fast decisions, clear family updates, and smooth specialist handoff.",
    education: ["MD, University of Michigan", "Emergency Medicine Residency, Bellevue", "Trauma Leadership Certification"],
    specializations: ["Trauma care", "Triage systems", "Critical care", "Emergency ultrasound"]
  }
];

export const testimonials = [
  {
    name: "Nadia Wilson",
    date: "Apr 2026",
    rating: 5,
    text: "The cardiology team explained every step and booked my follow-up before I left. It felt organized and deeply human.",
    avatar: "NW"
  },
  {
    name: "Marcus Lee",
    date: "Mar 2026",
    rating: 5,
    text: "Emergency care was fast, calm, and clear. The visible phone number on mobile mattered when we were stressed.",
    avatar: "ML"
  },
  {
    name: "Ava Patel",
    date: "Mar 2026",
    rating: 5,
    text: "Finding a pediatric appointment was simple. The doctor profile helped me choose the right specialist.",
    avatar: "AP"
  },
  {
    name: "Daniel Reed",
    date: "Feb 2026",
    rating: 4,
    text: "The imaging department was efficient and the results arrived quickly. The staff were reassuring throughout.",
    avatar: "DR"
  },
  {
    name: "Sophia Brown",
    date: "Jan 2026",
    rating: 5,
    text: "Beautiful facility, easy booking, and the nurses were exceptional with my mother.",
    avatar: "SB"
  },
  {
    name: "Elias Carter",
    date: "Dec 2025",
    rating: 5,
    text: "The orthopedic team gave me a practical recovery plan and the online schedule was accurate.",
    avatar: "EC"
  }
];

export const blogPosts = [
  {
    id: "heart-checkup",
    category: "Cardiology",
    title: "When should you schedule a preventive heart checkup?",
    excerpt: "Risk factors, symptoms, and practical timing for staying ahead of cardiac disease.",
    author: "MEDNIC Editorial",
    date: "May 1, 2026",
    image:
      "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "children-fever",
    category: "Pediatrics",
    title: "A calm guide to fever in children",
    excerpt: "What caregivers can monitor at home and when urgent evaluation is the right call.",
    author: "Pediatric Care Team",
    date: "Apr 24, 2026",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "mri-prep",
    category: "Radiology",
    title: "How to prepare for your first MRI",
    excerpt: "A simple walkthrough of safety screening, timing, comfort tips, and results.",
    author: "Radiology Desk",
    date: "Apr 16, 2026",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "skin-screening",
    category: "Dermatology",
    title: "Skin screening signs worth checking",
    excerpt: "How to notice changing moles and prepare for a dermatology consultation.",
    author: "Dermatology Team",
    date: "Apr 9, 2026",
    image:
      "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "stroke-warning",
    category: "Neurology",
    title: "Recognizing stroke warning signs quickly",
    excerpt: "Why minutes matter and how families can respond before emergency care arrives.",
    author: "Neuro Care Team",
    date: "Mar 28, 2026",
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "joint-health",
    category: "Orthopedics",
    title: "Daily habits that protect joint health",
    excerpt: "Movement, strength, posture, and recovery patterns that support long-term mobility.",
    author: "Ortho Clinic",
    date: "Mar 15, 2026",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80"
  }
];

export const partners = ["WHO", "JCI", "ISO 9001", "BlueCross", "Aetna", "UnitedHealth", "Medicare", "Brooklyn Health"];

export const slots = ["08:30", "09:15", "10:45", "13:30", "15:00", "16:15"];

export const featureImages = {
  about:
    "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=85",
  emergency:
    "https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=1200&q=85",
  diagnostics:
    "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=1200&q=85",
  team:
    "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=85",
  hospital:
    "https://images.unsplash.com/photo-1519494080410-f9aa8f52f4c2?auto=format&fit=crop&w=1200&q=85"
};

export const triageCards = [
  { title: "Call immediately", text: "Chest pain, severe breathing trouble, stroke signs, major trauma, or loss of consciousness.", tone: "red" },
  { title: "Arrive at emergency", text: "High fever with confusion, serious allergic reaction, deep cuts, burns, or severe abdominal pain.", tone: "navy" },
  { title: "Book urgent clinic", text: "Persistent symptoms, worsening pain, medication reactions, or same-week specialist concerns.", tone: "teal" }
];
