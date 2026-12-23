export interface Certification {
  index: string;
  issuer: string;
  title: string;
  description: string;
  url: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    index: '01',
    issuer: 'NVIDIA',
    title: 'NVIDIA Certification',
    description: 'NVIDIA credential validating foundational expertise in accelerated computing and AI.',
    url: 'https://drive.google.com/file/d/1pwrDZ2YZ6SS1xcheh8SmSwTvtH2zrcD7/view?pli=1',
  },
  {
    index: '02',
    issuer: 'AWS',
    title: 'AWS Data Engineering',
    description: 'Amazon Web Services credential covering cloud data pipelines, storage, and analytics engineering.',
    url: 'https://drive.google.com/file/d/1c1uiH-8UrVaH67OdQyJHTSWkxJc4BRsD/view',
  },
];
