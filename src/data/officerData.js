import airportCrashTender from '../assets/airport-crash-tender.jpg'
import osloArffVehicle from '../assets/oslo-arff-vehicle.jpg'
import officerPortrait from '../assets/kumaran-subramaniyam-portrait.png'

export const officerProfile = {
  name: 'Kumaran Subramaniyam',
  rank: 'Airport Fire Service Officer',
  fullTitle: 'Kumaran Subramaniyam | Airport Fire Service Officer',
  department: '[Airport Operator / Fire Service]',
  location: 'Chennai, Tamil Nadu, India',
  email: 'skumaran1957@gmail.com',
  phone: '89390 34702',
  resumeUrl: '',
  heroSubtitle:
    'Indian Airport Fire Service Officer | Aircraft Rescue & Fire Fighting | Aviation Emergency Response',
  heroIntroPhrases: [
    'Preparedness, teamwork and calm decision-making are at the heart of every response.',
    'Committed to aviation safety, emergency readiness and the protection of every life.',
    'A professional profile template — replace all bracketed details with verified information.',
  ],
  images: {
    heroBg: airportCrashTender,
    officerPortrait,
    aboutCommand: osloArffVehicle,
  },
}

export const aboutData = {
  headline: 'Ready to respond. Committed to aviation safety.',
  summary:
    'Add a concise introduction to your airport fire-service career, operational experience and professional approach. Include only details you can verify and are permitted to share.',
  journey:
    'Describe your role, airport operator and relevant Aircraft Rescue and Fire Fighting (ARFF) experience here. Keep operationally sensitive information and restricted airport details private.',
  missionStatement:
    'To protect lives through preparedness, disciplined response and a lasting commitment to aviation safety.',
  values: [
    {
      title: 'Preparedness',
      description:
        'Readiness through regular training, equipment checks and clear emergency procedures.',
    },
    {
      title: 'Teamwork',
      description:
        'Reliable coordination across airport fire services and responding agencies.',
    },
    {
      title: 'Service',
      description:
        'Professional care for passengers, crew, colleagues and the wider airport community.',
    },
  ],
}

export const statisticsData = [
  {
    id: 'years',
    label: 'Years of Service',
    value: null,
    suffix: '',
    detail: 'Add a verified figure',
  },
  {
    id: 'operations',
    label: 'Response Experience',
    value: null,
    suffix: '',
    detail: 'Add a verified figure or leave blank',
  },
  {
    id: 'training',
    label: 'Training Programs',
    value: null,
    suffix: '',
    detail: 'Add a verified figure',
  },
  {
    id: 'awareness',
    label: 'Safety Initiatives',
    value: null,
    suffix: '',
    detail: 'Add a verified figure',
  },
]

export const experienceData = [
  {
    period: '[Dates of service]',
    role: '[Role / Designation]',
    organization: '[Airport / Operator / Department]',
    type: 'Airport Fire Service',
    summary:
      'Replace with a brief, factual summary of your current or most recent role.',
    highlights: [
      'Add a verified responsibility or contribution.',
      'Mention ARFF duties or emergency preparedness work appropriate for public sharing.',
      'Remove this entry if it does not apply.',
    ],
  },
  {
    period: '[Dates of service]',
    role: '[Previous role / Designation]',
    organization: '[Airport / Operator / Department]',
    type: 'Operational Experience',
    summary:
      'Add relevant career history, keeping dates, scope and responsibilities accurate.',
    highlights: [
      'Add a verified operational responsibility.',
      'Add relevant team coordination or training experience.',
      'Remove this entry if it does not apply.',
    ],
  },
]

