import { Instagram, Linkedin, MessageCircle, Facebook, Github } from 'lucide-react';
import { companyInfo } from './company';

const candidateSocials = [
  {
    name: 'LinkedIn',
    url: companyInfo.socialLinks?.linkedin,
    icon: Linkedin,
    handle: 'Deyzora Infotech',
  },
  {
    name: 'Instagram',
    url: companyInfo.socialLinks?.instagram,
    icon: Instagram,
    handle: '@deyzorainfotech',
  },
  {
    name: 'Facebook',
    url: companyInfo.socialLinks?.facebook,
    icon: Facebook,
    handle: 'Deyzora Infotech',
  },
  {
    name: 'GitHub',
    url: companyInfo.socialLinks?.github,
    icon: Github,
    handle: '@deyzora',
  },
  {
    name: 'WhatsApp',
    url: companyInfo.whatsapp ? `https://wa.me/${companyInfo.whatsapp}` : '',
    icon: MessageCircle,
    handle: companyInfo.phone,
  },
];

// Only expose social links where an actual non-empty URL exists
export const socialLinks = candidateSocials.filter((item) => Boolean(item.url && item.url.trim()));
