export const CONTENT_AUDIT_DATE = '21 July 2026';

export const ACCURACY_STATUSES = Object.freeze([
  'verified',
  'course-specific',
  'ambiguous',
  'malformed',
  'technical-warning'
]);

export const STATUS_INFO = Object.freeze({
  verified: { label: 'Verified', description: 'Directly and unambiguously supported by the uploaded course material.' },
  'course-specific': { label: 'Course-specific', description: 'Expected in this course, but simplified, legacy or dependent on course wording.' },
  ambiguous: { label: 'Ambiguous', description: 'More than one option can reasonably fit; the supplied expected answer is shown separately.' },
  malformed: { label: 'Malformed', description: 'The shared question or answer configuration is defective.' },
  'technical-warning': { label: 'Technical warning', description: 'The supplied key conflicts with sound digital-forensics practice.' }
});

export const SOURCES = Object.freeze([
  { id: 't1', title: 'Topic 1 - Cyber Forensic in Malaysia Landscape', type: 'Primary course slides' },
  { id: 't2', title: 'Topic 2 - Basic of Storage', type: 'Primary course slides' },
  { id: 't3', title: 'Topic 3 - Terminology and Methodology', type: 'Primary course slides' },
  { id: 't4', title: 'Topic 4 - Potential Data Retrieve from Digital Evidence', type: 'Primary course slides' },
  { id: 't5', title: 'Topic 5 - Digital Forensics First Responder SOP', type: 'Primary course slides' },
  { id: 't6', title: 'Topic 6 - Data Acquisition', type: 'Primary course slides' },
  { id: 't7', title: 'Topic 7 - Quality Management for First Responder', type: 'Primary course slides' },
  { id: 't8', title: 'Topic 8 - Presenting Evidence in Court', type: 'Primary course slides' },
  { id: 't9', title: 'Topic 9 - FiRE Challenge', type: 'Primary course slides' },
  { id: 'transcript', title: 'CDFFR lecturer briefing transcript', type: 'Lecturer briefing' },
  { id: 'shared-p1', title: 'Candidate-shared 30-question assessment review', type: 'Unofficial practice material' },
  { id: 'shared-p2', title: 'Candidate-shared Paper 2 Set 03 photograph', type: 'Unofficial practice material' }
]);

export const ACCURACY_POLICY = Object.freeze([
  'Course slides are the primary source of truth.',
  'Lecturer briefing is used for practical emphasis and clarification.',
  'Candidate-shared material is labelled unofficial and is not presented as a leaked or guaranteed exam.',
  'Technically questionable supplied keys display both the course/expected answer and a technical accuracy note.',
  'The two 70-question sets are curated certification practice sets, not a confirmed official exam paper.'
]);
