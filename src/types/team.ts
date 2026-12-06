import { ImageSourcePropType } from 'react-native';

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  image: ImageSourcePropType;
  isContactable: boolean; // Dr. Ashar is true, MDs are false (no emails/phones)
  phone?: string;
  whatsapp?: string;
}
