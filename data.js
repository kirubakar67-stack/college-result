/**
 * College Result Portal — Student Data
 * K.S.R. College of Engineering, Tiruchengode - 637 215
 * Department of Electrical and Electronics Engineering
 * Academic Year: 2025 - 2026 | Even Semester
 * Second Year A Section — I, II, III, IV Semester Result (2024-2028 Batch)
 *
 * LOGIN: Register Number = Username = Password
 */

// Helper to build a semester entry with only SGPA (no individual subjects)
function makeSem(sem, sgpa) {
  return { sem, sgpa, subjects: [] };
}

const STUDENTS = {
  // ──────────────── REGULAR STUDENTS ────────────────
  "73152414001": {
    password: "73152414001",
    name: "Ajmal J",
    rollNo: "73152414001",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "D",
    rank: "A14",
    avatar: "AJ",
    semesters: [
      makeSem(1, 7.556),
      makeSem(2, 6.667),
      makeSem(3, 6.5),
      makeSem(4, 7.379)
    ]
  },
  "73152414002": {
    password: "73152414002",
    name: "Akshaya S H",
    rollNo: "73152414002",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A7",
    avatar: "AS",
    semesters: [
      makeSem(1, 7.5),
      makeSem(2, 7.381),
      makeSem(3, 7.625),
      makeSem(4, 8.294)
    ]
  },
  "73152414003": {
    password: "73152414003",
    name: "Akshayaa T H",
    rollNo: "73152414003",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A1",
    avatar: "AT",
    semesters: [
      makeSem(1, 8.75),
      makeSem(2, 8.143),
      makeSem(3, 8.958),
      makeSem(4, 8.824)
    ]
  },
  "73152414004": {
    password: "73152414004",
    name: "Aravindkumar M S H",
    rollNo: "73152414004",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A10",
    avatar: "AK",
    semesters: [
      makeSem(1, 7.625),
      makeSem(2, 7.476),
      makeSem(3, 7.042),
      makeSem(4, 7.444)
    ]
  },
  "73152414005": {
    password: "73152414005",
    name: "Ariesh Kumar M D",
    rollNo: "73152414005",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A1",
    avatar: "AK",
    semesters: [
      makeSem(1, 8.0),
      makeSem(2, 8.714),
      makeSem(3, 9.55),
      makeSem(4, 9.373)
    ]
  },
  "73152414006": {
    password: "73152414006",
    name: "Arjun Kumar R D",
    rollNo: "73152414006",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A9",
    avatar: "AR",
    semesters: [
      makeSem(1, 7.571),
      makeSem(2, 6.81),
      makeSem(3, 7.021),
      makeSem(4, 7.804)
    ]
  },
  "73152414007": {
    password: "73152414007",
    name: "Arthi A H",
    rollNo: "73152414007",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A3",
    avatar: "AA",
    semesters: [
      makeSem(1, 8.083),
      makeSem(2, 8.238),
      makeSem(3, 8.604),
      makeSem(4, 8.333)
    ]
  },
  "73152414008": {
    password: "73152414008",
    name: "Atchaya R D",
    rollNo: "73152414008",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A3",
    avatar: "AR",
    semesters: [
      makeSem(1, 7.783),
      makeSem(2, 7.952),
      makeSem(3, 8.5),
      makeSem(4, 9.137)
    ]
  },
  "73152414009": {
    password: "73152414009",
    name: "Balamurugan T S D",
    rollNo: "73152414009",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A14",
    avatar: "BT",
    semesters: [
      makeSem(1, 7.556),
      makeSem(2, 6.333),
      makeSem(3, 6.625),
      makeSem(4, 6.514)
    ]
  },
  "73152414010": {
    password: "73152414010",
    name: "Barath K D",
    rollNo: "73152414010",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A12",
    avatar: "BK",
    semesters: [
      makeSem(1, 7.333),
      makeSem(2, 6.375),
      makeSem(3, 5.7),
      makeSem(4, 6.941)
    ]
  },
  "73152414011": {
    password: "73152414011",
    name: "Bharathi M D",
    rollNo: "73152414011",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A11",
    avatar: "BM",
    semesters: [
      makeSem(1, 7.2),
      makeSem(2, 6.412),
      makeSem(3, 6.25),
      makeSem(4, 6.961)
    ]
  },
  "73152414012": {
    password: "73152414012",
    name: "Boobalamurugan R D",
    rollNo: "73152414012",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A1",
    avatar: "BR",
    semesters: [
      makeSem(1, 8.208),
      makeSem(2, 8.714),
      makeSem(3, 9.167),
      makeSem(4, 9.688)
    ]
  },
  "73152414013": {
    password: "73152414013",
    name: "Chandrasekar S D",
    rollNo: "73152414013",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A6",
    avatar: "CS",
    semesters: [
      makeSem(1, 7.958),
      makeSem(2, 7.667),
      makeSem(3, 8.0),
      makeSem(4, 7.902)
    ]
  },
  "73152414014": {
    password: "73152414014",
    name: "Chandru P D",
    rollNo: "73152414014",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A6",
    avatar: "CP",
    semesters: [
      makeSem(1, 7.75),
      makeSem(2, 8.0),
      makeSem(3, 8.333),
      makeSem(4, 7.863)
    ]
  },
  "73152414015": {
    password: "73152414015",
    name: "Chidambaram R D",
    rollNo: "73152414015",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A7",
    avatar: "CR",
    semesters: [
      makeSem(1, 7.75),
      makeSem(2, 7.619),
      makeSem(3, 7.813),
      makeSem(4, 8.255)
    ]
  },
  "73152414016": {
    password: "73152414016",
    name: "Devaganesh S D",
    rollNo: "73152414016",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A6",
    avatar: "DS",
    semesters: [
      makeSem(1, 8.25),
      makeSem(2, 7.429),
      makeSem(3, 7.813),
      makeSem(4, 8.118)
    ]
  },
  "73152414017": {
    password: "73152414017",
    name: "Dharshan S H",
    rollNo: "73152414017",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A2",
    avatar: "DS",
    semesters: [
      makeSem(1, 8.208),
      makeSem(2, 8.19),
      makeSem(3, 8.604),
      makeSem(4, 8.784)
    ]
  },
  "73152414018": {
    password: "73152414018",
    name: "Dharunraj R H",
    rollNo: "73152414018",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A4",
    avatar: "DR",
    semesters: [
      makeSem(1, 7.833),
      makeSem(2, 8.0),
      makeSem(3, 8.563),
      makeSem(4, 8.765)
    ]
  },
  "73152414019": {
    password: "73152414019",
    name: "Dhatchanasri M D",
    rollNo: "73152414019",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A3",
    avatar: "DM",
    semesters: [
      makeSem(1, 8.083),
      makeSem(2, 7.762),
      makeSem(3, 8.771),
      makeSem(4, 8.588)
    ]
  },
  "73152414020": {
    password: "73152414020",
    name: "Dhivyashree V R D",
    rollNo: "73152414020",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A13",
    avatar: "DV",
    semesters: [
      makeSem(1, 6.5),
      makeSem(2, 6.611),
      makeSem(3, 6.4),
      makeSem(4, 7.29)
    ]
  },
  "73152414022": {
    password: "73152414022",
    name: "Gnanaratchagan G H",
    rollNo: "73152414022",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A4",
    avatar: "GG",
    semesters: [
      makeSem(1, 7.708),
      makeSem(2, 7.762),
      makeSem(3, 8.729),
      makeSem(4, 8.588)
    ]
  },
  "73152414023": {
    password: "73152414023",
    name: "Gopika A D",
    rollNo: "73152414023",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A1",
    avatar: "GA",
    semesters: [
      makeSem(1, 8.583),
      makeSem(2, 8.762),
      makeSem(3, 8.875),
      makeSem(4, 9.02)
    ]
  },
  "73152414024": {
    password: "73152414024",
    name: "Govardhan B H",
    rollNo: "73152414024",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A3",
    avatar: "GB",
    semesters: [
      makeSem(1, 8.417),
      makeSem(2, 8.381),
      makeSem(3, 8.271),
      makeSem(4, 8.745)
    ]
  },
  "73152414025": {
    password: "73152414025",
    name: "Gowtham S H",
    rollNo: "73152414025",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A8",
    avatar: "GS",
    semesters: [
      makeSem(1, 7.75),
      makeSem(2, 7.19),
      makeSem(3, 7.646),
      makeSem(4, 7.804)
    ]
  },
  "73152414026": {
    password: "73152414026",
    name: "Gowtham S D",
    rollNo: "73152414026",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A11",
    avatar: "GS",
    semesters: [
      makeSem(1, 7.208),
      makeSem(2, 7.0),
      makeSem(3, 6.583),
      makeSem(4, 7.267)
    ]
  },
  "73152414028": {
    password: "73152414028",
    name: "Hari M D",
    rollNo: "73152414028",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A8",
    avatar: "HM",
    semesters: [
      makeSem(1, 7.667),
      makeSem(2, 7.1),
      makeSem(3, 7.438),
      makeSem(4, 7.647)
    ]
  },
  "73152414029": {
    password: "73152414029",
    name: "Hari Haran P D",
    rollNo: "73152414029",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A2",
    avatar: "HH",
    semesters: [
      makeSem(1, 8.208),
      makeSem(2, 8.333),
      makeSem(3, 8.896),
      makeSem(4, 9.059)
    ]
  },
  "73152414030": {
    password: "73152414030",
    name: "Hari Krishna P D",
    rollNo: "73152414030",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A9",
    avatar: "HK",
    semesters: [
      makeSem(1, 7.583),
      makeSem(2, 7.333),
      makeSem(3, 7.474),
      makeSem(4, 7.216)
    ]
  },
  "73152414031": {
    password: "73152414031",
    name: "Hari Prasanth S D",
    rollNo: "73152414031",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A10",
    avatar: "HP",
    semesters: [
      makeSem(1, 7.542),
      makeSem(2, 6.5),
      makeSem(3, 6.813),
      makeSem(4, 6.922)
    ]
  },
  "73152414032": {
    password: "73152414032",
    name: "Hariharapriyan M D",
    rollNo: "73152414032",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A9",
    avatar: "HM",
    semesters: [
      makeSem(1, 7.5),
      makeSem(2, 6.952),
      makeSem(3, 7.604),
      makeSem(4, 7.471)
    ]
  },
  "73152414033": {
    password: "73152414033",
    name: "Harini Sree N L H",
    rollNo: "73152414033",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A5",
    avatar: "HN",
    semesters: [
      makeSem(1, 8.5),
      makeSem(2, 8.19),
      makeSem(3, 8.167),
      makeSem(4, 7.863)
    ]
  },
  "73152414034": {
    password: "73152414034",
    name: "Harithya M H",
    rollNo: "73152414034",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A5",
    avatar: "HM",
    semesters: [
      makeSem(1, 7.875),
      makeSem(2, 8.048),
      makeSem(3, 8.0),
      makeSem(4, 8.373)
    ]
  },
  "73152414035": {
    password: "73152414035",
    name: "Indhu Shree R D",
    rollNo: "73152414035",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A4",
    avatar: "IR",
    semesters: [
      makeSem(1, 7.625),
      makeSem(2, 7.857),
      makeSem(3, 8.792),
      makeSem(4, 8.667)
    ]
  },
  "73152414036": {
    password: "73152414036",
    name: "Jaivignesh E D",
    rollNo: "73152414036",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A9",
    avatar: "JE",
    semesters: [
      makeSem(1, 7.458),
      makeSem(2, 7.095),
      makeSem(3, 7.132),
      makeSem(4, 7.706)
    ]
  },
  "73152414037": {
    password: "73152414037",
    name: "Janarthanansri R D",
    rollNo: "73152414037",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A9",
    avatar: "JR",
    semesters: [
      makeSem(1, 7.391),
      makeSem(2, 6.944),
      makeSem(3, 7.206),
      makeSem(4, 7.706)
    ]
  },
  "73152414038": {
    password: "73152414038",
    name: "Jayasuriya M D",
    rollNo: "73152414038",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A15",
    avatar: "JM",
    semesters: [
      makeSem(1, 7.308),
      makeSem(2, 7.667),
      makeSem(3, 6.688),
      makeSem(4, 6.568)
    ]
  },
  "73152414039": {
    password: "73152414039",
    name: "Jeganaath V D",
    rollNo: "73152414039",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A14",
    avatar: "JV",
    semesters: [
      makeSem(1, 7.667),
      makeSem(2, 7.167),
      makeSem(3, 6.577),
      makeSem(4, 6.933)
    ]
  },
  "73152414040": {
    password: "73152414040",
    name: "Jidhentrakumar T D",
    rollNo: "73152414040",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A11",
    avatar: "JT",
    semesters: [
      makeSem(1, 7.471),
      makeSem(2, 6.381),
      makeSem(3, 6.675),
      makeSem(4, 6.824)
    ]
  },
  "73152414041": {
    password: "73152414041",
    name: "Kalaivani B H",
    rollNo: "73152414041",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A2",
    avatar: "KB",
    semesters: [
      makeSem(1, 8.292),
      makeSem(2, 8.429),
      makeSem(3, 8.604),
      makeSem(4, 9.216)
    ]
  },
  "73152414042": {
    password: "73152414042",
    name: "Kamalakannan N H",
    rollNo: "73152414042",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A5",
    avatar: "KN",
    semesters: [
      makeSem(1, 7.958),
      makeSem(2, 7.905),
      makeSem(3, 8.042),
      makeSem(4, 8.137)
    ]
  },
  "73152414043": {
    password: "73152414043",
    name: "Kapilan K D",
    rollNo: "73152414043",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A4",
    avatar: "KK",
    semesters: [
      makeSem(1, 8.208),
      makeSem(2, 8.238),
      makeSem(3, 8.667),
      makeSem(4, 8.157)
    ]
  },
  "73152414044": {
    password: "73152414044",
    name: "Karthiga K D",
    rollNo: "73152414044",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A10",
    avatar: "KK",
    semesters: [
      makeSem(1, 7.375),
      makeSem(2, 7.095),
      makeSem(3, 7.104),
      makeSem(4, 7.020)
    ]
  },
  "73152414046": {
    password: "73152414046",
    name: "Karthikeyan S D",
    rollNo: "73152414046",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A12",
    avatar: "KS",
    semesters: [
      makeSem(1, 7.176),
      makeSem(2, 6.056),
      makeSem(3, 6.425),
      makeSem(4, 6.745)
    ]
  },
  "73152414048": {
    password: "73152414048",
    name: "Kavin P H",
    rollNo: "73152414048",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A7",
    avatar: "KP",
    semesters: [
      makeSem(1, 7.583),
      makeSem(2, 7.476),
      makeSem(3, 7.688),
      makeSem(4, 8.275)
    ]
  },
  "73152414049": {
    password: "73152414049",
    name: "Keshika S R H",
    rollNo: "73152414049",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A2",
    avatar: "KS",
    semesters: [
      makeSem(1, 8.167),
      makeSem(2, 8.381),
      makeSem(3, 8.417),
      makeSem(4, 8.902)
    ]
  },
  "73152414050": {
    password: "73152414050",
    name: "Kirubakar C.B H",
    rollNo: "73152414050",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A8",
    avatar: "KC",
    semesters: [
      makeSem(1, 7.333),
      makeSem(2, 7.524),
      makeSem(3, 7.958),
      makeSem(4, 7.843)
    ]
  },
  "73152414051": {
    password: "73152414051",
    name: "Kiruthickrajan R G D",
    rollNo: "73152414051",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A15",
    avatar: "KR",
    semesters: [
      makeSem(1, 6.857),
      makeSem(2, 6.833),
      makeSem(3, 5.8),
      makeSem(4, 6.520)
    ]
  },
  "73152414052": {
    password: "73152414052",
    name: "Kishore E D",
    rollNo: "73152414052",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A11",
    avatar: "KE",
    semesters: [
      makeSem(1, 7.583),
      makeSem(2, 6.214),
      makeSem(3, 7.087),
      makeSem(4, 7.347)
    ]
  },
  "73152414053": {
    password: "73152414053",
    name: "Kishore S D",
    rollNo: "73152414053",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A8",
    avatar: "KS",
    semesters: [
      makeSem(1, 7.524),
      makeSem(2, 7.571),
      makeSem(3, 7.896),
      makeSem(4, 7.784)
    ]
  },
  "73152414054": {
    password: "73152414054",
    name: "Madhan P D",
    rollNo: "73152414054",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A15",
    avatar: "MP",
    semesters: [
      makeSem(1, 8.0),
      makeSem(2, 7.667),
      makeSem(3, 6.846),
      makeSem(4, 8.222)
    ]
  },
  "73152414055": {
    password: "73152414055",
    name: "Madusri S D",
    rollNo: "73152414055",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A6",
    avatar: "MS",
    semesters: [
      makeSem(1, 8.0),
      makeSem(2, 7.524),
      makeSem(3, 8.021),
      makeSem(4, 8.353)
    ]
  },
  "73152414056": {
    password: "73152414056",
    name: "Manikandan M D",
    rollNo: "73152414056",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A7",
    avatar: "MM",
    semesters: [
      makeSem(1, 7.55),
      makeSem(2, 7.7),
      makeSem(3, 7.583),
      makeSem(4, 8.020)
    ]
  },
  "73152414057": {
    password: "73152414057",
    name: "Manoj S D",
    rollNo: "73152414057",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A10",
    avatar: "MS",
    semesters: [
      makeSem(1, 7.3),
      makeSem(2, 7.111),
      makeSem(3, 7.775),
      makeSem(4, 7.157)
    ]
  },
  "73152414058": {
    password: "73152414058",
    name: "Manoranjith M D",
    rollNo: "73152414058",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A15",
    avatar: "MM",
    semesters: [
      makeSem(1, 7.385),
      makeSem(2, 7.0),
      makeSem(3, 6.125),
      makeSem(4, 7.190)
    ]
  },
  "73152414059": {
    password: "73152414059",
    name: "Mithra S D",
    rollNo: "73152414059",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "G",
    category: "G",
    rank: "A5",
    avatar: "MS",
    semesters: [
      makeSem(1, 8.125),
      makeSem(2, 7.611),
      makeSem(3, 8.333),
      makeSem(4, 8.392)
    ]
  },
  "73152414060": {
    password: "73152414060",
    name: "Mivaas I D",
    rollNo: "73152414060",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A15",
    avatar: "MI",
    semesters: [
      makeSem(1, 7.75),
      makeSem(2, 7.0),
      makeSem(3, 8.25),
      makeSem(4, 7.000)
    ]
  },
  "73152414061": {
    password: "73152414061",
    name: "Mohan Kumar R D",
    rollNo: "73152414061",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A12",
    avatar: "MK",
    semesters: [
      makeSem(1, 7.25),
      makeSem(2, 6.538),
      makeSem(3, 6.6),
      makeSem(4, 6.946)
    ]
  },
  "73152414062": {
    password: "73152414062",
    name: "Mohanlal S D",
    rollNo: "73152414062",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A12",
    avatar: "MS",
    semesters: [
      makeSem(1, 6.958),
      makeSem(2, 6.882),
      makeSem(3, 6.3),
      makeSem(4, 6.588)
    ]
  },
  "73152414063": {
    password: "73152414063",
    name: "Mouleeshwaran S D",
    rollNo: "73152414063",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A10",
    avatar: "MS",
    semesters: [
      makeSem(1, 7.529),
      makeSem(2, 6.81),
      makeSem(3, 7.188),
      makeSem(4, 7.600)
    ]
  },

  // ──────────────── LATERAL ENTRY STUDENTS (II, III, IV sem only) ────────────────
  "73152414501": {
    password: "73152414501",
    name: "Balasubramaniam S R D",
    rollNo: "73152414501",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A12",
    avatar: "BS",
    lateralEntry: true,
    semesters: [
      makeSem(2, 6.921),
      makeSem(3, 6.674),
      makeSem(4, 6.63)
    ]
  },
  "73152414502": {
    password: "73152414502",
    name: "Boopathirajan S D",
    rollNo: "73152414502",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A13",
    avatar: "BS",
    lateralEntry: true,
    semesters: [
      makeSem(2, 6.313),
      makeSem(3, 6.839),
      makeSem(4, 6.66)
    ]
  },
  "73152414503": {
    password: "73152414503",
    name: "Deepan S D",
    rollNo: "73152414503",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A13",
    avatar: "DS",
    lateralEntry: true,
    semesters: [
      makeSem(2, 6.688),
      makeSem(3, 6.405),
      makeSem(4, 6.3)
    ]
  },
  "73152414504": {
    password: "73152414504",
    name: "Dhanush Kumar S D",
    rollNo: "73152414504",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A13",
    avatar: "DK",
    lateralEntry: true,
    semesters: [
      makeSem(2, 6.864),
      makeSem(3, 7.178),
      makeSem(4, 6.85)
    ]
  },
  "73152414505": {
    password: "73152414505",
    name: "Dineshkumar L H",
    rollNo: "73152414505",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A14",
    avatar: "DL",
    lateralEntry: true,
    semesters: [
      makeSem(2, 6.4),
      makeSem(3, 7.667),
      makeSem(4, 7.35)
    ]
  },
  "73152414506": {
    password: "73152414506",
    name: "Divith R D",
    rollNo: "73152414506",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A11",
    avatar: "DR",
    lateralEntry: true,
    semesters: [
      makeSem(2, 6.652),
      makeSem(3, 7.333),
      makeSem(4, 6.99)
    ]
  },
  "73152414507": {
    password: "73152414507",
    name: "Gowtham R D",
    rollNo: "73152414507",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A13",
    avatar: "GR",
    lateralEntry: true,
    semesters: [
      makeSem(2, 6.455),
      makeSem(3, 6.93),
      makeSem(4, 6.62)
    ]
  },
  "73152414508": {
    password: "73152414508",
    name: "Kanishkar M V D",
    rollNo: "73152414508",
    department: "Electrical & Electronics Engineering",
    batch: "2024–2028",
    section: "A",
    gender: "B",
    category: "B",
    rank: "A14",
    avatar: "KM",
    lateralEntry: true,
    semesters: [
      makeSem(2, 6.125),
      makeSem(3, 6.905),
      makeSem(4, 6.57)
    ]
  }
};

// Grade points mapping (Anna University style)
const GRADE_POINTS = {
  "O":  10,
  "A+":  9,
  "A":   8,
  "B+":  7,
  "B":   6,
  "C":   5,
  "RA":  0,   // Reappear
  "SA":  0    // Short Attendance
};

const GRADE_COLORS = {
  "O":   { bg: "#10b981", text: "#fff" },
  "A+":  { bg: "#3b82f6", text: "#fff" },
  "A":   { bg: "#6366f1", text: "#fff" },
  "B+":  { bg: "#8b5cf6", text: "#fff" },
  "B":   { bg: "#f59e0b", text: "#fff" },
  "C":   { bg: "#f97316", text: "#fff" },
  "RA":  { bg: "#ef4444", text: "#fff" },
  "SA":  { bg: "#6b7280", text: "#fff" }
};

// SGPA → approximate grade label for display
function sgpaToGrade(sgpa) {
  if (sgpa >= 9.5) return "O";
  if (sgpa >= 8.5) return "A+";
  if (sgpa >= 7.5) return "A";
  if (sgpa >= 6.5) return "B+";
  if (sgpa >= 5.5) return "B";
  if (sgpa >= 4.5) return "C";
  return "RA";
}
