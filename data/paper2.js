export const PAPER2_SCENARIO = Object.freeze({
  title: 'Candidate-shared Paper 2 - Set 03',
  disclaimer: 'Unofficial candidate-shared practice scenario. Names, platforms, tools and tasks may differ in another sitting.',
  facts: [
    'A data-breach case was reported and a team was deployed to the target premise.',
    'Suspect: Brandon Kim. Victim: Alex Chong.',
    'WhatsApp was used, but the mobile phone was not available at the scene.',
    'Facebook was allegedly used to lure potential victims.',
    'A running virtual machine on the desktop PC was used to store breached data.',
    'A USB drive was provided as destination storage.',
    'The candidate exam ID is used as the case number.'
  ]
});

export const PAPER2_SECTIONS = Object.freeze([
  {
    id: 'scene',
    number: 1,
    title: 'Crime Scene Processing',
    summary: 'Document the assigned table and draw a clear sketch showing each item of digital evidence.',
    deliverables: ['Crime-scene sketch plan', 'Photograph of the completed sketch', 'Initial scene and arrival notes'],
    steps: ['Record arrival date and time.', 'Observe before touching anything.', 'Assign or note exhibit identifiers.', 'Draw the entrance/table/device layout and evidence positions.', 'Photograph the sketch and relevant scene views.'],
    photos: ['Overall scene', 'Mid-range relationship views', 'Close-up identifiers', 'Completed sketch'],
    caseNotes: ['Arrival time', 'Persons present', 'Initial condition', 'Evidence location', 'Every action in chronological order'],
    folderSuggestion: 'Q1_Crime_Scene/Sketch and Q1_Crime_Scene/Photographs',
    mistakes: ['Beginning triage before recording initial time', 'Sketch without labels', 'Only one blurred photograph'],
    sourceRefs: ['Candidate-shared Paper 2 Set 03, Q1', 'Topic 5, scene documentation flow']
  },
  {
    id: 'whatsapp',
    number: 2,
    title: 'Instant Messaging Processing',
    summary: 'Locate and preserve the Brandon Kim and Alex Chong WhatsApp conversation and both user profiles.',
    deliverables: ['Relevant conversation', 'Suspect profile', 'Victim profile', 'Case Work Note entries', 'Organised files saved to USB'],
    steps: ['Photograph important application/account information.', 'Conduct authorised triage to locate the conversation.', 'Verify both user profiles.', 'Preserve the relevant conversation and profile views.', 'Save to clearly named folders on the destination USB.'],
    photos: ['Application/profile screen', 'Conversation identity', 'Relevant messages with date/time', 'Any relevant attachments or links'],
    caseNotes: ['Time triage began', 'Application/account located', 'Users identified', 'Messages preserved', 'Destination path'],
    folderSuggestion: 'Q2_WhatsApp/Conversation, Suspect_Profile and Victim_Profile',
    mistakes: ['Preserving only one profile', 'Missing message timestamps', 'Using vague file names'],
    sourceRefs: ['Candidate-shared Paper 2 Set 03, Q2', 'Topic 4, mobile/instant-messaging evidence']
  },
  {
    id: 'facebook',
    number: 3,
    title: 'Social Media Processing',
    summary: 'Locate the Facebook account and preserve the relevant posting and user profile.',
    deliverables: ['Relevant Facebook post', 'Facebook profile', 'Photographs', 'Organised files saved to USB'],
    steps: ['Conduct authorised triage on the PC.', 'Identify the Facebook account and relevant posting.', 'Record the visible profile/account information.', 'Preserve the post and profile using the approved method.', 'Save with clear folder and file names.'],
    photos: ['Profile identity', 'Relevant posting', 'Post date/time', 'URL or page information where visible'],
    caseNotes: ['Account found', 'Post identified', 'Date/time viewed', 'Preservation method', 'Destination path'],
    folderSuggestion: 'Q3_Facebook/Relevant_Post and User_Profile',
    mistakes: ['Interacting unnecessarily with the account', 'Missing URL/date-time context', 'Saving only a cropped post with no profile link'],
    sourceRefs: ['Candidate-shared Paper 2 Set 03, Q3', 'Topic 5, social-media preservation flow']
  },
  {
    id: 'vm',
    number: 4,
    title: 'PC and Virtual Machine Processing',
    summary: 'Locate the running virtual machine, photograph its information, acquire its memory and export its files.',
    deliverables: ['VM information photographs', 'VM memory image', 'Exported VM files', 'Organised USB folders'],
    steps: ['Document the physical PC and running VM state.', 'Locate and identify the virtual machine.', 'Record VM name, OS, state, user, IP/MAC, date/time and relevant resources where visible.', 'Create the VM memory image using the provided/approved tool.', 'Export the VM files and save both outputs to the USB.'],
    photos: ['VM application and name', 'VM operating system and current state', 'VM IP/MAC or network information', 'Memory/export completion and destination path'],
    caseNotes: ['VM located', 'VM state and identifiers', 'Memory acquisition start/end', 'Export start/end', 'Hash or file details if required'],
    folderSuggestion: 'Q4_Virtual_Machine/VM_Photographs, Memory_Image and VM_Export',
    mistakes: ['Photographing only the physical PC', 'Shutting down or rebooting before memory acquisition', 'Mixing memory image and VM export files'],
    sourceRefs: ['Candidate-shared Paper 2 Set 03, Q4', 'Topic 6, memory and live acquisition']
  },
  {
    id: 'preservation',
    number: 5,
    title: 'Evidence Preservation, Compression and SHA-1',
    summary: 'Package the preserved folders, calculate the required SHA-1 values, register the evidence and label the USB.',
    deliverables: ['Compressed evidence packages', 'Recorded SHA-1 values', 'Data Preservation Form', 'Labelled destination USB'],
    steps: ['Check that the preserved folders are complete.', 'Compress the required folders.', 'Calculate SHA-1 exactly as instructed in this practice scenario.', 'Record the hash values accurately in the Data Preservation Form.', 'Label the destination USB using the exam ID/case number and exhibit details.'],
    photos: ['Compressed file names', 'Hash calculation result', 'Completed preservation record', 'USB evidence label'],
    caseNotes: ['Folder compressed', 'Tool/command used', 'SHA-1 value', 'Destination filename', 'USB label completed'],
    folderSuggestion: 'Q5_Compressed_Evidence and Forms',
    mistakes: ['Hashing the wrong file', 'Changing or recompressing after hashing', 'Copying the hash incorrectly', 'Leaving the USB unlabelled'],
    sourceRefs: ['Candidate-shared Paper 2 Set 03, Q5', 'Topic 3, hashing and integrity']
  },
  {
    id: 'forms',
    number: 6,
    title: 'Required Forms and Final Submission',
    summary: 'Complete every required form and confirm photographs, files, labels and notes are consistent.',
    deliverables: ['Service Request Form', 'Exhibit Handling Form', 'Data Preservation Form', 'Case Work Note', 'Relevant photographs'],
    steps: ['Use the exam ID as the case number.', 'Complete the service objective and requester information.', 'Record exhibits, condition and identifiers.', 'Record preserved file names, paths and hashes.', 'Review the chronological Case Work Note and photograph index.', 'Cross-check every form against the USB contents.'],
    photos: ['Completed forms where permitted', 'Exhibit labels', 'Final folder structure', 'Final USB label'],
    caseNotes: ['Final verification time', 'Forms completed', 'Hash cross-check', 'Folder cross-check', 'Submission completed'],
    folderSuggestion: 'Forms/Service_Request, Exhibit_Handling, Data_Preservation and Case_Work_Note',
    mistakes: ['Using a different case number', 'Incomplete form fields', 'Inconsistent exhibit IDs', 'Leaving notes until the end'],
    sourceRefs: ['Candidate-shared Paper 2 Set 03, Q6', 'Topic 5, documentation and chain of custody']
  }
]);

