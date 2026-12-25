export interface RetirementRule {
  id: string;
  category: string;
  rankOrEntry: string;
  armyAge: string;
  navyAge: string;
  airForceAge: string;
  coastGuardAge: string;
  serviceTenure: string;
  pensionOrExit: string;
  notes: string;
}

export interface BTechGroupAdvice {
  id: string;
  branchName: string;
  shortCode: string;
  verdict: string;
  marketDemandLabel: 'Highest Demand' | 'Strong Demand' | 'Steady Demand';
  defenceDemandLabel: 'Top Defence Fit' | 'High Defence Fit' | 'Selective Fit';
  bestFor: string;
  defenceCorps: string;
  post12thToBtechPath: string;
  modernRoles: string[];
  topEmployers: string[];
  retirementSnapshot: string;
  whyPickThis: string;
}

export interface DefenceContactEntry {
  id: string;
  service: string;
  office: string;
  phone: string;
  email: string;
  portal: string;
  portalUrl: string;
  hours: string;
}

export interface PostBTechEntry {
  id: string;
  title: string;
  service: string;
  serviceFilter: 'Army' | 'Navy' | 'Air Force' | 'Coast Guard' | 'DRDO / PSU';
  ageRange: string;
  gender: string;
  selectionMode: string;
  commission: string;
  eligibleBranches: string;
  academyOrOrg: string;
  cycle: string;
  entryRankOrRole: string;
  retirementNote: string;
  portal: string;
  portalUrl: string;
}

export const RETIREMENT_RULES: RetirementRule[] = [
  {
    id: 'ret-agniveer',
    category: 'Agnipath Scheme (After 12th)',
    rankOrEntry: 'Agniveer (GD / Tech / Clerk / SSR / Vayu)',
    armyAge: '4 yrs term',
    navyAge: '4 yrs term',
    airForceAge: '4 yrs term',
    coastGuardAge: 'N/A (Permanent)',
    serviceTenure: '4 years initial; 25% retained permanently',
    pensionOrExit: '₹11.71 lakh tax-free Seva Nidhi (non-pensionable for exiting 75%)',
    notes: 'Up to 25% absorbed into regular cadre transition to full soldier/sailor/airman retirement rules with pension.',
  },
  {
    id: 'ret-sepoy',
    category: 'Other Ranks (Permanent)',
    rankOrEntry: 'Sepoy / Sailor / Airman / Navik',
    armyAge: '17 yrs or 42 yrs',
    navyAge: '15–20 yrs svc',
    airForceAge: '20 yrs svc (57 max)',
    coastGuardAge: '57 yrs age',
    serviceTenure: '15–22 years typical minimum engagement',
    pensionOrExit: 'Full lifetime service pension & ECHS / medical cover',
    notes: 'Coast Guard Navik and Yantrik are permanent pensionable roles retiring up to age 57.',
  },
  {
    id: 'ret-jco',
    category: 'Junior Commissioned / Senior Sailors',
    rankOrEntry: 'Naib Subedar / Subedar / Chief Petty Officer',
    armyAge: '52–54 yrs',
    navyAge: '57 yrs',
    airForceAge: '57 yrs',
    coastGuardAge: '57 yrs',
    serviceTenure: '26–32 years total service',
    pensionOrExit: 'Full pension + gratuity + commutation benefits',
    notes: 'Subedar Major in the Army typically serves up to 54 years of age (or 34 years of service).',
  },
  {
    id: 'ret-lt-major',
    category: 'Commissioned Officers (Junior–Mid)',
    rankOrEntry: 'Lieutenant to Major / Lt Cdr / Sqn Ldr',
    armyAge: '54 yrs',
    navyAge: '52–54 yrs',
    airForceAge: '52–54 yrs',
    coastGuardAge: '57 yrs',
    serviceTenure: '20 yrs min for pension (or 10–14 yrs SSC)',
    pensionOrExit: 'Lifetime pension after 20 yrs Permanent Commission',
    notes: 'Short Service Commission (SSC) officers serve 10 years (extendable to 14) with gratuity & ECHS eligibility.',
  },
  {
    id: 'ret-col',
    category: 'Commissioned Officers (Senior)',
    rankOrEntry: 'Lt Colonel / Colonel / Commander / Captain (N) / Gp Capt',
    armyAge: '54–56 yrs',
    navyAge: '54–56 yrs',
    airForceAge: '54–57 yrs',
    coastGuardAge: '57 yrs',
    serviceTenure: '26–32+ years career',
    pensionOrExit: 'Full senior-rank pension, leave encashment & medical care',
    notes: 'Non-flying / technical officers often have retirement ages 1–3 years higher than flying/arms cadres.',
  },
  {
    id: 'ret-brig-gen',
    category: 'Flag & General Officers',
    rankOrEntry: 'Brigadier / Major General / Lt Gen / Equivalent',
    armyAge: '56–60 yrs',
    navyAge: '56–60 yrs',
    airForceAge: '56–60 yrs',
    coastGuardAge: '60 yrs (DG)',
    serviceTenure: '30–38+ years service',
    pensionOrExit: 'Top-tier pension & veteran entitlements',
    notes: 'Service Chiefs (COAS, CNS, CAS) retire at age 62 or after 3 years in office, whichever is earlier.',
  },
  {
    id: 'ret-medical',
    category: 'Medical & Nursing Corps',
    rankOrEntry: 'AMC Doctor (AFMC) & MNS Nursing Officer',
    armyAge: '56–60 yrs',
    navyAge: '56–60 yrs',
    airForceAge: '56–60 yrs',
    coastGuardAge: '57–60 yrs',
    serviceTenure: 'Full career up to 60–62 yrs (rank dependent)',
    pensionOrExit: 'Full pension + Non-Practising Allowance calculated in pension',
    notes: 'Medical officers generally serve longer than combat arms due to specialist clinical demand.',
  },
];