export const skillsData = [
  {
    id: 'arff',
    title: 'Aircraft Rescue & Fire Fighting',
    iconName: 'Flame',
    tag: 'ARFF',
    description:
      'Add your verified aircraft rescue and firefighting training, duties or areas of experience.',
  },
  {
    id: 'response',
    title: 'Aircraft Emergency Response',
    iconName: 'Plane',
    tag: 'Response',
    description:
      'Describe relevant emergency response procedures and responsibilities you are authorized to share.',
  },
  {
    id: 'airport-safety',
    title: 'Airport Fire Safety',
    iconName: 'ClipboardCheck',
    tag: 'Prevention',
    description:
      'Add applicable fire prevention, inspection, safety awareness or risk-reduction experience.',
  },
  {
    id: 'rescue',
    title: 'Rescue & Evacuation',
    iconName: 'LifeBuoy',
    tag: 'Rescue',
    description:
      'List relevant rescue, evacuation assistance or casualty-care training and experience.',
  },
  {
    id: 'preparedness',
    title: 'Emergency Preparedness',
    iconName: 'ShieldAlert',
    tag: 'Readiness',
    description:
      'Describe emergency exercises, preparedness activities and procedures you have supported.',
  },
  {
    id: 'firstaid',
    title: 'First Aid & Medical Response',
    iconName: 'HeartPulse',
    tag: 'Medical',
    description:
      'Add current, verified first-aid or emergency medical qualifications where applicable.',
  },
  {
    id: 'equipment',
    title: 'Firefighting Equipment',
    iconName: 'FlameKindling',
    tag: 'Equipment',
    description:
      'Specify equipment and apparatus only where your training and experience support the claim.',
  },
  {
    id: 'coordination',
    title: 'Team Coordination',
    iconName: 'Users',
    tag: 'Teamwork',
    description:
      'Highlight relevant communication, teamwork and inter-agency coordination experience.',
  },
]

export const achievementsData = [
  {
    year: '[Year]',
    category: 'Recognition',
    title: '[Award / Commendation]',
    description: 'Add a verified achievement and a brief, factual description.',
    badge: '[Issuing organization]',
  },
  {
    year: '[Year]',
    category: 'Professional Contribution',
    title: '[Safety / Training Initiative]',
    description: 'Describe a contribution you can share publicly and substantiate.',
    badge: '[Recognition, if applicable]',
  },
  {
    year: '[Year]',
    category: 'Training',
    title: '[Training Milestone]',
    description: 'Add a completed training milestone or remove this placeholder.',
    badge: '[Training provider]',
  },
]

export const certificationsData = [
  {
    title: 'Aircraft Rescue and Fire Fighting (ARFF)',
    issuer: '[Training provider / issuing authority]',
    date: '[Completion date]',
    credentialId: '[Credential ID — optional]',
    iconName: 'Award',
    status: 'Replace with verified status',
  },
  {
    title: 'Airport Emergency Procedures',
    issuer: '[Training provider / airport operator]',
    date: '[Completion date]',
    credentialId: '[Credential ID — optional]',
    iconName: 'ShieldCheck',
    status: 'Replace with verified status',
  },
  {
    title: 'First Aid / CPR',
    issuer: '[Training provider / issuing authority]',
    date: '[Completion date]',
    credentialId: '[Credential ID — optional]',
    iconName: 'Stethoscope',
    status: 'Replace with verified status',
  },
  {
    title: 'Fire Safety / Fire Prevention',
    issuer: '[Training provider / issuing authority]',
    date: '[Completion date]',
    credentialId: '[Credential ID — optional]',
    iconName: 'FileCheck2',
    status: 'Replace with verified status',
  },
  {
    title: 'Disaster Management / Emergency Response',
    issuer: '[Training provider / issuing authority]',
    date: '[Completion date]',
    credentialId: '[Credential ID — optional]',
    iconName: 'Compass',
    status: 'Replace with verified status',
  },
  {
    title: 'Specialized Rescue Training',
    issuer: '[Training provider / issuing authority]',
    date: '[Completion date]',
    credentialId: '[Credential ID — optional]',
    iconName: 'AlertTriangle',
    status: 'Replace with verified status',
  },
]