export const PAPER2_CHECKLIST = Object.freeze([
  { id: 'arrival-time', section: 'scene', label: 'Arrival date and time recorded' },
  { id: 'scene-sketch', section: 'scene', label: 'Sketch drawn, labelled and photographed' },
  { id: 'scene-photos', section: 'scene', label: 'Overall, mid-range and close-up photographs taken' },
  { id: 'wa-chat', section: 'whatsapp', label: 'Brandon Kim and Alex Chong conversation preserved' },
  { id: 'wa-profiles', section: 'whatsapp', label: 'Both WhatsApp profiles preserved' },
  { id: 'fb-post', section: 'facebook', label: 'Relevant Facebook post preserved' },
  { id: 'fb-profile', section: 'facebook', label: 'Facebook profile preserved' },
  { id: 'vm-info', section: 'vm', label: 'Virtual-machine information photographed' },
  { id: 'vm-memory', section: 'vm', label: 'VM memory image saved to USB' },
  { id: 'vm-export', section: 'vm', label: 'VM files exported to USB' },
  { id: 'folders', section: 'preservation', label: 'Evidence folders organised and compressed' },
  { id: 'sha1', section: 'preservation', label: 'SHA-1 values calculated and recorded' },
  { id: 'usb-label', section: 'preservation', label: 'Destination USB labelled' },
  { id: 'service-form', section: 'forms', label: 'Service Request Form completed' },
  { id: 'exhibit-form', section: 'forms', label: 'Exhibit Handling Form completed' },
  { id: 'preservation-form', section: 'forms', label: 'Data Preservation Form completed' },
  { id: 'case-notes', section: 'forms', label: 'Case Work Note completed chronologically' },
  { id: 'final-check', section: 'forms', label: 'Photographs, forms, hashes and folder names cross-checked' }
]);