export const BTECH_GROUPS: BTechGroupAdvice[] = [
  {
    id: 'btech-cse',
    branchName: 'Computer Science & Engineering (CSE / IT / Cyber)',
    shortCode: 'CSE / Cyber',
    verdict: 'Best Overall Job Opportunities Nowadays',
    marketDemandLabel: 'Highest Demand',
    defenceDemandLabel: 'Top Defence Fit',
    bestFor: 'Students seeking maximum flexibility across both defence cyber/signals and top-paying global tech roles.',
    defenceCorps: 'Army Corps of Signals · Navy IT & Cyber · IAF Systems & Radar',
    post12thToBtechPath: 'Army TES (10+2) / Navy 10+2 B.Tech or Private/NIT B.Tech → TGC / SSC Tech / AFCAT',
    modernRoles: ['AI & Data Systems', 'Defence Cybersecurity', 'Cloud & Embedded Software', 'Autonomous Drone Control'],
    topEmployers: ['Indian Armed Forces (Signals/IT)', 'DRDO CAIR', 'BEL', 'Global Software & AI Companies'],
    retirementSnapshot: 'Permanent officers retire at 54–60 yrs (pension after 20 yrs).',
    whyPickThis:
      'If you want the widest job safety net today, CSE leads in both salary growth and hiring volume—while also becoming a fast-growing priority inside military cyber defence, satellite imagery, and autonomous warfare.',
  },
  {
    id: 'btech-ece',
    branchName: 'Electronics & Communication Engineering (ECE)',
    shortCode: 'ECE',
    verdict: 'Best Single Group Specifically for Defence + Core Tech',
    marketDemandLabel: 'Strong Demand',
    defenceDemandLabel: 'Top Defence Fit',
    bestFor: 'Students aiming directly at radar, avionics, missiles, semiconductors, and telecom engineering.',
    defenceCorps: 'Navy Electronics / Weapons · IAF Aeronautical Engg (Electronics) · Army Signals & EME',
    post12thToBtechPath: 'Navy 10+2 B.Tech Cadet Entry (best fit) or Army TES → B.Tech Electronics',
    modernRoles: ['Radar & EW Systems', 'VLSI & Chip Design', 'Avionics & Flight Computers', 'Satellite Comms'],
    topEmployers: ['Indian Navy & IAF Tech', 'DRDO', 'ISRO', 'BEL & Semiconductor Firms'],
    retirementSnapshot: 'Permanent technical officers retire at 54–57 yrs with full pension.',
    whyPickThis:
      'ECE historically commands the largest combined vacancy pool across Navy, Air Force, DRDO, ISRO, and PSU exams—and India’s rapid semiconductor manufacturing boom gives it strong civilian demand too.',
  },
  {
    id: 'btech-mech',
    branchName: 'Mechanical Engineering',
    shortCode: 'Mechanical',
    verdict: 'Best Traditional Core Engineering Group for Uniformed Forces',
    marketDemandLabel: 'Strong Demand',
    defenceDemandLabel: 'Top Defence Fit',
    bestFor: 'Hands-on problem solvers interested in warships, armoured tanks, artillery, aircraft airframes, and robotics.',
    defenceCorps: 'Army EME & Engineers · Navy Marine Engg · IAF Aeronautical Engg (Mechanical)',
    post12thToBtechPath: 'Army TES (10+2) / Navy 10+2 B.Tech / TGC & SSC Tech after B.Tech',
    modernRoles: ['Marine Propulsion', 'Aero-structures & Turbines', 'EV & Robotics Manufacturing', 'Defence Weapon Systems'],
    topEmployers: ['Army / Navy / IAF', 'HAL', 'Mazagon Dock & L&T Defence', 'Automotive & Aerospace PSUs'],
    retirementSnapshot: 'Permanent officers retire at 54–57 yrs; senior engineers up to 60 yrs.',
    whyPickThis:
      'Mechanical engineering remains the backbone of heavy defence hardware—tanks, submarines, propulsion engines, and indigenous manufacturing under Make in India keep demand consistently strong.',
  },
  {
    id: 'btech-aero',
    branchName: 'Aerospace / Aeronautical Engineering',
    shortCode: 'Aerospace',
    verdict: 'Best Specialised Group for Aviation & Space Careers',
    marketDemandLabel: 'Steady Demand',
    defenceDemandLabel: 'High Defence Fit',
    bestFor: 'Students specifically passionate about fighter jets, rockets, UAVs, and spacecraft.',
    defenceCorps: 'IAF Aeronautical Engineering · Naval Aviation Tech · Army Aviation Corps',
    post12thToBtechPath: 'NDA (Air Force) or B.Tech Aerospace → AFCAT (Ground Duty Tech) / ISRO / HAL',
    modernRoles: ['Flight Mechanics & Propulsion', 'UAV / Drone Airframes', 'Launch Vehicle Design', 'MRO Aviation Engineering'],
    topEmployers: ['Indian Air Force', 'HAL & NAL', 'ISRO & Space Startups', 'Airlines & Global Aero OEMs'],
    retirementSnapshot: 'Technical officers serve up to 54–57 yrs (flying branch varies by rank).',
    whyPickThis:
      'Focused and prestigious for aviation lovers, though overall civilian openings are narrower than CSE or ECE. Best paired with strong CAD, propulsion, or UAV project portfolios.',
  },
  {
    id: 'btech-eee',
    branchName: 'Electrical & Electronics Engineering (EEE)',
    shortCode: 'Electrical',
    verdict: 'Strong All-Rounder for Power Systems, Ships & PSUs',
    marketDemandLabel: 'Strong Demand',
    defenceDemandLabel: 'High Defence Fit',
    bestFor: 'Students targeting warship power grids, radar power systems, and renewable energy PSUs.',
    defenceCorps: 'Navy Electrical Branch · Army EME · IAF Electrical Systems',
    post12thToBtechPath: 'Navy 10+2 B.Tech / Army TES or B.Tech EEE → SSC Tech / GATE PSUs',
    modernRoles: ['Naval Power Generation', 'EV Powertrain Systems', 'Smart Grids & Solar', 'Radar Power Supply'],
    topEmployers: ['Indian Navy', 'NTPC / PowerGrid / BHEL', 'DRDO', 'EV & Energy Firms'],
    retirementSnapshot: 'Permanent officers retire at 54–57 yrs; PSU engineers typically at 60 yrs.',
    whyPickThis:
      'A reliable bridge between defence engineering and stable government power-sector PSUs, with steady vacancies every recruitment cycle.',
  },
  {
    id: 'btech-civil',
    branchName: 'Civil Engineering',
    shortCode: 'Civil',
    verdict: 'Best for Border Infrastructure & Strategic Construction',
    marketDemandLabel: 'Steady Demand',
    defenceDemandLabel: 'Selective Fit',
    bestFor: 'Students excited by high-altitude bridges, airfields, tunnels, and military engineering services.',
    defenceCorps: 'Army Corps of Engineers · Border Roads Organisation (BRO) · MES',
    post12thToBtechPath: 'Army TES (10+2) or B.Tech Civil → TGC / SSC Tech / UPSC ESE (IES)',
    modernRoles: ['High-Altitude Bridges & Tunnels', 'Runway & Hangar Design', 'Coastal Harbour Works', 'Project Management'],
    topEmployers: ['Corps of Engineers', 'MES & BRO', 'NHAI / Railways', 'Infrastructure Firms'],
    retirementSnapshot: 'Army engineers retire at 54–57 yrs; MES / BRO civilian officers at 60 yrs.',
    whyPickThis:
      'Essential for strategic border roads and defence bases, with solid government job pathways through MES and UPSC Engineering Services.',
  },
];

