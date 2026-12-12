export const COMPANY = {
  shortName: "MAMCO",
  brandName: "MAMCO Air",
  legalName: "MAMCO AIR Establishment",
  founded: "2000",
  city: "Al-Khobar, KSA",
  tagline: "HVAC · Fire Protection · Plumbing · Electrical · Low Current · Fit-Out · Trading",
  phone: "+966 13 853 1349",
  phoneHref: "tel:+966138531349",
  mobile: "+966 500 810 730",
  mobileHref: "tel:+966500810730",
  email: "info@mamcoair.com",
  workshopPhone: "+966 564 300 065",
  workshopPhoneHref: "tel:+966564300065",
  workshopEmail: "service@mamcoair.com",
  controlsEmail: "controls@mamcoair.com",
  address:
    "Building 3020, King Abdullah Ibn Abdul Aziz Street, Secondary No. 6177, Al Khubar Ash Shamaliyah, Al Khobar 34429, KSA",
  workshopAddress: "4154, Sinayiat Alfawaziya, Al Khobar 34627, Saudi Arabia",
  hours: "Saturday – Thursday : 7:00 am – 6:00 pm",
  closedDay: "Friday : Closed",
  mapUrl: "https://goo.gl/maps/RqwGFvJYwrKMbx8m6",
  workshopMapUrl: "https://goo.gl/maps/Wtj7znHJjnzAEW7Q6",
  mapEmbed:
    "https://www.google.com/maps?q=King+Abdullah+Ibn+Abdul+Aziz+Street+Al-Khobar+34429+Saudi+Arabia&output=embed",
  social: {
    instagram: "https://www.instagram.com/mamcoair/",
    twitter: "https://twitter.com/MohammedAliAIM1",
    android: "https://play.google.com/store/apps/details?id=com.mamcoair.app",
    apple: "https://www.apple.com/in/search/mamco?src=globalnav",
  },
  president: {
    name: "Mohammed Ali Al Musallam",
    title: "Founder & Chairman, MAMCO",
    photo: "/images/president.jpg",
    greeting:
      "MAMCO AIR Establishment is built on delivering engineering excellence through transparent partnerships and lasting brand trust. We believe client confidence is our highest reward.",
    commitment:
      "Thank you to our clients and partners across Saudi Arabia for your continued trust. We remain committed to advancing technical capability, safety, and quality across every MEP discipline.",
  },
  ceo: {
    name: "Hassan Ibrahim A",
    title: "Chief Executive Officer, MAMCO",
    photo: "/images/ceo.jpg",
    note:
      "Honoring the foundation laid by our Chairman, we lead MAMCO AIR Establishment across integrated MEP engineering, fabrication, and lifecycle maintenance—combining modern automation, disciplined project execution, and rapid field support.",
  },
};

export const MARQUEE_ITEMS = [
  "HVAC Systems & Duct Fabrication",
  "Fire Protection & Black Steel Piping",
  "Plumbing & Wet Utilities",
  "Electrical & Renewable Power",
  "Low Current, DDC & BMS",
  "Gypsum Works & Interior Fit-Out",
  "Engineering Trading & Supply",
  "Design, BIM, BOQ & Load Calc",
  "Annual Preventive Maintenance (AMC)",
  "ASHRAE · SMACNA · NFPA · ISO",
];

export const STATS = [
  { num: "25+", label: "Years delivering MEP & HVAC solutions across KSA" },
  { num: "07", label: "Integrated MEP, fit-out & trading divisions" },
  { num: "100%", label: "Commitment to quality, safety & client trust" },
];

