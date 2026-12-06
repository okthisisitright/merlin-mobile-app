import { TeamMember } from '../types/team';

export const teamMembers: TeamMember[] = [
  {
    id: 'hassaan-khan',
    name: 'Hassaan Khan',
    title: 'Managing Director',
    subtitle: '',
    bio: 'My ambition is to raise the standard of poultry healthcare across Pakistan by building a manufacturing and supply system that farmers can rely on without hesitation. Too often, growers face inconsistent quality and delayed access to critical formulations when their flocks need them most. I want to bridge the gap between pharmaceutical precision and everyday farm operations, ensuring that every shed, regardless of scale, has timely access to dependable, high-performance poultry care solutions that protect farmer livelihoods and strengthen our national food supply.',
    image: require('../../assets/imgs/hassansb.webp'),
    isContactable: false,
  },
  {
    id: 'dr-asif-waseem',
    name: 'Dr. Asif Waseem',
    title: 'Managing Director',
    subtitle: '',
    bio: 'Throughout my years in veterinary practice and formulation science, my goal has been to move poultry medicine beyond guesswork toward targeted, science-backed nutrition and therapy. I want to improve the field by developing formulations that work in harmony with the bird’s natural physiology, strengthening gut integrity, immunity, and metabolic resilience before disease can take hold. My vision is to empower poultry farmers with clinically proven solutions that reduce mortality, optimize feed conversion, and set a higher benchmark for flock health.',
    image: require('../../assets/imgs/asifsb.webp'),
    isContactable: false,
  },
  {
    id: 'dr-ashar-raza',
    name: 'Dr. Ashar Raza Khan',
    title: 'BDM National',
    subtitle: '',
    bio: 'I believe that great veterinary products only reach their full potential when paired with hands-on guidance right at the farm gate. My ambition is to transform field support in Pakistan’s poultry sector by making accurate flock assessment, water dosing, and rapid clinical consultation accessible to every farmer and supervisor. By standing alongside growers through seasonal challenges and complex outbreaks, I want to help farms make timely, confident decisions that save flocks and build sustainable, profitable operations.',
    image: require('../../assets/imgs/asharsb.webp'),
    isContactable: true,
    phone: '+92 300 7387789',
    whatsapp: '+92 300 7387789',
  },
];

export const getContactableRepresentative = (): TeamMember => {
  return teamMembers.find((m) => m.isContactable)!;
};
