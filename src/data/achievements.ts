export interface Achievement {
  id: string;
  label: string;
  value: number;
  prefix: string;
  suffix: string;
  decimals: number;
  detail: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'coachin',
    label: 'LinkedIn CoachIn 2026',
    value: 100,
    prefix: 'Top ',
    suffix: '',
    decimals: 0,
    detail: 'Selected among Top 100 nationwide',
  },
  {
    id: 'dayzero',
    label: 'DayZero Hackathon',
    value: 8,
    prefix: 'Top ',
    suffix: '',
    decimals: 0,
    detail: 'Finalist placement for applied AI hiring platform',
  },
  {
    id: 'viksit',
    label: 'Viksit Bharat Hackathon',
    value: 5,
    prefix: '',
    suffix: 'th',
    decimals: 0,
    detail: '5th rank out of competing teams',
  },
  {
    id: 'olympiad',
    label: 'IIT Bombay Maths Olympiad',
    value: 13,
    prefix: '',
    suffix: 'th',
    decimals: 0,
    detail: '13th rank in national mathematics competition',
  },
  {
    id: 'dsa',
    label: 'DSA Problems Solved',
    value: 500,
    prefix: '',
    suffix: '+',
    decimals: 0,
    detail: 'Consistent algorithmic problem solving',
  },
  {
    id: 'cgpa',
    label: 'Academic CGPA',
    value: 8.57,
    prefix: '',
    suffix: ' / 10',
    decimals: 2,
    detail: 'B.Tech CSE (AI & Machine Learning)',
  },
];
