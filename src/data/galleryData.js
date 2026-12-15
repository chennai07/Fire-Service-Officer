import airportCrashTender from '../assets/airport-crash-tender.jpg'
import osloArffVehicle from '../assets/oslo-arff-vehicle.jpg'
import officerPortrait from '../assets/kumaran-subramaniyam-portrait.png'
import arffTrainingDrill from '../assets/arff-training-drill.png'
import arffRescueSkillsTraining from '../assets/arff-rescue-skills-training.png'
import airportFireSafetyAwareness from '../assets/airport-fire-safety-awareness.png'

export const galleryCategories = [
  { label: 'All Activities', value: 'all' },
  { label: 'ARFF Training', value: 'ARFF Training' },
  { label: 'Rescue Skills', value: 'Rescue Skills' },
  { label: 'Fire Safety Awareness', value: 'Fire Safety Awareness' },
  { label: 'Airport Operations', value: 'Airport Operations' },
  { label: 'Professional Events', value: 'Professional Events' },
  { label: 'Officer Profile', value: 'Officer Profile' },
]

export const galleryData = [
  {
    id: 'officer-profile',
    title: 'Officer Profile',
    category: 'Officer Profile',
    description: 'Professional Airport Fire Service Officer portrait.',
    image: officerPortrait,
    aspect: 'portrait',
    location: 'Chennai, Tamil Nadu, India',
  },
  {
    id: 'arff-training',
    title: 'ARFF Training Exercise',
    category: 'ARFF Training',
    description: 'Aircraft Rescue and Fire Fighting training activities.',
    image: arffTrainingDrill,
    aspect: 'landscape',
  },
  {
    id: 'rescue-skills',
    title: 'Rescue Skills Training',
    category: 'Rescue Skills',
    description: 'Emergency stretcher rescue and team coordination.',
    image: arffRescueSkillsTraining,
    aspect: 'landscape',
  },
  {
    id: 'fire-safety-awareness',
    title: 'Fire Safety Awareness',
    category: 'Fire Safety Awareness',
    description: 'Airport fire safety awareness presentation.',
    image: airportFireSafetyAwareness,
    aspect: 'landscape',
  },
  {
    id: 'airport-fire-station',
    title: 'Airport Fire & Rescue Station',
    category: 'Airport Operations',
    description:
      'Licensed reference photo of an airfield firefighting vehicle at Oslo Airport. Replace with an approved station photo if needed.',
    image: osloArffVehicle,
    aspect: 'landscape',
    location: 'Oslo Airport, Norway',
  },
  {
    id: 'emergency-response-training',
    title: 'Emergency Response Training',
    category: 'ARFF Training',
    description:
      'Add an authorized image and verified caption for an emergency preparedness exercise.',
    image: null,
    aspect: 'landscape',
  },
  {
    id: 'aircraft-rescue-operations',
    title: 'Aircraft Rescue Operations',
    category: 'Airport Operations',
    description:
      'Licensed reference photo of an airport crash tender at Budapest Airport; this is not a record of an incident.',
    image: airportCrashTender,
    aspect: 'landscape',
    location: 'Budapest Airport, Hungary',
  },
  {
    id: 'fire-prevention',
    title: 'Fire Prevention Activities',
    category: 'Fire Safety Awareness',
    description:
      'Add an approved image and verified caption for a fire prevention or safety demonstration.',
    image: null,
    aspect: 'landscape',
  },
  {
    id: 'professional-events',
    title: 'Professional Events',
    category: 'Professional Events',
    description:
      'Add a suitable, approved image and factual caption. Do not list awards or achievements unless verified.',
    image: null,
    aspect: 'landscape',
  },
]