export const DEFENCE_CONTACTS: DefenceContactEntry[] = [
  {
    id: 'cnt-army',
    service: 'Indian Army',
    office: 'Recruiting Directorate, Integrated HQ (MoD)',
    phone: '011-26175473',
    email: 'feedback via joinindianarmy.nic.in',
    portal: 'joinindianarmy.nic.in',
    portalUrl: 'https://joinindianarmy.nic.in',
    hours: 'Mon–Fri, 09:00–17:30 IST',
  },
  {
    id: 'cnt-navy',
    service: 'Indian Navy',
    office: 'Directorate of Manpower Planning & Recruitment',
    phone: '1800-419-2929',
    email: 'officer-navy@gov.in',
    portal: 'joinindiannavy.gov.in',
    portalUrl: 'https://joinindiannavy.gov.in',
    hours: 'Mon–Fri, 09:00–17:00 IST',
  },
  {
    id: 'cnt-iaf',
    service: 'Indian Air Force',
    office: 'Central Airmen Selection Board (CASB) / AFCAT Cell',
    phone: '020-25503105',
    email: 'afcatcell@cdac.in',
    portal: 'agnipathvayu.cdac.in',
    portalUrl: 'https://agnipathvayu.cdac.in',
    hours: 'Mon–Fri, 09:30–17:00 IST',
  },
  {
    id: 'cnt-upsc',
    service: 'UPSC (NDA & CDS)',
    office: 'Facilitation Counter, Dholpur House, New Delhi',
    phone: '011-23385271',
    email: 'feedback-upsc@gov.in',
    portal: 'upsc.gov.in',
    portalUrl: 'https://upsc.gov.in',
    hours: 'Working days, 10:00–17:00 IST',
  },
  {
    id: 'cnt-icg',
    service: 'Indian Coast Guard',
    office: 'Coast Guard Selection Board / CGEPT Helpdesk',
    phone: '020-25503108',
    email: 'icgcell@cdac.in',
    portal: 'joinindiancoastguard.cdac.in',
    portalUrl: 'https://joinindiancoastguard.cdac.in',
    hours: 'Mon–Fri, 09:30–17:00 IST',
  },
  {
    id: 'cnt-afmc',
    service: 'AFMC Pune (Medical)',
    office: 'Dean Office / Admission Cell, Wanowrie, Pune',
    phone: '020-26334209',
    email: 'oicadmission@gmail.com',
    portal: 'afmc.nic.in',
    portalUrl: 'https://afmc.nic.in',
    hours: 'Mon–Fri, 09:00–16:30 IST',
  },
];