export const DIVISIONS = [
  {
    id: "hvac",
    num: "01",
    short: "HVAC",
    title: "HVAC Systems & Ducting",
    blurb:
      "Complete air conditioning, ventilation, custom duct fabrication, load engineering, and lifecycle maintenance for commercial, industrial, and residential facilities.",
    image: "/images/hvac-ductwork.jpg",
    tags: ["DX & VRF/VRV", "Chillers & Cold Storage", "Duct Fabrication", "Ventilation", "AMC"],
    facts: [
      { k: "Cooling", v: "Concealed, Central Split, VRF/VRV, Package, Chillers & Precision Cooling" },
      { k: "Ventilation", v: "Smoke, Basement, Staircase/Lobby Pressurization, HRVs & Heat Pumps" },
      { k: "Fabrication", v: "Square, Round, Single & Double-Skin Spiral Ducts, Dampers & Filters" },
    ],
    details: [
      {
        name: "Air Conditioning & Cold Storage",
        desc: "Ducted concealed/split, VRF/VRV, package units, air/water-cooled chillers, precision IT cooling, and insulated cold rooms.",
      },
      {
        name: "Ventilation & Pressurization",
        desc: "Smoke extraction, staircase and lobby pressurization, car park ventilation, make-up air units, and heat recovery systems.",
      },
      {
        name: "In-House Duct Fabrication",
        desc: "Galvanized steel square ducts, low-loss round ducts, single/double-skin spiral ducts (Rockwool/fiberglass/PU), dampers, turning vanes, and aluminium filters.",
      },
      {
        name: "Standards",
        desc: "Engineered, fabricated, and balanced in compliance with SMACNA, ASHRAE, AMCA, SASO, and ISO 9000 quality standards.",
      },
    ],
  },
  {
    id: "fire-protection",
    num: "02",
    short: "Fire Protection",
    title: "Fire Protection Systems",
    blurb:
      "Life-safety and asset-protection systems engineered to IFC, SBC 801, and NFPA codes—covering water, clean-agent gas, foam, powder, and black steel pipe fabrication.",
    image: "/images/fire-protection.jpg",
    tags: ["Sprinklers & Hydrants", "FM-200 / CO2 / Inert", "Foam & DCP", "Black Steel Piping"],
    facts: [
      { k: "Water-Based", v: "Sprinkler, Hydrant, Hose Reel, Deluge & Water Mist systems" },
      { k: "Special Hazards", v: "FM-200, CO2, Inert Gas (IG-541/Argonite), Foam, DCP & Wet Chemical" },
      { k: "Codes", v: "IFC, SBC 801, NFPA 10, 13, 14, 20, 22, 24, 25 & ASTM/ASME piping" },
    ],
    details: [
      {
        name: "Water & Mist Suppression",
        desc: "Automatic sprinkler networks, high-pressure hydrants, hose reels, deluge nozzles, and fine water-mist systems.",
      },
      {
        name: "Gas, Foam & Chemical Suppression",
        desc: "Clean-agent FM-200, CO2, IG-541/Argonite for sensitive rooms; low/medium/high-expansion foam, DCP, and kitchen wet chemical systems.",
      },
      {
        name: "Black Steel Pipe Fabrication",
        desc: "In-house cutting, beveling, threading, grooving, welding, bending, and coating per ASTM A53/A106/A795 and ASME B36.10M.",
      },
    ],
  },
  {
    id: "plumbing",
    num: "03",
    short: "Plumbing",
    title: "Plumbing & Wet Utilities",
    blurb:
      "Safe, efficient fluid distribution and drainage networks—spanning potable water, sanitary & stormwater drainage, gas piping, and solar/electric hot water.",
    image: "/images/plumbing-utilities.jpg",
    tags: ["Water Supply", "Sanitary & Storm", "Gas Piping", "Hot Water", "Venting"],
    facts: [
      { k: "Water & Piping", v: "PPR, Copper & CPVC networks, municipal/tank feeds, pumps & meters" },
      { k: "Drainage", v: "Gravity soil/wastewater lines, roof/stormwater drains & rainwater harvesting" },
      { k: "Thermal & Gas", v: "Natural gas/LPG distribution, electric/gas/solar heaters & circulation" },
    ],
    details: [
      {
        name: "Potable Water & Hot Water",
        desc: "PPR, copper, and CPVC distribution, booster pumps, valves, meters, fixtures, and insulated electric/gas/solar hot water loops.",
      },
      {
        name: "Sanitary & Stormwater Drainage",
        desc: "Soil, waste, and vent piping with trap protection, roof gutters, surface drains, soak pits, and rainwater harvesting.",
      },
      {
        name: "Gas Plumbing & Venting",
        desc: "Safe natural gas and LPG distribution networks alongside pressure-balanced plumbing ventilation.",
      },
    ],
  },
  {
    id: "electrical-low-current",
    num: "04",
    short: "Electrical & ELV",
    title: "Electrical & Low Current",
    blurb:
      "Power distribution from residential panels to high-voltage switchgear, paired with intelligent low-current networks, fire alarms, CCTV, data, and BMS automation.",
    image: "/images/electrical-bms.jpg",
    tags: ["LV/HV Power", "MCC & PLC", "Solar PV & BESS", "Fire Alarm & CCTV", "DDC & BMS"],
    facts: [
      { k: "Power Works", v: "Residential, Commercial, Industrial MCC/PLC & HV Substations/Switchgear" },
      { k: "Low Current (<50V)", v: "Fire Alarm, CCTV, Access Control, Cat6/Fibre LAN, PA/AV & VoIP" },
      { k: "Automation", v: "DDC Panels, Building Management Systems (BMS), KNX, DALI & Solar PV" },
    ],
    details: [
      {
        name: "Power & Renewable Energy",
        desc: "Complete wiring, load calculations, MCCs, PLCs, transformers, switchgear, preventive testing, Solar PV, and Battery Energy Storage (BESS).",
      },
      {
        name: "Security, Fire Alarm & Data",
        desc: "Addressable fire alarm panels, CCTV/DVR, access control, Cat6/fiber-optic structured cabling, server rooms, and PA/AV systems.",
      },
      {
        name: "DDC & Building Management (BMS)",
        desc: "Processor-based Direct Digital Control panels and centralized BMS platforms integrating HVAC, lighting, and hydraulics.",
      },
    ],
  },
  {
    id: "fitout-trading",
    num: "05",
    short: "Fit-Out & Trading",
    title: "Gypsum Fit-Out, Design & Trading",
    blurb:
      "Four-stage interior gypsum fit-out, multidisciplinary MEP design & BIM engineering, and direct supply of certified HVAC, electrical, and plumbing materials.",
    image: "/images/gypsum-fitout.jpg",
    tags: ["Gypsum & Fit-Out", "Design & BIM", "BOQ & Load Calc", "Trading & Supply"],
    facts: [
      { k: "Fit-Out", v: "False ceilings, partitions, 3D wall cladding, cornices & day/night execution" },
      { k: "Engineering", v: "IFC, Shop & As-Built Drawings, BIM, LEED, Hydraulic & Stress Analysis" },
      { k: "Trading", v: "HVAC units, cables, breakers, LED lighting, EMT fittings, plumbing & tools" },
    ],
    details: [
      {
        name: "Gypsum Works & Interior Fit-Out",
        desc: "Schematic design, FF&E, final construction drawings, plastering, false ceilings, partitions, and decorative 3D panels.",
      },
      {
        name: "MEP Design & Engineering Desk",
        desc: "IFC review, scaled shop drawings, as-built documentation, BOQ take-offs, cost estimation, BIM modelling, and LEED consulting.",
      },
      {
        name: "Trading & Supply Division",
        desc: "Timely supply of HVAC equipment, electrical cables/panels/LEDs, plumbing components, and engineering tools with pre/after-sales support.",
      },
    ],
  },
];

