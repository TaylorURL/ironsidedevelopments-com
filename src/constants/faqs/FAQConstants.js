import { company } from '../companies/CompanyConstants.js';

export const homeFAQs = [
  {
    question: 'What does an estimate cost?',
    answer: `Nothing. Call ${company.phone} or send the form with your address and what you want poured.`,
  },
  {
    question: 'Are you insured?',
    answer:
      'Yes. Ironside is fully insured and bonded, and registered with multiple municipalities across Greater Houston.',
  },
  {
    question: 'Do you take small jobs?',
    answer:
      'Yes. Our customers have hired us for everything from a single damaged pillar to the full foundation for a custom home.',
  },
  {
    question: 'Which areas do you cover?',
    answer: `Our office is near Clear Lake, and we work in ${company.counties.slice(0, -1).join(', ')} and ${company.counties.at(-1)} counties.`,
  },
];