export const POST_BTECH_ENTRIES: PostBTechEntry[] = [
  {
    id: 'pb-tgc',
    title: 'TGC — Technical Graduate Course',
    service: 'Indian Army',
    serviceFilter: 'Army',
    ageRange: '20–27 yrs',
    gender: 'Male',
    selectionMode: 'Direct SSB (No written exam)',
    commission: 'Permanent Commission',
    eligibleBranches: 'CSE, ECE, Mech, Electrical, Civil, Aero',
    academyOrOrg: 'IMA Dehradun (1 year)',
    cycle: '2× / year',
    entryRankOrRole: 'Lieutenant (Level 10)',
    retirementNote: '54–60 yrs (pensionable)',
    portal: 'joinindianarmy.nic.in',
    portalUrl: 'https://joinindianarmy.nic.in',
  },
  {
    id: 'pb-ssc-tech',
    title: 'SSC Tech — Short Service Commission',
    service: 'Indian Army',
    serviceFilter: 'Army',
    ageRange: '20–27 yrs',
    gender: 'Male & Female',
    selectionMode: 'Direct SSB (No written exam)',
    commission: 'Short Service (10+4 yrs)',
    eligibleBranches: 'CSE, IT, ECE, Mech, EEE, Civil, Aero',
    academyOrOrg: 'OTA Chennai (49 weeks)',
    cycle: '2× / year',
    entryRankOrRole: 'Lieutenant (Level 10)',
    retirementNote: '10–14 yrs (or PC conversion)',
    portal: 'joinindianarmy.nic.in',
    portalUrl: 'https://joinindianarmy.nic.in',
  },
  {
    id: 'pb-navy-ssc',
    title: 'Navy SSC — Executive (IT), Tech & Submarine',
    service: 'Indian Navy',
    serviceFilter: 'Navy',
    ageRange: '19.5–25 yrs',
    gender: 'Male & Female',
    selectionMode: 'Direct SSB (B.Tech % shortlist)',
    commission: 'Short Service (10+4 yrs)',
    eligibleBranches: 'CSE/IT, ECE, Mech, Electrical, Naval Arch',
    academyOrOrg: 'INA Ezhimala',
    cycle: '2× / year',
    entryRankOrRole: 'Sub Lieutenant (Level 10)',
    retirementNote: '10–14 yrs (eligible for PC)',
    portal: 'joinindiannavy.gov.in',
    portalUrl: 'https://joinindiannavy.gov.in',
  },
  {
    id: 'pb-afcat',
    title: 'AFCAT — Flying & Ground Duty (Technical)',
    service: 'Indian Air Force',
    serviceFilter: 'Air Force',
    ageRange: '20–26 yrs (Flying 20–24)',
    gender: 'Male & Female',
    selectionMode: 'AFCAT Online Exam + AFSB',
    commission: 'Permanent / Short Service',
    eligibleBranches: 'Aero, Mech, ECE, EEE, CSE, IT',
    academyOrOrg: 'AFA Dundigal, Hyderabad',
    cycle: '2× / year',
    entryRankOrRole: 'Flying Officer (Level 10)',
    retirementNote: '54–57 yrs (PC) / 14 yrs (SSC)',
    portal: 'afcat.cdac.in',
    portalUrl: 'https://afcat.cdac.in',
  },
  {
    id: 'pb-cds',
    title: 'CDS — Combined Defence Services (IMA / INA / AFA)',
    service: 'Tri-Service (UPSC)',
    serviceFilter: 'Army',
    ageRange: '19–24 yrs (OTA 19–25)',
    gender: 'Male (OTA: Male & Female)',
    selectionMode: 'UPSC Written Exam + 5-Day SSB',
    commission: 'Permanent Commission (OTA: SSC)',
    eligibleBranches: 'Any B.Tech / Engineering degree (PCM for INA/AFA)',
    academyOrOrg: 'IMA / INA / AFA / OTA Chennai',
    cycle: '2× / year',
    entryRankOrRole: 'Lieutenant / Sub Lt / Flying Offr',
    retirementNote: '54–60 yrs (permanent pension)',
    portal: 'upsc.gov.in',
    portalUrl: 'https://upsc.gov.in',
  },
  {
    id: 'pb-icg-ac',
    title: 'Coast Guard — Assistant Commandant (Tech)',
    service: 'Indian Coast Guard',
    serviceFilter: 'Coast Guard',
    ageRange: '21–25 yrs',
    gender: 'Male',
    selectionMode: 'CGCAT CBT + PSB & FSB',
    commission: 'Permanent Commission',
    eligibleBranches: 'Mech, Marine, Electrical, ECE, Telecomm',
    academyOrOrg: 'INA Ezhimala',
    cycle: '2× / year',
    entryRankOrRole: 'Assistant Commandant (Level 10)',
    retirementNote: '57 yrs age (up to 60 DG)',
    portal: 'joinindiancoastguard.cdac.in',
    portalUrl: 'https://joinindiancoastguard.cdac.in',
  },
  {
    id: 'pb-ncc',
    title: 'NCC Special Entry (Officer)',
    service: 'Army / Navy / IAF',
    serviceFilter: 'Army',
    ageRange: '19–25 yrs',
    gender: 'Male & Female',
    selectionMode: 'Direct SSB (NCC ‘C’ Cert required)',
    commission: 'Short Service (10+4 yrs)',
    eligibleBranches: 'All B.Tech groups + min ‘B’ grade in NCC ‘C’',
    academyOrOrg: 'OTA Chennai / Service Academy',
    cycle: '2× / year',
    entryRankOrRole: 'Lieutenant / Equivalent',
    retirementNote: '10–14 yrs (PC conversion option)',
    portal: 'joinindianarmy.nic.in',
    portalUrl: 'https://joinindianarmy.nic.in',
  },
  {
    id: 'pb-drdo',
    title: 'DRDO Scientist ‘B’, ISRO, BEL & HAL',
    service: 'Defence R&D & PSUs',
    serviceFilter: 'DRDO / PSU',
    ageRange: 'Up to 28–30 yrs',
    gender: 'Male & Female',
    selectionMode: 'GATE Score / Written Exam + Interview',
    commission: 'Permanent Central / PSU Officer',
    eligibleBranches: 'CSE, ECE, Mech, Aero, EEE, Metallurgy',
    academyOrOrg: 'DRDO Labs / ISRO Centres / HAL / BEL',
    cycle: '1–2× / year',
    entryRankOrRole: 'Scientist ‘B’ / Executive Engineer',
    retirementNote: '60 yrs age (civilian defence)',
    portal: 'drdo.gov.in',
    portalUrl: 'https://drdo.gov.in',
  },
];