export const MEP_SERVICES = [
  {
    num: "01",
    name: "HVAC Systems",
    scope: ["Supply", "Installation", "Fabrication", "Annual Preventive Maintenance"],
    desc: "DX, VRF/VRV, chillers, cold storage, precision cooling, smoke/pressurization ventilation, and custom ductwork.",
  },
  {
    num: "02",
    name: "Fire Protection Systems",
    scope: ["Supply", "Installation", "Pipe Fabrication"],
    desc: "Water-based sprinklers/hydrants, FM-200/CO2/inert gas, foam, DCP, wet chemical, and black steel pipe fabrication.",
  },
  {
    num: "03",
    name: "Plumbing Systems",
    scope: ["Supply", "Installation"],
    desc: "Potable water supply (PPR/Copper/CPVC), sanitary & stormwater drainage, gas plumbing, and hot water systems.",
  },
  {
    num: "04",
    name: "Electrical Systems",
    scope: ["Supply", "Installation", "Maintenance"],
    desc: "Residential, commercial, and industrial wiring, MCC/PLC, HV substations/switchgear, and Solar PV / BESS.",
  },
  {
    num: "05",
    name: "Low Current & Automation",
    scope: ["Supply", "Installation", "Preventive Maintenance", "Annual Preventive Maintenance"],
    desc: "Fire alarms, CCTV, access control, Cat6/fiber networks, PA/AV, DDC panels, BMS, KNX/DALI, and VoIP.",
  },
  {
    num: "06",
    name: "Gypsum Works & Fit-Out",
    scope: ["Design", "Supply", "Installation"],
    desc: "Gypsum false ceilings, partitions, wall cladding, decorative panels, and complete commercial interior fit-outs.",
  },
  {
    num: "07",
    name: "Trading & Supply",
    scope: ["Equipment Supply", "Pre & After-Sales Support"],
    desc: "Certified HVAC units, electrical cables, breakers, LED lighting, plumbing items, and engineering tools.",
  },
];

export const REPRESENTATIVE_PROJECTS = [
  "Saudi Aramco — Equipment Building, Hot Tap & Shop (Dhahran), OME & Khursaniyah",
  "Saudi Aramco — Enhanced Facilities, Explosive Magazine & Restaurant Substation (Abqaiq)",
  "Royal Commission — Jubail Industrial College",
  "Kempinski Al Othman Hotel — Al Khobar",
  "Hilton Garden Inn — Jubail",
  "AlUla Museum & Royal Sharma Resort",
  "Sulaiman Al Rajhi University & Ramada Hotel",
];

export const CLIENTS = [
  "Saudi Aramco",
  "Royal Commission (Jubail)",
  "Gulf Group Holding",
  "Arkema",
  "Flowserve",
  "Dresser-Rand",
  "NOV (National Oilwell Varco)",
  "Saudi Abrasives",
  "C.A.T & Masabik",
];

