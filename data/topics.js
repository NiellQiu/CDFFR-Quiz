export const TOPICS = Object.freeze([
  {
    id: 1,
    title: 'Cyber Forensics in Malaysia Landscape',
    summary: 'Foundations of digital forensics, digital evidence, forensic readiness, common categories, people and challenges.',
    examPatterns: ['Definitions and principles', 'Role matching', 'Readiness versus post-incident forensics', 'Evidence characteristics'],
    doNotConfuse: ['Digital evidence with every physical document', 'First responder with forensic analyst', 'Readiness with post-incident analysis'],
    sections: [
      {
        heading: 'Digital forensics and digital evidence',
        points: [
          'Forensic science applies scientific knowledge to the legal system.',
          'Digital forensics uses scientifically derived and proven methods to preserve, collect, validate, identify, analyse, interpret, document and present digital evidence.',
          'Digital evidence is information of investigative value that is stored, received or transmitted by a digital device.'
        ],
        sourceRefs: ['Topic 1, slides 7-13']
      },
      {
        heading: 'Evidence characteristics and principles',
        points: [
          'Digital evidence can be fragile, volatile, latent and distributed across jurisdictions.',
          'The course emphasises relevance, reliability, sufficiency and admissibility.',
          'Digital evidence may be key evidence, supporting evidence or a lead to further investigation.'
        ],
        sourceRefs: ['Topic 1, slides 13-19']
      },
      {
        heading: 'Categories and readiness',
        points: [
          'Categories include computer, mobile, image, video, audio, malware, database, cloud, biometric, social network, gaming, cryptocurrency and IoT forensics.',
          'Digital-forensics readiness is pre-incident preparation that helps collect evidence quickly with minimal cost and business interruption.',
          'Readiness aims to maximise the use of digital evidence and improve information security.'
        ],
        sourceRefs: ['Topic 1, slides 20-30']
      },
      {
        heading: 'People and challenges',
        points: [
          'A first responder identifies, preserves and collects evidence at the scene; a forensic analyst performs detailed analysis.',
          'Other roles include lab director, technical assistant, quality assurance and research personnel.',
          'Challenges include cross-border evidence, large data volumes, anti-forensics, attribution, scattered evidence and competency.'
        ],
        sourceRefs: ['Topic 1, slides 29-35']
      }
    ]
  },
  {
    id: 2,
    title: 'Basic of Data Storage',
    summary: 'How computers store data, storage media and interfaces, data units, compression and modern storage technologies.',
    examPatterns: ['RAM versus disk', 'Storage interfaces', 'Data-size conversions', 'Lossy versus lossless compression'],
    doNotConfuse: ['RAM with persistent storage', 'USB interface with file format', 'Lossy with lossless compression'],
    sections: [
      {
        heading: 'Primary and secondary storage',
        points: [
          'RAM temporarily holds active data and is volatile; its contents can be lost when power is removed.',
          'ROM stores device or manufacturer information.',
          'Secondary storage includes HDD, SSD, flash drives and other persistent media.'
        ],
        sourceRefs: ['Topic 2, slides 3-6']
      },
      {
        heading: 'Storage media and interfaces',
        points: [
          'HDD interfaces shown include SATA, SCSI and IDE.',
          'SSD interfaces shown include SATA and M.2.',
          'Flash-drive interfaces shown include USB and Type-C.',
          'Interface knowledge helps select adapters, write blockers and acquisition methods.'
        ],
        sourceRefs: ['Topic 2, slides 5-8']
      },
      {
        heading: 'Data representation and compression',
        points: [
          'A bit is 0 or 1; eight bits form one byte.',
          'The course uses binary-style units: 1 KB = 1,024 bytes and each larger unit is 1,024 of the previous unit.',
          'Lossy compression discards some information; lossless compression aims to preserve all information.',
          'Lossless compression is preferred when preserving evidential data.'
        ],
        sourceRefs: ['Topic 2, slides 9-12']
      },
      {
        heading: 'Modern storage technology',
        points: [
          'Virtualisation allows multiple virtual systems to run on one physical host.',
          'Cloud data may be stored in remote data centres and accessed through the Internet.',
          'P2P systems share storage, bandwidth or processing between peers.',
          'Evidence may also exist in GPS, IoT/wearables, cryptocurrency wallets, blockchain records and drones.'
        ],
        sourceRefs: ['Topic 2, slides 13-16']
      }
    ]
  },
  {
    id: 3,
    title: 'Terminology and Methodology',
    summary: 'Core forensic terms and the five-part digital-forensics methodology.',
    examPatterns: ['Image versus clone', 'Hash and integrity', 'Write blocker', 'Methodology order'],
    doNotConfuse: ['Image file with ordinary picture file', 'Hash with encryption', 'Write blocker with imaging software'],
    sections: [
      {
        heading: 'Image and clone',
        points: [
          'A forensic image is an exact bit-by-bit copy stored in an image-file format such as DD or E01.',
          'A clone is an exact bit-by-bit copy made directly to another storage device in the same general form as the source.',
          'Both aim to duplicate data, but an image is stored as forensic image files while a clone is written to another device.'
        ],
        sourceRefs: ['Topic 3, slides 3-5']
      },
      {
        heading: 'Hash, sector, cluster and slack',
        points: [
          'A hash is a mathematical fingerprint used to verify integrity of a file or drive.',
          'A sector is a storage unit addressed on the device; the course example uses 512 bytes.',
          'A cluster is a group of sectors allocated by a filesystem.',
          'Slack space is unused space inside an allocated cluster and may contain previous data.'
        ],
        sourceRefs: ['Topic 3, slides 6-10']
      },
      {
        heading: 'Metadata and write blocker',
        points: [
          'Metadata is data about data, such as author, file size and created or modified time.',
          'A write blocker allows reading from evidence while preventing writes to it.',
          'Write blockers support preservation of the original evidence during acquisition.'
        ],
        sourceRefs: ['Topic 3, slides 10-12']
      },
      {
        heading: 'Forensic methodology',
        points: [
          'Identification gathers case details, locations, people, IP/MAC addresses and required resources.',
          'Collection identifies and acquires evidence while documenting decisions and chain of custody.',
          'Analysis extracts, examines and reconstructs potential evidence, normally using a forensic copy.',
          'Presentation communicates results clearly and verifiably.',
          'Preservation protects integrity and chain of custody throughout all stages.'
        ],
        sourceRefs: ['Topic 3, slides 13-20']
      }
    ]
  },
  {
    id: 4,
    title: 'Potential Data Retrieved from Digital Evidence',
    summary: 'Potential artefacts from computers, mobile devices, email, web, servers, video, images and audio, plus data movement.',
    examPatterns: ['Match evidence source to artefact', 'IP/MAC correlation', 'Email header', 'Mobile identifiers'],
    doNotConfuse: ['IMEI with MAC address', 'ICCID/IMSI with CCTV details', 'Visible email body with full email header'],
    sections: [
      {
        heading: 'Computer and mobile evidence',
        points: [
          'Computers may contain user profiles, documents, installed programs, USB history, recent files, Wi-Fi connections and system activity.',
          'Mobile internal memory may contain calls, messages, contacts, apps, browser data, media and credentials.',
          'SIM cards may contain call/message/contact information and identifiers such as ICCID and IMSI.',
          'Messaging-app VoIP calls may not appear in the ordinary phone call history.'
        ],
        sourceRefs: ['Topic 4, slides 3-16']
      },
      {
        heading: 'Email, Internet and web evidence',
        points: [
          'Email evidence may include sender, receiver, date/time, content, attachments and header information.',
          'Email headers may contain routing, timestamp and IP-related technical information.',
          'Browser artefacts may include URLs, history, cache, last access, visit timestamps, user profile and page content.',
          'A router or access point may provide SSID, MAC address and security information.'
        ],
        sourceRefs: ['Topic 4, slides 17-25', 'Lecturer transcript, 0:03-3:38']
      },
      {
        heading: 'Server, video, image and audio evidence',
        points: [
          'Servers may contain files, databases, webpages and logs.',
          'Video evidence may include channel, date/time, audio and sometimes GPS data; it may be enhanced or stabilised.',
          'Image analysis may include authentication, enhancement, comparison and metadata extraction.',
          'Audio analysis may include metadata, speaker comparison, enhancement and noise reduction.'
        ],
        sourceRefs: ['Topic 4, slides 24-38', 'Lecturer transcript, 4:03-5:17']
      },
      {
        heading: 'Data movement and correlation',
        points: [
          'A data-movement map identifies potential evidence on sender devices, networks, providers, servers and recipient devices.',
          'IP address, MAC address, account ID, timestamp, ICCID and IMSI may be correlated.',
          'The lecturer emphasised correlating a phone or computer with the wireless access point at the scene.'
        ],
        sourceRefs: ['Topic 4, slides 39-41', 'Lecturer transcript, 2:59-3:38']
      }
    ]
  },
  {
    id: 5,
    title: 'Digital Forensics First Responder SOP',
    summary: 'The complete first-responder workflow: identification, preparation, scene conduct, collection, transport, triage and support for analysis.',
    examPatterns: ['Prepare-Conduct-Collect-Transport', '5W1H', 'Scene control', 'Device-specific documentation'],
    doNotConfuse: ['Triage with full laboratory analysis', 'Collection with analysis', 'Seizure list with chain of custody'],
    sections: [
      {
        heading: 'DFFR definition and roles',
        points: [
          'A DFFR is an authorised, trained and qualified person who first responds to a scene involving digital evidence.',
          'Core roles are to identify the scene and evidence, preserve, tag, transport and maintain integrity.',
          'Detailed forensic analysis and analysis reporting normally belong to the forensic analyst, not the first responder.'
        ],
        sourceRefs: ['Topic 5, slides 3-5']
      },
      {
        heading: 'Identification and preliminary information',
        points: [
          'Gather preliminary information before the raid and document it.',
          'Use 5W1H: what, who, where, when and how.',
          'Plan resources and strategy, identify the location and arrive early to preserve evidence.',
          'OSINT such as WHOIS may help identify website hosting or administrator information.'
        ],
        sourceRefs: ['Topic 5, slides 6-9']
      },
      {
        heading: 'Prepare, conduct, collect and transport',
        points: [
          'Prepare: brief the team, prepare documents/equipment and synchronise time.',
          'Conduct: secure the premise, identify people and evidence, move people away from devices and power, document the scene and interview relevant persons.',
          'Collect: label uniquely, photograph, record make/model/serial and collect according to evidence type.',
          'Transport: package, seal, complete seizure/custody records, keep evidence attended and protect it from hazards.'
        ],
        sourceRefs: ['Topic 5, slides 10-37']
      },
      {
        heading: 'Triage and analysis support',
        points: [
          'Pre-analysis or triage helps decide which devices are relevant when seizure is impractical, disruptive or excessive.',
          'Triage may create artefacts, so record date/time and every action; do not edit or resave files.',
          'Analysis extracts, examines and reconstructs data according to the case objective.',
          'Scene notes, screenshots, IP/MAC addresses and device details support later analysis.'
        ],
        sourceRefs: ['Topic 5, slides 38-39']
      }
    ]
  },
  {
    id: 6,
    title: 'Data Acquisition',
    summary: 'Forensic acquisition of storage media, volatile memory and servers using hardware or software approaches.',
    examPatterns: ['Hardware versus software imaging', 'DD versus DCFLDD', 'Memory acquisition', 'Remote server imaging'],
    doNotConfuse: ['Memory image with disk image', 'Netcat with write blocker', 'Acquisition tool with evidence container format'],
    sections: [
      {
        heading: 'Storage-media acquisition',
        points: [
          'Data acquisition creates a forensic image from storage such as hard disks, thumb drives and removable media.',
          'Hardware devices shown include Ninja, Samurai, Voom and Tableau.',
          'Software tools shown include FTK Imager, EnCase, DD, DCFLDD and MacQuisition.',
          'Windows storage is commonly connected through a write blocker before imaging.'
        ],
        sourceRefs: ['Topic 6, slides 2-13']
      },
      {
        heading: 'DD and DCFLDD',
        points: [
          'Both can perform bit-stream acquisition in Linux-style environments.',
          'The course distinguishes DCFLDD by its forensic-oriented features, including hash generation during acquisition.',
          'Hash values should be verified and documented after acquisition.'
        ],
        sourceRefs: ['Topic 6, slides 9-13', 'Candidate-shared assessment, Q9']
      },
      {
        heading: 'Memory acquisition',
        points: [
          'RAM contains volatile live data that may include passwords, malware, processes and network information.',
          'Acquire memory while the machine is running and do not reboot first.',
          'The course shows LiME for Linux, FTK Imager for Windows and MacQuisition for macOS.',
          'Hash and document the memory dump.'
        ],
        sourceRefs: ['Topic 6, slides 14-18']
      },
      {
        heading: 'Server acquisition',
        points: [
          'Production servers may be acquired remotely or live when physical seizure would cause disruption.',
          'Administrator credentials, TCP/IP information and SSH/FTP services may be required.',
          'The lecturer emphasised targeted acquisition of relevant folders, databases or logs rather than automatically taking the entire server.',
          'Confirm hashes after transfer.'
        ],
        sourceRefs: ['Topic 6, slides 19-23', 'Lecturer transcript, 4:03-5:17']
      }
    ]
  },
  {
    id: 7,
    title: 'Quality Management for First Responder',
    summary: 'Quality controls for personnel, service contracts, equipment, methods and evidence.',
    examPatterns: ['Five quality areas', 'Faulty equipment', 'Validated methods', 'Evidence seals'],
    doNotConfuse: ['Calibration/testing with case analysis', 'Service contract with chain of custody', 'Equipment label with evidence label'],
    sections: [
      {
        heading: 'Why quality management matters',
        points: [
          'Guidelines help make work systematic, results reliable and evidence admissible.',
          'The slides reference ISO/IEC 27037, CyberSecurity Malaysia SOP, CDFIPM and SWGDE guidance.',
          'Quality reduces avoidable challenges in court.'
        ],
        sourceRefs: ['Topic 7, slides 2-5']
      },
      {
        heading: 'Personnel and service contract',
        points: [
          'Personnel controls include competency, proficiency testing, continuing professional education and work-life balance.',
          'A service contract or request should clearly document the case objective and requester expectations.',
          'Completion may be confirmed through sign-off after delivery.'
        ],
        sourceRefs: ['Topic 7, slides 5-9']
      },
      {
        heading: 'Equipment and method',
        points: [
          'Only trained and authorised personnel should operate forensic equipment.',
          'New tools and open-source applications should be tested before real case use.',
          'Faulty equipment must be isolated, labelled FAULTY and sent for repair.',
          'A method should collect maximum relevant data with the least change and be fully documented.'
        ],
        sourceRefs: ['Topic 7, slides 9-13']
      },
      {
        heading: 'Evidence controls',
        points: [
          'Use a unique label that remains with the evidence throughout its lifetime.',
          'Use a seal that reveals unauthorised access and record initials/date as required.',
          'Never leave evidence unattended and protect it from electromagnetic sources, water and fire.',
          'Maintain an unbroken chain of custody.'
        ],
        sourceRefs: ['Topic 7, slides 13-16']
      }
    ]
  },
  {
    id: 8,
    title: 'Presenting Evidence in Court',
    summary: 'Criminal and civil cases, stages of witness examination, testimony areas and court etiquette.',
    examPatterns: ['Criminal versus civil', 'Court decides relevance', 'Examination stages', 'Personnel-evidence-process'],
    doNotConfuse: ['Cross-examination with re-examination', 'Balance of probabilities with beyond reasonable doubt', 'Witness opinion with court decision'],
    sections: [
      {
        heading: 'Criminal and civil cases',
        points: [
          'Criminal cases determine whether criminal law was broken; the standard is beyond reasonable doubt and the prosecutor bears the burden.',
          'Civil cases enforce rights; the standard is balance of probabilities and the plaintiff bears the burden.',
          'A document produced by a computer can be tendered in court subject to applicable evidential requirements.'
        ],
        sourceRefs: ['Topic 8, slides 3-5', 'Candidate-shared assessment, Q30']
      },
      {
        heading: 'Stages of testimony',
        points: [
          'Examination-in-chief allows the calling party to obtain the witness evidence, often through open questions.',
          'Cross-examination challenges the evidence and looks for weaknesses or inconsistency.',
          'Re-examination clarifies issues raised during cross-examination.'
        ],
        sourceRefs: ['Topic 8, slides 6-8']
      },
      {
        heading: 'What the witness must explain',
        points: [
          'Personnel: training, competency, certification and experience.',
          'Evidence: identification, collection, labelling, storage, access and chain of custody.',
          'Process: SOP, method and tools followed during collection and handling.',
          'The court decides whether testimony is relevant and accepted as evidence.'
        ],
        sourceRefs: ['Topic 8, slides 9-11', 'Candidate-shared assessment, Q1']
      },
      {
        heading: 'Court etiquette',
        points: [
          'Attend when summoned, be punctual and dress formally.',
          'Use simple language, speak slowly and remain factual and impartial.',
          'Do not guess; stay within your knowledge and explain uncertainty honestly.'
        ],
        sourceRefs: ['Topic 8, slides 12-13']
      }
    ]
  },
  {
    id: 9,
    title: 'FiRE Challenge',
    summary: 'A team practical involving a suspected cyber cafe, wireless network identification, evidence recording, photography and scene sketching.',
    examPatterns: ['Wireless/AP details', 'Device identifiers', 'Photographic record', 'Sketch plan'],
    doNotConfuse: ['SSID with MAC address', 'Screen capture with evidence photograph', 'System administrator credentials with unauthorised access'],
    sections: [
      {
        heading: 'Scenario and instructions',
        points: [
          'A cyber cafe owner is suspected of providing illegal gaming programs without copyright licences.',
          'The activity is completed as a team and all tasks and instructor-provided forms must be completed.',
          'The responder must act within authority and document every action.'
        ],
        sourceRefs: ['Topic 9, slides 2-3']
      },
      {
        heading: 'Wireless tasks',
        points: [
          'Identify the wireless connection and authorised password source.',
          'Verify and photograph the wireless MAC address.',
          'Record SSID, security features, make/model and serial number where available.'
        ],
        sourceRefs: ['Topic 9, slide 4', 'Lecturer transcript, 2:59-3:38']
      },
      {
        heading: 'Evidence tasks',
        points: [
          'Identify related evidence and record manufacturer, model, serial number and other identifiers.',
          'Capture active desktop applications and IP/MAC addresses where relevant.',
          'Photograph the evidence and create a sketch plan showing evidence locations.'
        ],
        sourceRefs: ['Topic 9, slide 5']
      }
    ]
  }
]);
