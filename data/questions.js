export const QUESTIONS = Object.freeze([
  {
    "id": "shared-q01",
    "sourceType": "candidate-shared",
    "topic": 8,
    "prompt": "Who has the authority to decide whether testimony is relevant and can be accepted as evidence?",
    "options": [
      "Witness",
      "Deputy public prosecutor",
      "Court",
      "Clerk of the court"
    ],
    "correctOption": 2,
    "explanation": "The court decides whether testimony is relevant and admissible.",
    "courseAnswer": "Court",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q1"
    ],
    "difficulty": "medium",
    "tags": [
      "court",
      "admissibility"
    ]
  },
  {
    "id": "shared-q02",
    "sourceType": "candidate-shared",
    "topic": 3,
    "prompt": "What is the function of a write blocker?",
    "options": [
      "Allow writing only and prevent reading",
      "Allow reading only and prevent writing",
      "Image the target disk by itself",
      "Prevent writing and automatically analyse the disk"
    ],
    "correctOption": 1,
    "explanation": "A write blocker creates a read-only condition for the source media.",
    "courseAnswer": "Allow reading only and prevent writing",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q2"
    ],
    "difficulty": "easy",
    "tags": [
      "write-blocker",
      "integrity"
    ]
  },
  {
    "id": "shared-q03",
    "sourceType": "candidate-shared",
    "topic": 6,
    "prompt": "According to the shared course assessment, which statements about EnCase are treated as true? i) Widely used for Windows machines ii) Standalone application iii) Data can be reviewed before imaging iv) Dongle required for imaging only",
    "options": [
      "ii, iii and iv",
      "iii and iv",
      "All statements",
      "i, ii and iv"
    ],
    "correctOption": 2,
    "explanation": "The supplied assessment marked all four statements as correct.",
    "courseAnswer": "All statements",
    "technicalNote": "The dongle statement is legacy/course-specific and should not be treated as a universal fact for every modern EnCase licence or deployment.",
    "accuracyStatus": "course-specific",
    "sourceRefs": [
      "Candidate-shared assessment, Q3"
    ],
    "difficulty": "medium",
    "tags": [
      "EnCase",
      "tools"
    ]
  },
  {
    "id": "shared-q04",
    "sourceType": "candidate-shared",
    "topic": 3,
    "prompt": "Which combination is used to demonstrate the integrity and handling history of digital evidence?",
    "options": [
      "Hash and chain of custody",
      "Expert witness testimony only",
      "Hash and serial number only",
      "Serial number only"
    ],
    "correctOption": 0,
    "explanation": "A hash helps verify content integrity, while chain of custody accounts for possession and transfers.",
    "courseAnswer": "Hash and chain of custody",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q4"
    ],
    "difficulty": "medium",
    "tags": [
      "hash",
      "chain-of-custody"
    ]
  },
  {
    "id": "shared-q05",
    "sourceType": "candidate-shared",
    "topic": 5,
    "prompt": "Which activity is NOT normally performed by a Digital Forensics First Responder at the crime scene?",
    "options": [
      "Prepare a report of detailed analysis findings",
      "Analyse the evidence",
      "Identify potential evidence",
      "Preserve the evidence"
    ],
    "correctOption": 1,
    "explanation": "The supplied assessment expected “Analyse the evidence.” Detailed forensic analysis is normally performed by a forensic analyst.",
    "courseAnswer": "Analyse the evidence",
    "technicalNote": "Preparing a detailed analysis report is also normally outside the first responder role, so the original item has more than one defensible non-DFFR activity.",
    "accuracyStatus": "ambiguous",
    "sourceRefs": [
      "Candidate-shared assessment, Q5"
    ],
    "difficulty": "medium",
    "tags": [
      "DFFR",
      "roles"
    ]
  },
  {
    "id": "shared-q06",
    "sourceType": "candidate-shared",
    "topic": 3,
    "prompt": "Which statement did the shared assessment identify as true for both imaging and cloning?",
    "options": [
      "Acquiring a bit-by-bit copy of the evidence",
      "An exact bit-by-bit copy in the same form as the original exhibit",
      "Both always compress into image files",
      "There is no true statement"
    ],
    "correctOption": 1,
    "explanation": "The supplied assessment marked the “same form” option.",
    "courseAnswer": "An exact bit-by-bit copy in the same form as the original exhibit",
    "technicalNote": "The safer shared characteristic is that both can be bit-by-bit copies. A forensic image is normally stored in an image-file format, while a clone is written to another device.",
    "accuracyStatus": "technical-warning",
    "sourceRefs": [
      "Candidate-shared assessment, Q6"
    ],
    "difficulty": "medium",
    "tags": [
      "image",
      "clone"
    ]
  },
  {
    "id": "shared-q07",
    "sourceType": "candidate-shared",
    "topic": 5,
    "prompt": "What should a First Responder identify first to begin planning during the Identification phase?",
    "options": [
      "Quantity of exhibits",
      "Type of exhibit only",
      "Total number of workers",
      "Location"
    ],
    "correctOption": 3,
    "explanation": "The scene location is essential for planning resources, authority and response.",
    "courseAnswer": "Location",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q7"
    ],
    "difficulty": "medium",
    "tags": [
      "identification",
      "planning"
    ]
  },
  {
    "id": "shared-q08",
    "sourceType": "candidate-shared",
    "topic": 5,
    "prompt": "Which knowledge combination is expected of a First Responder?",
    "options": [
      "Knowledge and skill, plus an information-security certificate",
      "Knowledge and skill only",
      "Knowledge and skill, plus basic understanding of laws",
      "None of the above"
    ],
    "correctOption": 2,
    "explanation": "The course expects practical knowledge and skill together with basic legal understanding.",
    "courseAnswer": "Knowledge and skill, plus basic understanding of laws",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q8"
    ],
    "difficulty": "medium",
    "tags": [
      "competency",
      "law"
    ]
  },
  {
    "id": "shared-q09",
    "sourceType": "candidate-shared",
    "topic": 6,
    "prompt": "What course distinction is made between DD and DCFLDD?",
    "options": [
      "There is no difference",
      "DD is only for Linux and DCFLDD only for Windows",
      "DD produces a hash during acquisition",
      "DCFLDD can produce a hash during acquisition"
    ],
    "correctOption": 3,
    "explanation": "DCFLDD adds forensic-oriented features such as integrated hash generation.",
    "courseAnswer": "DCFLDD can produce a hash during acquisition",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q9"
    ],
    "difficulty": "medium",
    "tags": [
      "DD",
      "DCFLDD",
      "hash"
    ]
  },
  {
    "id": "shared-q10",
    "sourceType": "candidate-shared",
    "topic": 8,
    "prompt": "Which item did the shared assessment identify as NOT digital hearsay in its stated context?",
    "options": [
      "An email sent from the suspect to another person",
      "An email sent by the suspect documenting a conversation the suspect overheard",
      "An instant-message conversation between two business partners",
      "An email sent from one person to another but found on the suspect computer"
    ],
    "correctOption": 1,
    "explanation": "The supplied assessment selected the suspect email documenting an overheard conversation.",
    "courseAnswer": "An email sent by the suspect documenting a conversation the suspect overheard",
    "technicalNote": "Hearsay is legally nuanced and depends on purpose, jurisdiction and evidential rules. Treat this as the supplied course key, not a universal legal rule.",
    "accuracyStatus": "course-specific",
    "sourceRefs": [
      "Candidate-shared assessment, Q10"
    ],
    "difficulty": "hard",
    "tags": [
      "hearsay",
      "court"
    ]
  },
  {
    "id": "shared-q11",
    "sourceType": "candidate-shared",
    "topic": 5,
    "prompt": "Who may conduct pre-analysis or triage of evidence according to the shared assessment? i) Expert ii) Premise owner iii) Senior personnel iv) Website administrator",
    "options": [
      "i and iii",
      "None",
      "i only",
      "i and iv"
    ],
    "correctOption": 0,
    "explanation": "The assessment selected an expert and senior personnel.",
    "courseAnswer": "i and iii",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q11"
    ],
    "difficulty": "medium",
    "tags": [
      "triage",
      "personnel"
    ]
  },
  {
    "id": "shared-q12",
    "sourceType": "candidate-shared",
    "topic": 1,
    "prompt": "Should a hardcopy document signed by a person be treated under the digital-forensics discipline merely because it can be scanned?",
    "options": [
      "No, it belongs to another discipline such as forensic document examination",
      "Yes, scanning automatically makes it a digital-forensics exhibit",
      "Yes, but only if colour-scanned",
      "Only if it is more than one page"
    ],
    "correctOption": 0,
    "explanation": "The original physical document is primarily a document-forensics matter, even though a digital copy may later exist.",
    "courseAnswer": "No, it belongs to another discipline such as forensic document examination",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q12"
    ],
    "difficulty": "medium",
    "tags": [
      "scope",
      "document-forensics"
    ]
  },
  {
    "id": "shared-q13",
    "sourceType": "candidate-shared",
    "topic": 5,
    "prompt": "Which actions should a First Responder take when securing a crime scene? i) Identify the person in charge and everyone present ii) Explain the purpose of the raid iii) Attempt to access nearby wireless networks iv) Move people away from computers and power sockets",
    "options": [
      "ii, iii and iv",
      "i, ii and iv",
      "i, ii and iii",
      "All statements"
    ],
    "correctOption": 1,
    "explanation": "Identify people, explain authority/purpose and prevent interference with devices and power. Do not access networks without proper authority and need.",
    "courseAnswer": "i, ii and iv",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q13"
    ],
    "difficulty": "medium",
    "tags": [
      "scene-security",
      "wireless"
    ]
  },
  {
    "id": "shared-q14",
    "sourceType": "candidate-shared",
    "topic": 2,
    "prompt": "A case objective requires an Excel document stored on the C drive of a desktop computer. Where is the document normally stored?",
    "options": [
      "Motherboard",
      "Mouse",
      "Hard disk or solid-state storage",
      "RAM only"
    ],
    "correctOption": 2,
    "explanation": "The C drive normally refers to persistent storage such as an HDD or SSD.",
    "courseAnswer": "Hard disk or solid-state storage",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q14"
    ],
    "difficulty": "easy",
    "tags": [
      "storage",
      "C-drive"
    ]
  },
  {
    "id": "shared-q15",
    "sourceType": "candidate-shared",
    "topic": 5,
    "prompt": "Who is a Digital Forensics First Responder?",
    "options": [
      "A person formally trained in digital forensics who applies digital-forensics methodology in the work",
      "A person who only conducts full laboratory analysis",
      "Any person trained in any forensic field",
      "None of the choices"
    ],
    "correctOption": 0,
    "explanation": "A DFFR is trained to apply the methodology during the initial response and evidence-handling process.",
    "courseAnswer": "A person formally trained in digital forensics who applies digital-forensics methodology in the work",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q15"
    ],
    "difficulty": "medium",
    "tags": [
      "DFFR",
      "definition"
    ]
  },
  {
    "id": "shared-q16",
    "sourceType": "candidate-shared",
    "topic": 5,
    "prompt": "Why is it good practice to record every action taken on digital evidence in an investigation diary?",
    "options": [
      "All choices",
      "To refresh memory and explain the steps in court",
      "To tell unrelated people about the case",
      "Only so a supervisor knows work was done"
    ],
    "correctOption": 1,
    "explanation": "Contemporaneous notes help the responder accurately recall and explain actions later.",
    "courseAnswer": "To refresh memory and explain the steps in court",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q16"
    ],
    "difficulty": "medium",
    "tags": [
      "diary",
      "court"
    ]
  },
  {
    "id": "shared-q17",
    "sourceType": "candidate-shared",
    "topic": 6,
    "prompt": "Which pair contains two tools that can be used to image or acquire a digital device?",
    "options": [
      "FTK Imager and EnCase",
      "WHOIS and ipconfig",
      "Netcat and a camera",
      "A seal and an evidence label"
    ],
    "correctOption": 0,
    "explanation": "FTK Imager and EnCase are acquisition/imaging tools shown in the course.",
    "courseAnswer": "FTK Imager and EnCase",
    "technicalNote": "The original shared assessment prompt asked for two tools but its feedback accepted only “FTK Imager,” indicating a defective short-answer configuration.",
    "accuracyStatus": "malformed",
    "sourceRefs": [
      "Candidate-shared assessment, Q17"
    ],
    "difficulty": "medium",
    "tags": [
      "tools",
      "FTK",
      "EnCase"
    ]
  },
  {
    "id": "shared-q18",
    "sourceType": "candidate-shared",
    "topic": 4,
    "prompt": "Which description best matches a server in the course?",
    "options": [
      "A computer commonly used to store large amounts of data, databases, websites and document files",
      "A machine whose data is less important than a client computer",
      "Only a mainframe",
      "All choices"
    ],
    "correctOption": 0,
    "explanation": "Servers provide services and often store databases, webpages, files and logs.",
    "courseAnswer": "A computer commonly used to store large amounts of data, databases, websites and document files",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q18"
    ],
    "difficulty": "medium",
    "tags": [
      "server",
      "data"
    ]
  },
  {
    "id": "shared-q19",
    "sourceType": "candidate-shared",
    "topic": 5,
    "prompt": "“Pre-raid information is only for the responder and does not need to be documented.”",
    "options": [
      "False",
      "True",
      "True only for IP addresses",
      "True only for names"
    ],
    "correctOption": 0,
    "explanation": "Preliminary information supports planning, scope, authority and later explanation, so it should be documented.",
    "courseAnswer": "False",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q19"
    ],
    "difficulty": "medium",
    "tags": [
      "preliminary-information",
      "documentation"
    ]
  },
  {
    "id": "shared-q20",
    "sourceType": "candidate-shared",
    "topic": 1,
    "prompt": "Under the shared course wording for “computer output,” which statements are included? i) Produced by a computer ii) Displayed on a computer screen iii) Accurately translated from output so produced iv) Sent to the computer",
    "options": [
      "All statements",
      "None",
      "ii, iii and iv",
      "i, ii and iii"
    ],
    "correctOption": 3,
    "explanation": "The supplied answer includes produced, displayed and accurately translated output, but not data merely sent into the computer.",
    "courseAnswer": "i, ii and iii",
    "technicalNote": "This item follows the wording presented in the shared assessment. Exact legal application should be checked against the applicable statute and evidential context.",
    "accuracyStatus": "course-specific",
    "sourceRefs": [
      "Candidate-shared assessment, Q20"
    ],
    "difficulty": "hard",
    "tags": [
      "computer-output",
      "law"
    ]
  },
  {
    "id": "shared-q21",
    "sourceType": "candidate-shared",
    "topic": 7,
    "prompt": "What is the best action when a forensic tool is not functioning properly?",
    "options": [
      "Send it for repair without marking it",
      "Throw it away",
      "Label it FAULTY, isolate it and send it for repair",
      "Sell it"
    ],
    "correctOption": 2,
    "explanation": "Faulty equipment should be clearly identified and removed from operational use.",
    "courseAnswer": "Label it FAULTY, isolate it and send it for repair",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q21"
    ],
    "difficulty": "medium",
    "tags": [
      "quality",
      "faulty-equipment"
    ]
  },
  {
    "id": "shared-q22",
    "sourceType": "candidate-shared",
    "topic": 5,
    "prompt": "Why should people be moved away from computers and power supplies during a raid?",
    "options": [
      "To prevent changes to data",
      "All listed reasons",
      "To prevent someone switching off a computer",
      "To make scene control easier"
    ],
    "correctOption": 1,
    "explanation": "Scene control helps prevent alteration, shutdown and interference.",
    "courseAnswer": "All listed reasons",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q22"
    ],
    "difficulty": "medium",
    "tags": [
      "scene-control",
      "preservation"
    ]
  },
  {
    "id": "shared-q23",
    "sourceType": "candidate-shared",
    "topic": 2,
    "prompt": "A memory card contains deleted documents. Is recovery potentially possible?",
    "options": [
      "No, deletion always destroys every bit immediately",
      "Yes, if data has not been overwritten or otherwise made unrecoverable",
      "Only if the card is brand new",
      "Only if the documents were printed"
    ],
    "correctOption": 1,
    "explanation": "Deletion often removes references rather than immediately erasing all underlying data, so recovery may be possible.",
    "courseAnswer": "Yes, if data has not been overwritten or otherwise made unrecoverable",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q23"
    ],
    "difficulty": "medium",
    "tags": [
      "deleted-data",
      "recovery"
    ]
  },
  {
    "id": "shared-q24",
    "sourceType": "candidate-shared",
    "topic": 5,
    "prompt": "Which tool or service can help identify where a website is hosted and registration-related administrator information?",
    "options": [
      "WHOIS",
      "EnCase",
      "ipconfig",
      "DFLive"
    ],
    "correctOption": 0,
    "explanation": "WHOIS provides domain-registration and related public information, subject to privacy limitations.",
    "courseAnswer": "WHOIS",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q24"
    ],
    "difficulty": "medium",
    "tags": [
      "OSINT",
      "WHOIS"
    ]
  },
  {
    "id": "shared-q25",
    "sourceType": "candidate-shared",
    "topic": 4,
    "prompt": "Which Windows command displays network configuration such as IP information and, with the appropriate option, MAC information?",
    "options": [
      "DD",
      "ipconfig",
      "netcat",
      "DCFLDD"
    ],
    "correctOption": 1,
    "explanation": "ipconfig displays Windows network configuration; ipconfig /all includes physical-address details.",
    "courseAnswer": "ipconfig",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q25"
    ],
    "difficulty": "medium",
    "tags": [
      "ipconfig",
      "network"
    ]
  },
  {
    "id": "shared-q26",
    "sourceType": "candidate-shared",
    "topic": 3,
    "prompt": "Why is a hash important for digital evidence according to sound forensic practice?",
    "options": [
      "It proves the device works",
      "It proves a product is genuine",
      "All choices",
      "It helps prove evidence integrity in court"
    ],
    "correctOption": 2,
    "explanation": "The supplied candidate assessment marked “All choices” as its expected answer.",
    "courseAnswer": "All choices (supplied assessment key)",
    "technicalNote": "This supplied key is technically unsound. A hash does not prove that a device works or that it is genuine; its defensible forensic purpose is integrity verification.",
    "accuracyStatus": "technical-warning",
    "sourceRefs": [
      "Candidate-shared assessment, Q26"
    ],
    "difficulty": "medium",
    "tags": [
      "hash",
      "integrity"
    ]
  },
  {
    "id": "shared-q27",
    "sourceType": "candidate-shared",
    "topic": 5,
    "prompt": "When may it be reasonable not to seize every digital device at a scene?",
    "options": [
      "When too many devices require selection",
      "When seizure would disrupt the owner business",
      "When evidence is too bulky or impractical to transport",
      "All listed situations"
    ],
    "correctOption": 3,
    "explanation": "Triage or targeted acquisition may be justified when seizure is excessive, disruptive or impractical.",
    "courseAnswer": "All listed situations",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q27"
    ],
    "difficulty": "medium",
    "tags": [
      "triage",
      "seizure"
    ]
  },
  {
    "id": "shared-q28",
    "sourceType": "candidate-shared",
    "topic": 4,
    "prompt": "Which information is NOT normally documented as CCTV-system information?",
    "options": [
      "Overwrite period",
      "Number of connected cameras",
      "IMEI, IMSI and ICCID",
      "CCTV time offset"
    ],
    "correctOption": 2,
    "explanation": "IMEI, IMSI and ICCID are mobile/SIM identifiers rather than CCTV-system details.",
    "courseAnswer": "IMEI, IMSI and ICCID",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q28"
    ],
    "difficulty": "medium",
    "tags": [
      "CCTV",
      "mobile-identifiers"
    ]
  },
  {
    "id": "shared-q29",
    "sourceType": "candidate-shared",
    "topic": 3,
    "prompt": "Which extension is NOT a forensic image-file extension in the course list?",
    "options": [
      ".dd",
      ".doc",
      ".e01",
      ".img"
    ],
    "correctOption": 1,
    "explanation": ".doc is a document format, while DD, E01 and IMG are used as image/acquisition file formats.",
    "courseAnswer": ".doc",
    "technicalNote": "Here “image file” means a forensic disk-image container, not a photographic image format.",
    "accuracyStatus": "course-specific",
    "sourceRefs": [
      "Candidate-shared assessment, Q29"
    ],
    "difficulty": "medium",
    "tags": [
      "file-extension",
      "forensic-image"
    ]
  },
  {
    "id": "shared-q30",
    "sourceType": "candidate-shared",
    "topic": 8,
    "prompt": "Can a document produced by a computer potentially be tendered in court?",
    "options": [
      "No",
      "Yes",
      "Only if handwritten",
      "Only if it has no metadata"
    ],
    "correctOption": 1,
    "explanation": "Computer-produced documents may be tendered subject to the applicable evidential requirements.",
    "courseAnswer": "Yes",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Candidate-shared assessment, Q30"
    ],
    "difficulty": "medium",
    "tags": [
      "court",
      "computer-document"
    ]
  },
  {
    "id": "gen-q001",
    "sourceType": "generated",
    "topic": 1,
    "prompt": "Which statement best defines forensic science?",
    "options": [
      "Application of scientific knowledge to the legal system",
      "Repair of damaged computers",
      "Any police interview",
      "Only fingerprint comparison"
    ],
    "correctOption": 0,
    "explanation": "Forensic science applies scientific principles and methods in a legal context.",
    "courseAnswer": "Application of scientific knowledge to the legal system",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 1, slides 7-8"
    ],
    "difficulty": "medium",
    "tags": [
      "definition"
    ]
  },
  {
    "id": "gen-q002",
    "sourceType": "generated",
    "topic": 1,
    "prompt": "Which is the best definition of digital evidence?",
    "options": [
      "Any spoken rumour",
      "Only printed evidence",
      "Only data found on a hard disk",
      "Information of investigative value stored, received or transmitted by a digital device"
    ],
    "correctOption": 3,
    "explanation": "Digital evidence can exist on many device and service types.",
    "courseAnswer": "Information of investigative value stored, received or transmitted by a digital device",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 1, slides 11-13"
    ],
    "difficulty": "medium",
    "tags": [
      "digital-evidence"
    ]
  },
  {
    "id": "gen-q003",
    "sourceType": "generated",
    "topic": 1,
    "prompt": "Which characteristic makes RAM evidence especially time-sensitive?",
    "options": [
      "It is always encrypted",
      "It is physically large",
      "Volatility",
      "It cannot contain active data"
    ],
    "correctOption": 2,
    "explanation": "Volatile data can disappear when power is removed.",
    "courseAnswer": "Volatility",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 1, slides 13-16",
      "Topic 2, slides 3-6"
    ],
    "difficulty": "medium",
    "tags": [
      "volatility"
    ]
  },
  {
    "id": "gen-q004",
    "sourceType": "generated",
    "topic": 1,
    "prompt": "Which principle asks whether the acquired material relates to the investigation?",
    "options": [
      "Compression",
      "Relevance",
      "Virtualisation",
      "Proficiency"
    ],
    "correctOption": 1,
    "explanation": "Relevant evidence helps address the case objective.",
    "courseAnswer": "Relevance",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 1, slides 16-19"
    ],
    "difficulty": "medium",
    "tags": [
      "principles"
    ]
  },
  {
    "id": "gen-q005",
    "sourceType": "generated",
    "topic": 1,
    "prompt": "Which principle is supported by repeatable and auditable processes?",
    "options": [
      "Reliability",
      "Popularity",
      "Portability",
      "Latency"
    ],
    "correctOption": 0,
    "explanation": "Reliable processes can be reviewed and repeated.",
    "courseAnswer": "Reliability",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 1, slides 16-19"
    ],
    "difficulty": "medium",
    "tags": [
      "principles"
    ]
  },
  {
    "id": "gen-q006",
    "sourceType": "generated",
    "topic": 1,
    "prompt": "Which principle concerns whether enough evidence has been gathered?",
    "options": [
      "Volatility",
      "Encryption",
      "Attribution",
      "Sufficiency"
    ],
    "correctOption": 3,
    "explanation": "Sufficiency asks whether the evidence is adequate for proper investigation.",
    "courseAnswer": "Sufficiency",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 1, slides 16-19"
    ],
    "difficulty": "medium",
    "tags": [
      "principles"
    ]
  },
  {
    "id": "gen-q007",
    "sourceType": "generated",
    "topic": 1,
    "prompt": "Which principle concerns suitability for use in court?",
    "options": [
      "Virtualisation",
      "Compression",
      "Admissibility",
      "Availability"
    ],
    "correctOption": 2,
    "explanation": "Admissibility addresses whether evidence can be accepted under applicable rules.",
    "courseAnswer": "Admissibility",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 1, slides 16-19"
    ],
    "difficulty": "medium",
    "tags": [
      "principles",
      "court"
    ]
  },
  {
    "id": "gen-q008",
    "sourceType": "generated",
    "topic": 1,
    "prompt": "Digital-forensics readiness is mainly what type of activity?",
    "options": [
      "Only post-trial review",
      "Pre-incident preparation",
      "Evidence destruction",
      "A disk format"
    ],
    "correctOption": 1,
    "explanation": "Readiness prepares an organisation before an incident occurs.",
    "courseAnswer": "Pre-incident preparation",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 1, slides 24-28"
    ],
    "difficulty": "medium",
    "tags": [
      "readiness"
    ]
  },
  {
    "id": "gen-q009",
    "sourceType": "generated",
    "topic": 1,
    "prompt": "Which is an objective of digital-forensics readiness?",
    "options": [
      "Minimise investigation cost and business interruption",
      "Guarantee every case wins",
      "Remove the need for documentation",
      "Replace chain of custody"
    ],
    "correctOption": 0,
    "explanation": "Readiness helps evidence collection while reducing cost and disruption.",
    "courseAnswer": "Minimise investigation cost and business interruption",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 1, slides 24-28"
    ],
    "difficulty": "medium",
    "tags": [
      "readiness"
    ]
  },
  {
    "id": "gen-q010",
    "sourceType": "generated",
    "topic": 1,
    "prompt": "Who normally performs detailed laboratory examination of acquired evidence?",
    "options": [
      "Court clerk",
      "Premise owner",
      "First responder only",
      "Forensic analyst"
    ],
    "correctOption": 3,
    "explanation": "The analyst examines and interprets evidence after initial collection.",
    "courseAnswer": "Forensic analyst",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 1, slides 29-32"
    ],
    "difficulty": "medium",
    "tags": [
      "roles"
    ]
  },
  {
    "id": "gen-q011",
    "sourceType": "generated",
    "topic": 1,
    "prompt": "Which role focuses on maintaining quality systems and accreditation?",
    "options": [
      "Suspect",
      "Network user",
      "Quality assurance officer",
      "Photographer only"
    ],
    "correctOption": 2,
    "explanation": "Quality personnel oversee quality controls and accreditation.",
    "courseAnswer": "Quality assurance officer",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 1, slides 29-32"
    ],
    "difficulty": "medium",
    "tags": [
      "roles",
      "quality"
    ]
  },
  {
    "id": "gen-q012",
    "sourceType": "generated",
    "topic": 1,
    "prompt": "Which is a recognised digital-forensics challenge?",
    "options": [
      "Every file has the same timezone",
      "Cross-border evidence and different jurisdictions",
      "All devices use identical formats",
      "Digital evidence is never large"
    ],
    "correctOption": 1,
    "explanation": "Evidence can be stored or transmitted across jurisdictions.",
    "courseAnswer": "Cross-border evidence and different jurisdictions",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 1, slides 32-35"
    ],
    "difficulty": "medium",
    "tags": [
      "challenges"
    ]
  },
  {
    "id": "gen-q013",
    "sourceType": "generated",
    "topic": 1,
    "prompt": "How may AI assist a digital-forensics investigation?",
    "options": [
      "Help search large datasets for faces, objects, voices or patterns",
      "Replace all human judgement",
      "Remove the need for validation",
      "Automatically make evidence admissible"
    ],
    "correctOption": 0,
    "explanation": "AI may assist analysis but does not remove the need for validation and human responsibility.",
    "courseAnswer": "Help search large datasets for faces, objects, voices or patterns",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 1, slides 33-35"
    ],
    "difficulty": "medium",
    "tags": [
      "AI"
    ]
  },
  {
    "id": "gen-q014",
    "sourceType": "generated",
    "topic": 2,
    "prompt": "Which storage is volatile?",
    "options": [
      "RAM",
      "HDD",
      "SSD",
      "Printed report"
    ],
    "correctOption": 0,
    "explanation": "RAM may lose contents when power is removed.",
    "courseAnswer": "RAM",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 2, slides 3-6"
    ],
    "difficulty": "easy",
    "tags": [
      "RAM"
    ]
  },
  {
    "id": "gen-q015",
    "sourceType": "generated",
    "topic": 2,
    "prompt": "Which is secondary storage?",
    "options": [
      "CPU register only",
      "Keyboard",
      "Monitor",
      "Solid-state drive"
    ],
    "correctOption": 3,
    "explanation": "An SSD is persistent secondary storage.",
    "courseAnswer": "Solid-state drive",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 2, slides 3-8"
    ],
    "difficulty": "medium",
    "tags": [
      "SSD"
    ]
  },
  {
    "id": "gen-q016",
    "sourceType": "generated",
    "topic": 2,
    "prompt": "Which interface is commonly associated with an M.2 SSD in the course?",
    "options": [
      "VGA",
      "PS/2",
      "M.2",
      "RJ11"
    ],
    "correctOption": 2,
    "explanation": "The slides list M.2 as an SSD interface/form factor.",
    "courseAnswer": "M.2",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 2, slides 5-8"
    ],
    "difficulty": "medium",
    "tags": [
      "interface"
    ]
  },
  {
    "id": "gen-q017",
    "sourceType": "generated",
    "topic": 2,
    "prompt": "Which interface is shown for flash drives?",
    "options": [
      "IDE only",
      "USB or Type-C",
      "SCSI only",
      "HDMI only"
    ],
    "correctOption": 1,
    "explanation": "USB and Type-C are shown for flash storage.",
    "courseAnswer": "USB or Type-C",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 2, slides 5-8"
    ],
    "difficulty": "medium",
    "tags": [
      "USB"
    ]
  },
  {
    "id": "gen-q018",
    "sourceType": "generated",
    "topic": 2,
    "prompt": "How many bits form one byte?",
    "options": [
      "8",
      "2",
      "4",
      "16"
    ],
    "correctOption": 0,
    "explanation": "Eight bits form one byte.",
    "courseAnswer": "8",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 2, slides 9-10"
    ],
    "difficulty": "easy",
    "tags": [
      "units"
    ]
  },
  {
    "id": "gen-q019",
    "sourceType": "generated",
    "topic": 2,
    "prompt": "Using the course binary-style conversion, how many bytes are in 1 KB?",
    "options": [
      "100",
      "512",
      "10,000",
      "1,024"
    ],
    "correctOption": 3,
    "explanation": "The course uses 1 KB = 1,024 bytes.",
    "courseAnswer": "1,024",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 2, slides 9-10"
    ],
    "difficulty": "medium",
    "tags": [
      "units"
    ]
  },
  {
    "id": "gen-q020",
    "sourceType": "generated",
    "topic": 2,
    "prompt": "Which compression approach intentionally discards some information?",
    "options": [
      "Lossless compression",
      "Write blocking",
      "Lossy compression",
      "Hashing"
    ],
    "correctOption": 2,
    "explanation": "Lossy compression reduces size by removing information.",
    "courseAnswer": "Lossy compression",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 2, slides 10-12"
    ],
    "difficulty": "medium",
    "tags": [
      "compression"
    ]
  },
  {
    "id": "gen-q021",
    "sourceType": "generated",
    "topic": 2,
    "prompt": "Which compression approach is preferred for preserving evidence data?",
    "options": [
      "Lossy compression",
      "Lossless compression",
      "Screen scaling",
      "File deletion"
    ],
    "correctOption": 1,
    "explanation": "Lossless methods are preferred because they aim to preserve all information.",
    "courseAnswer": "Lossless compression",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 2, slides 10-12"
    ],
    "difficulty": "medium",
    "tags": [
      "compression",
      "preservation"
    ]
  },
  {
    "id": "gen-q022",
    "sourceType": "generated",
    "topic": 2,
    "prompt": "Why can sending an image through a messaging app be problematic for evidence quality?",
    "options": [
      "The app may compress or alter the file",
      "It always creates a forensic image",
      "It automatically records chain of custody",
      "It prevents all metadata changes"
    ],
    "correctOption": 0,
    "explanation": "Messaging platforms may recompress media and change quality or metadata.",
    "courseAnswer": "The app may compress or alter the file",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 2, slides 10-12"
    ],
    "difficulty": "medium",
    "tags": [
      "compression",
      "messaging"
    ]
  },
  {
    "id": "gen-q023",
    "sourceType": "generated",
    "topic": 2,
    "prompt": "What does virtualisation allow?",
    "options": [
      "RAM to become permanent",
      "A hash to decrypt files",
      "Every device to share one serial number",
      "Multiple virtual operating systems on one physical host"
    ],
    "correctOption": 3,
    "explanation": "Virtualisation separates multiple virtual systems on a physical machine.",
    "courseAnswer": "Multiple virtual operating systems on one physical host",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 2, slides 13-14"
    ],
    "difficulty": "medium",
    "tags": [
      "virtualisation"
    ]
  },
  {
    "id": "gen-q024",
    "sourceType": "generated",
    "topic": 2,
    "prompt": "Where may cloud data physically reside?",
    "options": [
      "Only inside the user keyboard",
      "Only in RAM",
      "Remote data centres",
      "Only on a printed form"
    ],
    "correctOption": 2,
    "explanation": "Cloud services commonly store data in remote infrastructure.",
    "courseAnswer": "Remote data centres",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 2, slides 13-15"
    ],
    "difficulty": "medium",
    "tags": [
      "cloud"
    ]
  },
  {
    "id": "gen-q025",
    "sourceType": "generated",
    "topic": 2,
    "prompt": "In a P2P investigation, which distinction may be important?",
    "options": [
      "Whether the monitor is widescreen",
      "Whether a peer was only downloading or also providing/uploading",
      "Whether the mouse is wireless",
      "Whether a paper form is signed"
    ],
    "correctOption": 1,
    "explanation": "P2P roles affect how a user participated in sharing.",
    "courseAnswer": "Whether a peer was only downloading or also providing/uploading",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 2, slides 14-15"
    ],
    "difficulty": "medium",
    "tags": [
      "P2P"
    ]
  },
  {
    "id": "gen-q026",
    "sourceType": "generated",
    "topic": 2,
    "prompt": "A drone may store evidence in which locations?",
    "options": [
      "Internal storage, SD card or external storage",
      "Only the propeller",
      "Only the remote-control battery",
      "Only a paper manual"
    ],
    "correctOption": 0,
    "explanation": "Drone data can exist in multiple local storage components.",
    "courseAnswer": "Internal storage, SD card or external storage",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 2, slides 15-16"
    ],
    "difficulty": "medium",
    "tags": [
      "drone"
    ]
  },
  {
    "id": "gen-q027",
    "sourceType": "generated",
    "topic": 3,
    "prompt": "What is a forensic image?",
    "options": [
      "An exact bit-by-bit copy stored in an image-file format",
      "A screenshot of a desktop",
      "A photograph of a hard disk",
      "A list of filenames only"
    ],
    "correctOption": 0,
    "explanation": "A forensic image copies addressable data into a forensic image container.",
    "courseAnswer": "An exact bit-by-bit copy stored in an image-file format",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 3, slides 3-5"
    ],
    "difficulty": "medium",
    "tags": [
      "image"
    ]
  },
  {
    "id": "gen-q028",
    "sourceType": "generated",
    "topic": 3,
    "prompt": "What is a clone?",
    "options": [
      "A compressed PDF report",
      "A hash list only",
      "A screenshot of file properties",
      "An exact bit-by-bit copy written to another storage device"
    ],
    "correctOption": 3,
    "explanation": "A clone duplicates the source directly onto another device.",
    "courseAnswer": "An exact bit-by-bit copy written to another storage device",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 3, slides 3-5"
    ],
    "difficulty": "medium",
    "tags": [
      "clone"
    ]
  },
  {
    "id": "gen-q029",
    "sourceType": "generated",
    "topic": 3,
    "prompt": "Which extension is shown as a forensic image format?",
    "options": [
      ".pptx",
      ".mp3",
      ".E01",
      ".html"
    ],
    "correctOption": 2,
    "explanation": "E01 is a common forensic evidence-file format shown in the course.",
    "courseAnswer": ".E01",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 3, slides 3-5"
    ],
    "difficulty": "medium",
    "tags": [
      "E01"
    ]
  },
  {
    "id": "gen-q030",
    "sourceType": "generated",
    "topic": 3,
    "prompt": "What is the primary forensic purpose of a hash value?",
    "options": [
      "Increase storage capacity",
      "Verify data integrity",
      "Identify the owner by name",
      "Prevent all network access"
    ],
    "correctOption": 1,
    "explanation": "Matching hashes support the conclusion that content has not changed.",
    "courseAnswer": "Verify data integrity",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 3, slides 6-7"
    ],
    "difficulty": "medium",
    "tags": [
      "hash"
    ]
  },
  {
    "id": "gen-q031",
    "sourceType": "generated",
    "topic": 3,
    "prompt": "Which algorithm is shown as a hashing example in the course?",
    "options": [
      "SHA-256",
      "AES only",
      "RSA only",
      "ZIP"
    ],
    "correctOption": 0,
    "explanation": "SHA-256 is one of the hash examples.",
    "courseAnswer": "SHA-256",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 3, slides 6-7"
    ],
    "difficulty": "medium",
    "tags": [
      "hash"
    ]
  },
  {
    "id": "gen-q032",
    "sourceType": "generated",
    "topic": 3,
    "prompt": "What is a sector?",
    "options": [
      "A group of witnesses",
      "A court stage",
      "A network password",
      "A storage unit addressed on a device"
    ],
    "correctOption": 3,
    "explanation": "Sectors are low-level storage units.",
    "courseAnswer": "A storage unit addressed on a device",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 3, slides 7-8"
    ],
    "difficulty": "medium",
    "tags": [
      "sector"
    ]
  },
  {
    "id": "gen-q033",
    "sourceType": "generated",
    "topic": 3,
    "prompt": "What is a cluster?",
    "options": [
      "A hash algorithm",
      "A court document",
      "A group of sectors allocated by a filesystem",
      "A type of email header"
    ],
    "correctOption": 2,
    "explanation": "A filesystem allocates data in clusters made of sectors.",
    "courseAnswer": "A group of sectors allocated by a filesystem",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 3, slides 8-9"
    ],
    "difficulty": "medium",
    "tags": [
      "cluster"
    ]
  },
  {
    "id": "gen-q034",
    "sourceType": "generated",
    "topic": 3,
    "prompt": "What may slack space contain?",
    "options": [
      "Only the current filename",
      "Residual or hidden data in unused allocated space",
      "Only the device serial number",
      "No data under any circumstances"
    ],
    "correctOption": 1,
    "explanation": "Unused bytes in an allocated cluster may contain remnants.",
    "courseAnswer": "Residual or hidden data in unused allocated space",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 3, slides 9-10"
    ],
    "difficulty": "medium",
    "tags": [
      "slack-space"
    ]
  },
  {
    "id": "gen-q035",
    "sourceType": "generated",
    "topic": 3,
    "prompt": "Which is an example of metadata?",
    "options": [
      "File author and created time",
      "The physical weight of the laptop",
      "The room wall colour",
      "The judge name only"
    ],
    "correctOption": 0,
    "explanation": "Metadata describes properties of data.",
    "courseAnswer": "File author and created time",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 3, slides 10-11"
    ],
    "difficulty": "medium",
    "tags": [
      "metadata"
    ]
  },
  {
    "id": "gen-q036",
    "sourceType": "generated",
    "topic": 3,
    "prompt": "A hardware write blocker is placed between which items?",
    "options": [
      "Witness and court",
      "Router and Internet provider only",
      "Camera and evidence label",
      "Source evidence and the forensic workstation"
    ],
    "correctOption": 3,
    "explanation": "It mediates access so the source can be read without writes.",
    "courseAnswer": "Source evidence and the forensic workstation",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 3, slides 11-12"
    ],
    "difficulty": "medium",
    "tags": [
      "write-blocker"
    ]
  },
  {
    "id": "gen-q037",
    "sourceType": "generated",
    "topic": 3,
    "prompt": "Which methodology stage gathers case details before collection?",
    "options": [
      "Presentation",
      "Sentencing",
      "Identification",
      "Compression"
    ],
    "correctOption": 2,
    "explanation": "Identification builds the plan and scope.",
    "courseAnswer": "Identification",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 3, slides 13-15"
    ],
    "difficulty": "medium",
    "tags": [
      "methodology"
    ]
  },
  {
    "id": "gen-q038",
    "sourceType": "generated",
    "topic": 3,
    "prompt": "Which methodology stage communicates findings through a report or demonstration?",
    "options": [
      "Collection",
      "Presentation",
      "Preservation only",
      "Formatting"
    ],
    "correctOption": 1,
    "explanation": "Presentation explains results in an understandable, verifiable form.",
    "courseAnswer": "Presentation",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 3, slides 17-19"
    ],
    "difficulty": "medium",
    "tags": [
      "presentation"
    ]
  },
  {
    "id": "gen-q039",
    "sourceType": "generated",
    "topic": 3,
    "prompt": "Which requirement applies throughout the entire forensic process?",
    "options": [
      "Preservation of evidence integrity and chain of custody",
      "Changing filenames for convenience",
      "Rebooting every device",
      "Analysing only the original"
    ],
    "correctOption": 0,
    "explanation": "Preservation is continuous from collection to return.",
    "courseAnswer": "Preservation of evidence integrity and chain of custody",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 3, slides 13-20"
    ],
    "difficulty": "medium",
    "tags": [
      "preservation"
    ]
  },
  {
    "id": "gen-q040",
    "sourceType": "generated",
    "topic": 4,
    "prompt": "Which artefact may show files recently opened by a user?",
    "options": [
      "Most Recently Used records",
      "Evidence seal",
      "Camera serial sticker",
      "Court subpoena"
    ],
    "correctOption": 0,
    "explanation": "MRU records can identify recent files, folders or applications.",
    "courseAnswer": "Most Recently Used records",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 4, slides 3-8"
    ],
    "difficulty": "medium",
    "tags": [
      "MRU"
    ]
  },
  {
    "id": "gen-q041",
    "sourceType": "generated",
    "topic": 4,
    "prompt": "What can a Windows shortcut/LNK artefact help indicate?",
    "options": [
      "A hash was decrypted",
      "A CCTV camera was calibrated",
      "A witness was sworn in",
      "A file was accessed from a particular path or removable device"
    ],
    "correctOption": 3,
    "explanation": "Shortcut artefacts can preserve paths and access context.",
    "courseAnswer": "A file was accessed from a particular path or removable device",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 4, slides 3-8"
    ],
    "difficulty": "medium",
    "tags": [
      "LNK"
    ]
  },
  {
    "id": "gen-q042",
    "sourceType": "generated",
    "topic": 4,
    "prompt": "Which identifier is associated with a mobile handset?",
    "options": [
      "SSID",
      "SHA-1",
      "IMEI",
      "E01"
    ],
    "correctOption": 2,
    "explanation": "IMEI identifies a mobile equipment device.",
    "courseAnswer": "IMEI",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 4, slides 9-16"
    ],
    "difficulty": "medium",
    "tags": [
      "IMEI"
    ]
  },
  {
    "id": "gen-q043",
    "sourceType": "generated",
    "topic": 4,
    "prompt": "Which identifier is associated with a SIM card?",
    "options": [
      "MAC address of the router only",
      "ICCID",
      "File hash",
      "CCTV channel"
    ],
    "correctOption": 1,
    "explanation": "ICCID identifies the SIM card.",
    "courseAnswer": "ICCID",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 4, slides 9-16"
    ],
    "difficulty": "medium",
    "tags": [
      "ICCID"
    ]
  },
  {
    "id": "gen-q044",
    "sourceType": "generated",
    "topic": 4,
    "prompt": "Which item may be found in mobile internal memory?",
    "options": [
      "Instant-messaging data",
      "Only the printed warranty",
      "Only the battery model",
      "No application data"
    ],
    "correctOption": 0,
    "explanation": "Internal memory may contain calls, messages, apps and media.",
    "courseAnswer": "Instant-messaging data",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 4, slides 9-16"
    ],
    "difficulty": "medium",
    "tags": [
      "mobile"
    ]
  },
  {
    "id": "gen-q045",
    "sourceType": "generated",
    "topic": 4,
    "prompt": "What should be examined for detailed email-routing information?",
    "options": [
      "Only the subject line",
      "Only the contact name",
      "Only the screen brightness",
      "Full email header"
    ],
    "correctOption": 3,
    "explanation": "Headers contain technical delivery and routing fields.",
    "courseAnswer": "Full email header",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 4, slides 17-20",
      "Lecturer transcript, 0:03-1:43"
    ],
    "difficulty": "medium",
    "tags": [
      "email-header"
    ]
  },
  {
    "id": "gen-q046",
    "sourceType": "generated",
    "topic": 4,
    "prompt": "Which browser artefact may store a local copy of webpage content?",
    "options": [
      "Chain-of-custody form",
      "Evidence bag",
      "Cache",
      "SIM tray"
    ],
    "correctOption": 2,
    "explanation": "Browser cache can retain page resources and content.",
    "courseAnswer": "Cache",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 4, slides 20-25"
    ],
    "difficulty": "medium",
    "tags": [
      "browser-cache"
    ]
  },
  {
    "id": "gen-q047",
    "sourceType": "generated",
    "topic": 4,
    "prompt": "What does SSID identify?",
    "options": [
      "Mobile equipment identity",
      "Wireless network name",
      "SIM subscriber identity",
      "Hash algorithm"
    ],
    "correctOption": 1,
    "explanation": "SSID is the name broadcast or configured for a wireless network.",
    "courseAnswer": "Wireless network name",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 4, slides 22-25"
    ],
    "difficulty": "medium",
    "tags": [
      "SSID"
    ]
  },
  {
    "id": "gen-q048",
    "sourceType": "generated",
    "topic": 4,
    "prompt": "Which information should be recorded from a wireless access point for correlation?",
    "options": [
      "MAC address, SSID and security features",
      "Only the wall colour",
      "Only the keyboard model",
      "Only the paper case number"
    ],
    "correctOption": 0,
    "explanation": "AP identifiers help link devices to the scene network.",
    "courseAnswer": "MAC address, SSID and security features",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 4, slides 22-25",
      "Lecturer transcript, 2:59-3:38"
    ],
    "difficulty": "medium",
    "tags": [
      "access-point",
      "correlation"
    ]
  },
  {
    "id": "gen-q049",
    "sourceType": "generated",
    "topic": 4,
    "prompt": "Which evidence source is most likely to contain database and application logs?",
    "options": [
      "Mouse pad",
      "Evidence bag",
      "Printed sketch",
      "Server"
    ],
    "correctOption": 3,
    "explanation": "Servers commonly host databases, websites and logs.",
    "courseAnswer": "Server",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 4, slides 24-27"
    ],
    "difficulty": "medium",
    "tags": [
      "server"
    ]
  },
  {
    "id": "gen-q050",
    "sourceType": "generated",
    "topic": 4,
    "prompt": "Which is a common challenge in video evidence?",
    "options": [
      "Every camera stores perfect audio",
      "All timestamps are automatically correct",
      "Poor quality or unsuitable camera angle",
      "Video cannot be copied"
    ],
    "correctOption": 2,
    "explanation": "Video quality and angle can limit identification.",
    "courseAnswer": "Poor quality or unsuitable camera angle",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 4, slides 27-32"
    ],
    "difficulty": "medium",
    "tags": [
      "video"
    ]
  },
  {
    "id": "gen-q051",
    "sourceType": "generated",
    "topic": 4,
    "prompt": "Which image information may reveal where a photograph was taken?",
    "options": [
      "The evidence bag number alone",
      "GPS-related metadata when present",
      "A write-blocker model",
      "A court stage"
    ],
    "correctOption": 1,
    "explanation": "Some image metadata includes GPS coordinates.",
    "courseAnswer": "GPS-related metadata when present",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 4, slides 32-36"
    ],
    "difficulty": "medium",
    "tags": [
      "image-metadata"
    ]
  },
  {
    "id": "gen-q052",
    "sourceType": "generated",
    "topic": 4,
    "prompt": "Why create a data-movement map?",
    "options": [
      "To identify all devices, networks, providers and servers that may hold evidence",
      "To replace the case objective",
      "To format every disk",
      "To avoid documentation"
    ],
    "correctOption": 0,
    "explanation": "Data may exist at several points between sender and recipient.",
    "courseAnswer": "To identify all devices, networks, providers and servers that may hold evidence",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 4, slides 39-41"
    ],
    "difficulty": "medium",
    "tags": [
      "data-movement"
    ]
  },
  {
    "id": "gen-q053",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "Which best describes the First Responder role?",
    "options": [
      "Initial identification, documentation, preservation and collection of digital evidence",
      "Making the final court decision",
      "Repairing all seized devices",
      "Writing the suspect confession"
    ],
    "correctOption": 0,
    "explanation": "The DFFR handles the initial scene and evidence process.",
    "courseAnswer": "Initial identification, documentation, preservation and collection of digital evidence",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slides 3-5"
    ],
    "difficulty": "medium",
    "tags": [
      "DFFR"
    ]
  },
  {
    "id": "gen-q054",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "Which sequence is the Topic 5 collection workflow?",
    "options": [
      "Analyse, Delete, Present, Reboot",
      "Collect, Transport, Prepare, Conduct",
      "Transport, Prepare, Analyse, Delete",
      "Prepare, Conduct, Collect, Transport"
    ],
    "correctOption": 3,
    "explanation": "The slides organise Phase 2 into four ordered stages.",
    "courseAnswer": "Prepare, Conduct, Collect, Transport",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slides 10-37"
    ],
    "difficulty": "medium",
    "tags": [
      "workflow"
    ]
  },
  {
    "id": "gen-q055",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "What does the “W” in WHERE help identify during 5W1H?",
    "options": [
      "Only the evidence colour",
      "Only the investigator rank",
      "Crime-scene location and possible cross-border issue",
      "Only the hash algorithm"
    ],
    "correctOption": 2,
    "explanation": "Location affects authority, logistics and jurisdiction.",
    "courseAnswer": "Crime-scene location and possible cross-border issue",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slides 6-9"
    ],
    "difficulty": "medium",
    "tags": [
      "5W1H"
    ]
  },
  {
    "id": "gen-q056",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "Which item belongs in the preparation stage?",
    "options": [
      "Begin deleting irrelevant files",
      "Synchronise equipment time",
      "Ask the suspect to change passwords",
      "Leave labels at the office"
    ],
    "correctOption": 1,
    "explanation": "Synchronised time supports accurate chronology.",
    "courseAnswer": "Synchronise equipment time",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slides 10-14"
    ],
    "difficulty": "medium",
    "tags": [
      "prepare",
      "time"
    ]
  },
  {
    "id": "gen-q057",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "Which document records actions chronologically at the scene?",
    "options": [
      "Investigation diary or Case Work Note",
      "Only the final court judgment",
      "A warranty card",
      "A blank label"
    ],
    "correctOption": 0,
    "explanation": "Contemporaneous notes capture time, action and observations.",
    "courseAnswer": "Investigation diary or Case Work Note",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slides 10-14"
    ],
    "difficulty": "medium",
    "tags": [
      "case-notes"
    ]
  },
  {
    "id": "gen-q058",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "What is a correct scene-control action?",
    "options": [
      "Allow everyone to continue using computers",
      "Disconnect every cable without documenting",
      "Access every nearby wireless network",
      "Move people away from devices and power sockets"
    ],
    "correctOption": 3,
    "explanation": "Scene control prevents alteration or shutdown.",
    "courseAnswer": "Move people away from devices and power sockets",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slides 15-20"
    ],
    "difficulty": "medium",
    "tags": [
      "scene-control"
    ]
  },
  {
    "id": "gen-q059",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "Why identify the technical person at the premise?",
    "options": [
      "To let the person take evidence home",
      "To avoid documenting the scene",
      "To obtain system context, credentials and infrastructure information within authority",
      "To replace the investigator"
    ],
    "correctOption": 2,
    "explanation": "Technical staff may explain systems and access details.",
    "courseAnswer": "To obtain system context, credentials and infrastructure information within authority",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slides 15-20"
    ],
    "difficulty": "medium",
    "tags": [
      "interview"
    ]
  },
  {
    "id": "gen-q060",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "Which photograph should be taken before moving a device?",
    "options": [
      "Only the empty table afterward",
      "Its original position and condition in the scene",
      "Only the investigator identity card",
      "No photograph is needed"
    ],
    "correctOption": 1,
    "explanation": "Initial photographs preserve scene context.",
    "courseAnswer": "Its original position and condition in the scene",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slides 20-28"
    ],
    "difficulty": "medium",
    "tags": [
      "photography"
    ]
  },
  {
    "id": "gen-q061",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "What should an evidence label contain?",
    "options": [
      "A unique identifier linked to the case records",
      "Only a generic word such as device",
      "The suspect password in plain view",
      "No case reference"
    ],
    "correctOption": 0,
    "explanation": "Unique labels distinguish exhibits and support chain of custody.",
    "courseAnswer": "A unique identifier linked to the case records",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slides 23-31"
    ],
    "difficulty": "medium",
    "tags": [
      "label"
    ]
  },
  {
    "id": "gen-q062",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "Why label seized cables and connections?",
    "options": [
      "To increase network speed",
      "To change the device MAC address",
      "To avoid photographs",
      "To support later reconstruction of the setup"
    ],
    "correctOption": 3,
    "explanation": "Connection labels help recreate the original configuration.",
    "courseAnswer": "To support later reconstruction of the setup",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slides 25-31"
    ],
    "difficulty": "medium",
    "tags": [
      "cables"
    ]
  },
  {
    "id": "gen-q063",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "Which transport practice protects evidence accountability?",
    "options": [
      "Leave it overnight in an unlocked vehicle",
      "Remove all labels",
      "Keep evidence attended and record each transfer",
      "Let any person carry it without records"
    ],
    "correctOption": 2,
    "explanation": "Evidence must remain secure and every transfer documented.",
    "courseAnswer": "Keep evidence attended and record each transfer",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slides 31-37"
    ],
    "difficulty": "medium",
    "tags": [
      "transport",
      "chain-of-custody"
    ]
  },
  {
    "id": "gen-q064",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "When may triage be particularly useful?",
    "options": [
      "Only after evidence has been returned",
      "When many devices exist or full seizure would disrupt business",
      "When there is no case objective",
      "To avoid documenting any action"
    ],
    "correctOption": 1,
    "explanation": "Triage helps select relevant evidence when full seizure is impractical.",
    "courseAnswer": "When many devices exist or full seizure would disrupt business",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slide 38"
    ],
    "difficulty": "medium",
    "tags": [
      "triage"
    ]
  },
  {
    "id": "gen-q065",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "What must be recorded before browsing files during triage?",
    "options": [
      "Date and time",
      "Only the wallpaper",
      "Only the mouse brand",
      "Nothing"
    ],
    "correctOption": 0,
    "explanation": "Triage can alter artefacts, so chronology must be recorded.",
    "courseAnswer": "Date and time",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slide 38"
    ],
    "difficulty": "medium",
    "tags": [
      "triage",
      "time"
    ]
  },
  {
    "id": "gen-q066",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "What should a responder avoid during triage?",
    "options": [
      "Taking contemporaneous notes",
      "Recording device identifiers",
      "Photographing the screen",
      "Editing or resaving files"
    ],
    "correctOption": 3,
    "explanation": "Editing changes evidence and metadata.",
    "courseAnswer": "Editing or resaving files",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slide 38"
    ],
    "difficulty": "medium",
    "tags": [
      "triage",
      "integrity"
    ]
  },
  {
    "id": "gen-q067",
    "sourceType": "generated",
    "topic": 5,
    "prompt": "What should the analyst receive from the First Responder?",
    "options": [
      "Only a blank USB",
      "Only the suspect name",
      "Clear case objective, background and scene information",
      "No notes or screenshots"
    ],
    "correctOption": 2,
    "explanation": "Context supports focused and defensible analysis.",
    "courseAnswer": "Clear case objective, background and scene information",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 5, slide 39"
    ],
    "difficulty": "medium",
    "tags": [
      "analysis-support"
    ]
  },
  {
    "id": "gen-q068",
    "sourceType": "generated",
    "topic": 6,
    "prompt": "What is data acquisition?",
    "options": [
      "Deleting the source drive",
      "Writing a witness statement only",
      "Creating a forensic copy or image from electronic storage",
      "Repairing a damaged keyboard"
    ],
    "correctOption": 2,
    "explanation": "Acquisition copies data for preservation and analysis.",
    "courseAnswer": "Creating a forensic copy or image from electronic storage",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 6, slides 2-4"
    ],
    "difficulty": "medium",
    "tags": [
      "acquisition"
    ]
  },
  {
    "id": "gen-q069",
    "sourceType": "generated",
    "topic": 6,
    "prompt": "Which is a hardware imaging device shown in the course?",
    "options": [
      "WHOIS",
      "Tableau",
      "ipconfig",
      "Microsoft Word"
    ],
    "correctOption": 1,
    "explanation": "Tableau is listed among dedicated acquisition hardware.",
    "courseAnswer": "Tableau",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 6, slides 5-8"
    ],
    "difficulty": "medium",
    "tags": [
      "hardware-imager"
    ]
  },
  {
    "id": "gen-q070",
    "sourceType": "generated",
    "topic": 6,
    "prompt": "Which is a software acquisition tool shown in the course?",
    "options": [
      "FTK Imager",
      "Evidence seal",
      "CCTV camera",
      "Subpoena"
    ],
    "correctOption": 0,
    "explanation": "FTK Imager can create forensic images and memory dumps.",
    "courseAnswer": "FTK Imager",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 6, slides 8-13"
    ],
    "difficulty": "medium",
    "tags": [
      "FTK"
    ]
  },
  {
    "id": "gen-q071",
    "sourceType": "generated",
    "topic": 6,
    "prompt": "Which method is generally faster for disk acquisition in the course comparison?",
    "options": [
      "Manual note-taking",
      "Email forwarding",
      "Court testimony",
      "Dedicated hardware imaging"
    ],
    "correctOption": 3,
    "explanation": "Dedicated acquisition hardware is presented as generally faster.",
    "courseAnswer": "Dedicated hardware imaging",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 6, slides 5-9"
    ],
    "difficulty": "medium",
    "tags": [
      "hardware-imaging"
    ]
  },
  {
    "id": "gen-q072",
    "sourceType": "generated",
    "topic": 6,
    "prompt": "Before imaging a Windows storage device, what should be used to protect the source?",
    "options": [
      "Web browser",
      "Printer",
      "Write blocker",
      "Microphone"
    ],
    "correctOption": 2,
    "explanation": "A write blocker prevents accidental writes.",
    "courseAnswer": "Write blocker",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 6, slides 9-13"
    ],
    "difficulty": "medium",
    "tags": [
      "write-blocker"
    ]
  },
  {
    "id": "gen-q073",
    "sourceType": "generated",
    "topic": 6,
    "prompt": "Which command-line tool is a traditional bit-stream copy utility?",
    "options": [
      "WHOIS",
      "DD",
      "ipconfig",
      "ping only"
    ],
    "correctOption": 1,
    "explanation": "DD is commonly used to copy raw data.",
    "courseAnswer": "DD",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 6, slides 9-13"
    ],
    "difficulty": "medium",
    "tags": [
      "DD"
    ]
  },
  {
    "id": "gen-q074",
    "sourceType": "generated",
    "topic": 6,
    "prompt": "Which DCFLDD feature is emphasised by the course assessment?",
    "options": [
      "Hash generation during acquisition",
      "Automatic court admission",
      "Automatic suspect identification",
      "Wireless-password recovery"
    ],
    "correctOption": 0,
    "explanation": "DCFLDD adds forensic-oriented features including hashing.",
    "courseAnswer": "Hash generation during acquisition",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 6, slides 9-13"
    ],
    "difficulty": "medium",
    "tags": [
      "DCFLDD"
    ]
  },
  {
    "id": "gen-q075",
    "sourceType": "generated",
    "topic": 6,
    "prompt": "Why must memory acquisition occur before a reboot?",
    "options": [
      "Rebooting changes the case number",
      "Rebooting makes the monitor larger",
      "Rebooting creates a chain-of-custody form",
      "Rebooting can destroy volatile RAM contents"
    ],
    "correctOption": 3,
    "explanation": "RAM contents may be lost or changed.",
    "courseAnswer": "Rebooting can destroy volatile RAM contents",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 6, slides 14-18"
    ],
    "difficulty": "medium",
    "tags": [
      "memory"
    ]
  },
  {
    "id": "gen-q076",
    "sourceType": "generated",
    "topic": 6,
    "prompt": "Which tool is shown for Linux memory acquisition?",
    "options": [
      "WHOIS",
      "EnCase dongle only",
      "LiME",
      "IP camera"
    ],
    "correctOption": 2,
    "explanation": "LiME is a Linux memory-acquisition tool shown in the slides.",
    "courseAnswer": "LiME",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 6, slides 14-18"
    ],
    "difficulty": "medium",
    "tags": [
      "LiME"
    ]
  },
  {
    "id": "gen-q077",
    "sourceType": "generated",
    "topic": 6,
    "prompt": "What may be found in a memory image?",
    "options": [
      "Only the device serial sticker",
      "Running processes, network connections or credentials",
      "Only deleted paper documents",
      "Only a scene sketch"
    ],
    "correctOption": 1,
    "explanation": "RAM captures active system state.",
    "courseAnswer": "Running processes, network connections or credentials",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 6, slides 14-18"
    ],
    "difficulty": "medium",
    "tags": [
      "memory-image"
    ]
  },
  {
    "id": "gen-q078",
    "sourceType": "generated",
    "topic": 6,
    "prompt": "When is live server acquisition especially useful?",
    "options": [
      "When shutting down a critical or encrypted system would lose access or disrupt services",
      "When no authority exists",
      "When the server contains no relevant data",
      "Only after formatting the server"
    ],
    "correctOption": 0,
    "explanation": "Live acquisition can preserve accessible state and reduce disruption.",
    "courseAnswer": "When shutting down a critical or encrypted system would lose access or disrupt services",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 6, slides 19-23"
    ],
    "difficulty": "medium",
    "tags": [
      "server",
      "live-acquisition"
    ]
  },
  {
    "id": "gen-q079",
    "sourceType": "generated",
    "topic": 6,
    "prompt": "Which service may support authorised remote server acquisition in the course examples?",
    "options": [
      "A paper evidence label",
      "A monitor stand",
      "A camera flash",
      "SSH"
    ],
    "correctOption": 3,
    "explanation": "SSH can provide remote command access when authorised.",
    "courseAnswer": "SSH",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 6, slides 19-23",
      "Lecturer transcript, 4:24-4:48"
    ],
    "difficulty": "medium",
    "tags": [
      "SSH"
    ]
  },
  {
    "id": "gen-q080",
    "sourceType": "generated",
    "topic": 6,
    "prompt": "What should be verified after remotely transferring acquired server data?",
    "options": [
      "Only screen brightness",
      "Only keyboard layout",
      "Hash values",
      "Only room temperature"
    ],
    "correctOption": 2,
    "explanation": "Hash verification helps confirm transfer integrity.",
    "courseAnswer": "Hash values",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 6, slides 19-23"
    ],
    "difficulty": "medium",
    "tags": [
      "server",
      "hash"
    ]
  },
  {
    "id": "gen-q081",
    "sourceType": "generated",
    "topic": 7,
    "prompt": "Which list contains the five quality-management areas?",
    "options": [
      "RAM, ROM, CPU, mouse and keyboard",
      "Civil, criminal, appeal, sentence and fine",
      "Personnel, service contract, equipment, method and evidence",
      "Image, clone, sector, cluster and slack"
    ],
    "correctOption": 2,
    "explanation": "These five areas structure the Topic 7 controls.",
    "courseAnswer": "Personnel, service contract, equipment, method and evidence",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 7, slides 4-15"
    ],
    "difficulty": "medium",
    "tags": [
      "quality-areas"
    ]
  },
  {
    "id": "gen-q082",
    "sourceType": "generated",
    "topic": 7,
    "prompt": "What does personnel competency require?",
    "options": [
      "Any person may operate tools",
      "Appropriate training, testing and mentoring",
      "No continuing learning",
      "Only ownership of a laptop"
    ],
    "correctOption": 1,
    "explanation": "Competency must be established and maintained.",
    "courseAnswer": "Appropriate training, testing and mentoring",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 7, slides 5-7"
    ],
    "difficulty": "medium",
    "tags": [
      "competency"
    ]
  },
  {
    "id": "gen-q083",
    "sourceType": "generated",
    "topic": 7,
    "prompt": "What is the purpose of proficiency testing?",
    "options": [
      "Check that personnel can continue to perform required work correctly",
      "Increase file size",
      "Replace training permanently",
      "Change evidence hashes"
    ],
    "correctOption": 0,
    "explanation": "Proficiency tests provide evidence of ongoing capability.",
    "courseAnswer": "Check that personnel can continue to perform required work correctly",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 7, slides 5-7"
    ],
    "difficulty": "medium",
    "tags": [
      "proficiency"
    ]
  },
  {
    "id": "gen-q084",
    "sourceType": "generated",
    "topic": 7,
    "prompt": "What should a service request clarify?",
    "options": [
      "Only the room number",
      "Only the tool colour",
      "Nothing until after the case",
      "Case objective and requester expectations"
    ],
    "correctOption": 3,
    "explanation": "Clear scope prevents misunderstanding and inappropriate work.",
    "courseAnswer": "Case objective and requester expectations",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 7, slides 7-9"
    ],
    "difficulty": "medium",
    "tags": [
      "service-request"
    ]
  },
  {
    "id": "gen-q085",
    "sourceType": "generated",
    "topic": 7,
    "prompt": "Who should operate forensic equipment?",
    "options": [
      "Any bystander",
      "Only the suspect",
      "Trained and authorised personnel",
      "Any person with a USB drive"
    ],
    "correctOption": 2,
    "explanation": "Controlled operation supports reliable results.",
    "courseAnswer": "Trained and authorised personnel",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 7, slides 9-11"
    ],
    "difficulty": "medium",
    "tags": [
      "equipment"
    ]
  },
  {
    "id": "gen-q086",
    "sourceType": "generated",
    "topic": 7,
    "prompt": "What should happen before a new open-source forensic tool is used in a real case?",
    "options": [
      "It should be trusted without testing",
      "It should be tested and validated for the intended use",
      "It should be hidden from the report",
      "It should modify the original evidence first"
    ],
    "correctOption": 1,
    "explanation": "Testing helps establish tool behaviour and limitations.",
    "courseAnswer": "It should be tested and validated for the intended use",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 7, slides 9-12"
    ],
    "difficulty": "medium",
    "tags": [
      "validation"
    ]
  },
  {
    "id": "gen-q087",
    "sourceType": "generated",
    "topic": 7,
    "prompt": "What is the quality objective for a collection method?",
    "options": [
      "Collect maximum relevant data with the least change",
      "Collect minimum data with maximum change",
      "Always analyse the original",
      "Avoid recording tools and time"
    ],
    "correctOption": 0,
    "explanation": "Methods should preserve evidence while obtaining what is needed.",
    "courseAnswer": "Collect maximum relevant data with the least change",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 7, slides 11-13"
    ],
    "difficulty": "medium",
    "tags": [
      "method"
    ]
  },
  {
    "id": "gen-q088",
    "sourceType": "generated",
    "topic": 7,
    "prompt": "What makes an evidence seal useful?",
    "options": [
      "It increases drive capacity",
      "It changes the hash",
      "It replaces a label",
      "It reveals attempted unauthorised access"
    ],
    "correctOption": 3,
    "explanation": "Tamper-evident sealing protects accountability.",
    "courseAnswer": "It reveals attempted unauthorised access",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 7, slides 13-15"
    ],
    "difficulty": "medium",
    "tags": [
      "seal"
    ]
  },
  {
    "id": "gen-q089",
    "sourceType": "generated",
    "topic": 7,
    "prompt": "Which hazard should evidence be protected from during storage and transport?",
    "options": [
      "Only sunlight at noon",
      "Only paper dust",
      "Water, fire and electromagnetic sources",
      "No hazards exist"
    ],
    "correctOption": 2,
    "explanation": "Physical and environmental hazards can damage evidence.",
    "courseAnswer": "Water, fire and electromagnetic sources",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 7, slides 13-16"
    ],
    "difficulty": "medium",
    "tags": [
      "hazards"
    ]
  },
  {
    "id": "gen-q090",
    "sourceType": "generated",
    "topic": 7,
    "prompt": "What record must remain unbroken from seizure to return?",
    "options": [
      "Browser cache",
      "Chain of custody",
      "File slack",
      "Court transcript only"
    ],
    "correctOption": 1,
    "explanation": "Every movement and handler must be recorded.",
    "courseAnswer": "Chain of custody",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 7, slides 13-16"
    ],
    "difficulty": "medium",
    "tags": [
      "chain-of-custody"
    ]
  },
  {
    "id": "gen-q091",
    "sourceType": "generated",
    "topic": 8,
    "prompt": "What is the standard of proof in a criminal case?",
    "options": [
      "Balance of probabilities",
      "Beyond reasonable doubt",
      "Any suspicion",
      "No evidence required"
    ],
    "correctOption": 1,
    "explanation": "Criminal cases use the higher standard of beyond reasonable doubt.",
    "courseAnswer": "Beyond reasonable doubt",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 8, slides 3-5"
    ],
    "difficulty": "medium",
    "tags": [
      "criminal"
    ]
  },
  {
    "id": "gen-q092",
    "sourceType": "generated",
    "topic": 8,
    "prompt": "What is the standard of proof in a civil case?",
    "options": [
      "Balance of probabilities",
      "Beyond reasonable doubt",
      "Absolute certainty",
      "No evidence required"
    ],
    "correctOption": 0,
    "explanation": "Civil cases generally use balance of probabilities.",
    "courseAnswer": "Balance of probabilities",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 8, slides 3-5"
    ],
    "difficulty": "medium",
    "tags": [
      "civil"
    ]
  },
  {
    "id": "gen-q093",
    "sourceType": "generated",
    "topic": 8,
    "prompt": "Who normally bears the burden in the criminal example shown?",
    "options": [
      "Plaintiff",
      "Court clerk",
      "First responder",
      "Prosecutor"
    ],
    "correctOption": 3,
    "explanation": "The prosecutor presents the criminal case.",
    "courseAnswer": "Prosecutor",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 8, slides 3-5"
    ],
    "difficulty": "medium",
    "tags": [
      "criminal"
    ]
  },
  {
    "id": "gen-q094",
    "sourceType": "generated",
    "topic": 8,
    "prompt": "What is the purpose of examination-in-chief?",
    "options": [
      "Challenge every answer from the opposing side",
      "Acquire RAM",
      "Allow the calling party to present the witness evidence",
      "Seal evidence bags"
    ],
    "correctOption": 2,
    "explanation": "It introduces the witness account and evidence.",
    "courseAnswer": "Allow the calling party to present the witness evidence",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 8, slides 6-8"
    ],
    "difficulty": "medium",
    "tags": [
      "examination-in-chief"
    ]
  },
  {
    "id": "gen-q095",
    "sourceType": "generated",
    "topic": 8,
    "prompt": "What is the main purpose of cross-examination?",
    "options": [
      "Create a forensic image",
      "Challenge evidence and expose weaknesses or inconsistencies",
      "Package evidence",
      "Write the service request"
    ],
    "correctOption": 1,
    "explanation": "The opposing side tests reliability and credibility.",
    "courseAnswer": "Challenge evidence and expose weaknesses or inconsistencies",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 8, slides 6-8"
    ],
    "difficulty": "medium",
    "tags": [
      "cross-examination"
    ]
  },
  {
    "id": "gen-q096",
    "sourceType": "generated",
    "topic": 8,
    "prompt": "What is re-examination used for?",
    "options": [
      "Clarify matters raised during cross-examination",
      "Introduce an unrelated new case",
      "Delete previous testimony",
      "Acquire a hard disk"
    ],
    "correctOption": 0,
    "explanation": "Re-examination addresses issues arising from cross-examination.",
    "courseAnswer": "Clarify matters raised during cross-examination",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 8, slides 6-8"
    ],
    "difficulty": "medium",
    "tags": [
      "re-examination"
    ]
  },
  {
    "id": "gen-q097",
    "sourceType": "generated",
    "topic": 8,
    "prompt": "Which three areas should a digital-forensics witness be prepared to explain?",
    "options": [
      "Mouse, keyboard and monitor",
      "RAM, ROM and CPU",
      "Civil, criminal and family",
      "Personnel, evidence and process"
    ],
    "correctOption": 3,
    "explanation": "These areas establish competency, integrity and compliance.",
    "courseAnswer": "Personnel, evidence and process",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 8, slides 9-11"
    ],
    "difficulty": "medium",
    "tags": [
      "testimony"
    ]
  },
  {
    "id": "gen-q098",
    "sourceType": "generated",
    "topic": 8,
    "prompt": "Which evidence question may be asked in court?",
    "options": [
      "What colour is the courtroom carpet?",
      "Which unrelated software is most popular?",
      "Who had access to the exhibit and how was it stored?",
      "What is the suspect favourite food?"
    ],
    "correctOption": 2,
    "explanation": "Access and storage relate to integrity and chain of custody.",
    "courseAnswer": "Who had access to the exhibit and how was it stored?",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 8, slides 9-11"
    ],
    "difficulty": "medium",
    "tags": [
      "court",
      "evidence"
    ]
  },
  {
    "id": "gen-q099",
    "sourceType": "generated",
    "topic": 8,
    "prompt": "How should a technical witness speak?",
    "options": [
      "Only in unexplained jargon",
      "Clearly, slowly and in language a layperson can understand",
      "As quickly as possible",
      "By guessing when unsure"
    ],
    "correctOption": 1,
    "explanation": "Clear communication helps the court understand the evidence.",
    "courseAnswer": "Clearly, slowly and in language a layperson can understand",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 8, slides 12-13"
    ],
    "difficulty": "medium",
    "tags": [
      "etiquette"
    ]
  },
  {
    "id": "gen-q100",
    "sourceType": "generated",
    "topic": 8,
    "prompt": "What should a witness do when unsure of an answer?",
    "options": [
      "State the limitation honestly rather than guess",
      "Invent a likely answer",
      "Argue with the judge",
      "Change the question"
    ],
    "correctOption": 0,
    "explanation": "Impartial testimony requires honesty about uncertainty.",
    "courseAnswer": "State the limitation honestly rather than guess",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 8, slides 12-13"
    ],
    "difficulty": "medium",
    "tags": [
      "etiquette"
    ]
  },
  {
    "id": "gen-q101",
    "sourceType": "generated",
    "topic": 9,
    "prompt": "What is the suspected offence in the FiRE Challenge scenario?",
    "options": [
      "Providing illegal gaming programs without paying copyright licence",
      "Stealing a physical vehicle",
      "Creating a legal software licence",
      "Only failing to update antivirus"
    ],
    "correctOption": 0,
    "explanation": "The cyber cafe owner is suspected of copyright-related illegal software activity.",
    "courseAnswer": "Providing illegal gaming programs without paying copyright licence",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 9, slide 3"
    ],
    "difficulty": "medium",
    "tags": [
      "scenario"
    ]
  },
  {
    "id": "gen-q102",
    "sourceType": "generated",
    "topic": 9,
    "prompt": "How is the FiRE Challenge completed?",
    "options": [
      "Individually without documentation",
      "Only through an essay",
      "Without photographs",
      "As a team using the instructor-provided forms"
    ],
    "correctOption": 3,
    "explanation": "The instructions require teamwork and use of the provided forms.",
    "courseAnswer": "As a team using the instructor-provided forms",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 9, slide 2"
    ],
    "difficulty": "medium",
    "tags": [
      "instructions"
    ]
  },
  {
    "id": "gen-q103",
    "sourceType": "generated",
    "topic": 9,
    "prompt": "What wireless item must be identified at the premise?",
    "options": [
      "Only the monitor cable",
      "Only the printer paper",
      "The wireless connection or access point",
      "Only a court document"
    ],
    "correctOption": 2,
    "explanation": "The task begins with identifying the wireless network.",
    "courseAnswer": "The wireless connection or access point",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 9, slide 4"
    ],
    "difficulty": "medium",
    "tags": [
      "wireless"
    ]
  },
  {
    "id": "gen-q104",
    "sourceType": "generated",
    "topic": 9,
    "prompt": "From whom should authorised wireless credentials be obtained when required?",
    "options": [
      "Any nearby customer",
      "System administrator or authorised responsible person",
      "An unrelated website",
      "A random social-media user"
    ],
    "correctOption": 1,
    "explanation": "Access should be obtained through an authorised source.",
    "courseAnswer": "System administrator or authorised responsible person",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 9, slide 4"
    ],
    "difficulty": "medium",
    "tags": [
      "credentials"
    ]
  },
  {
    "id": "gen-q105",
    "sourceType": "generated",
    "topic": 9,
    "prompt": "Which network identifier must be verified and photographed?",
    "options": [
      "MAC address",
      "Document author name only",
      "Court file number only",
      "RAM size only"
    ],
    "correctOption": 0,
    "explanation": "The challenge specifically requires MAC-address verification and photography.",
    "courseAnswer": "MAC address",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 9, slide 4"
    ],
    "difficulty": "medium",
    "tags": [
      "MAC"
    ]
  },
  {
    "id": "gen-q106",
    "sourceType": "generated",
    "topic": 9,
    "prompt": "Which details should be recorded for a suspected evidence device?",
    "options": [
      "Only its colour",
      "Only the desk number",
      "Only the investigator name",
      "Manufacturer, model and serial number"
    ],
    "correctOption": 3,
    "explanation": "Identifying details distinguish the exhibit.",
    "courseAnswer": "Manufacturer, model and serial number",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 9, slide 5"
    ],
    "difficulty": "medium",
    "tags": [
      "identifiers"
    ]
  },
  {
    "id": "gen-q107",
    "sourceType": "generated",
    "topic": 9,
    "prompt": "What should be captured from an active desktop?",
    "options": [
      "Only the wallpaper",
      "Only the mouse pointer",
      "Active applications and relevant IP/MAC information",
      "Nothing until shutdown"
    ],
    "correctOption": 2,
    "explanation": "The challenge requires screen capture of active applications and network details.",
    "courseAnswer": "Active applications and relevant IP/MAC information",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 9, slide 5"
    ],
    "difficulty": "medium",
    "tags": [
      "desktop"
    ]
  },
  {
    "id": "gen-q108",
    "sourceType": "generated",
    "topic": 9,
    "prompt": "Why take an overall photograph before close-ups?",
    "options": [
      "To avoid recording identifiers",
      "To show the evidence in its scene context",
      "To replace the sketch plan",
      "To change the evidence position"
    ],
    "correctOption": 1,
    "explanation": "Overall views show location and relationships.",
    "courseAnswer": "To show the evidence in its scene context",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 9, slide 5",
      "Topic 5, evidence photography"
    ],
    "difficulty": "medium",
    "tags": [
      "photography"
    ]
  },
  {
    "id": "gen-q109",
    "sourceType": "generated",
    "topic": 9,
    "prompt": "What should the sketch plan show?",
    "options": [
      "Premise layout and the location of evidence",
      "Only the suspect name",
      "Only the wireless password",
      "Only hash values"
    ],
    "correctOption": 0,
    "explanation": "A sketch supports reconstruction of where evidence was found.",
    "courseAnswer": "Premise layout and the location of evidence",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 9, slide 5"
    ],
    "difficulty": "medium",
    "tags": [
      "sketch"
    ]
  },
  {
    "id": "gen-q110",
    "sourceType": "generated",
    "topic": 9,
    "prompt": "What is the safest summary of the FiRE Challenge workflow?",
    "options": [
      "Delete, reboot, edit and guess",
      "Ignore the network and forms",
      "Analyse originals without notes",
      "Observe, record, photograph, label and correlate"
    ],
    "correctOption": 3,
    "explanation": "The challenge tests disciplined scene documentation and correlation.",
    "courseAnswer": "Observe, record, photograph, label and correlate",
    "technicalNote": "",
    "accuracyStatus": "verified",
    "sourceRefs": [
      "Topic 9, slides 4-5"
    ],
    "difficulty": "medium",
    "tags": [
      "workflow"
    ]
  }
]);