export const SUPPLIERS = [
  "Carrier",
  "Trane",
  "Zamil Air Conditioners",
  "Gree",
  "Loren Cook",
  "Rheem",
];

export const STANDARDS = [
  "SMACNA, ASHRAE & AMCA — HVAC & Duct Fabrication Standards",
  "IFC, SBC 801 & NFPA (10, 13, 14, 20, 22, 24, 25) — Fire Protection",
  "ASTM A53 / A106 / A795 & ASME B36.10M / B31.3 — Black Steel Piping",
  "SASO & ISO 9000 Family — Quality Management & Compliance",
  "Health, Safety & Environment (HSE) — Zero-Harm Site Culture",
];

export const CORE_VALUES = [
  {
    title: "Customer Satisfaction",
    desc: "Delivering high-quality solutions and dependable services that consistently meet client expectations.",
  },
  {
    title: "Integrity & Transparency",
    desc: "Maintaining honest communication and transparent business relationships with clients and partners.",
  },
  {
    title: "Teamwork",
    desc: "Working collaboratively across engineering and field teams to ensure successful project execution.",
  },
  {
    title: "Innovation",
    desc: "Embracing emerging technologies, improving engineering practices, and continuously advancing our capabilities.",
  },
  {
    title: "Quality & Reliability",
    desc: "Upholding strict standards of workmanship, technical performance, and on-budget service delivery.",
  },
];

export const EXECUTION_STAGES = [
  {
    num: "01",
    title: "Project Management & Planning",
    desc: "Developing structured management modules, detailed engineering plans, cost estimations, schedules, and work-stage allocations.",
  },
  {
    num: "02",
    title: "Procurement & Fabrication",
    desc: "Coordinating material procurement, expediting, and in-house duct and black steel pipe fabrication to project specs.",
  },
  {
    num: "03",
    title: "Execution, Safety & Testing",
    desc: "Site installation, HSE housekeeping, inspection and test plans, air/water balancing, commissioning, and AMC handover.",
  },
];

export const TIMELINE = [
  {
    when: "2000",
    title: "Founded in Al Khobar",
    text: "MAMCO AIR Establishment was founded in Al Khobar, Saudi Arabia, built on transparent contracting, technical reliability, and long-term client partnerships.",
  },
  {
    when: "Fabrication",
    title: "Sinayiat Alfawaziya Workshop",
    text: "Commissioned our dedicated fabrication workshop producing square, round, single/double-skin spiral ducts, dampers, turning vanes, and black steel fire piping.",
  },
  {
    when: "Integration",
    title: "Full-Spectrum MEP & Fit-Out",
    text: "Expanded beyond HVAC into Fire Protection, Plumbing, Electrical & High-Voltage, Low Current / DDC / BMS automation, Gypsum Fit-Out, and Engineering Trading.",
  },
  {
    when: "Today",
    title: "Trusted Across KSA",
    text: "Delivering industrial, commercial, hospitality, educational, and institutional projects for Saudi Aramco, Royal Commission, hospitality landmarks, and major enterprises.",
  },
];

export const FAQS = [
  {
    q: "What MEP and contracting services does MAMCO AIR provide?",
    a: "We deliver seven integrated divisions: HVAC Systems & Ducting, Fire Protection Systems, Plumbing & Wet Utilities, Electrical & Renewable Power, Low Current & DDC/BMS Automation, Gypsum Works & Interior Fit-Out, and Engineering Trading & Supply.",
  },
  {
    q: "What is included in your Annual Preventive Maintenance Contract (AMC)?",
    a: "Our one-year preventive maintenance program includes four full servicing visits per year with chemical cleaning for both indoor and outdoor units, plus unlimited breakdown service calls during the contract period at no extra labor charge.",
  },
  {
    q: "What fire protection and piping standards do you follow?",
    a: "Our fire protection systems—covering sprinklers, hydrants, deluge, water mist, FM-200, CO2, inert gas, foam, DCP, and wet chemical—comply with IFC, SBC 801, and NFPA 10/13/14/20/22/24/25, with black steel piping fabricated to ASTM and ASME standards.",
  },
  {
    q: "Do you handle engineering design, BIM, and BOQ documentation?",
    a: "Yes. Our engineering department handles consultant IFC review, actual-scale shop drawings, as-built documentation, heating/cooling load calculations, BOQ take-offs, cost estimation, BIM modelling, LEED consulting, and hydraulic/stress analysis.",
  },
  {
    q: "What low-current and building automation technologies do you install?",
    a: "We engineer and commission addressable fire alarms, CCTV & access control, Cat6/fiber LAN networks, PA/AV systems, VoIP/intercoms, KNX/DALI smart lighting, Direct Digital Control (DDC) panels, and centralized Building Management Systems (BMS).",
  },
];
