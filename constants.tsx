import { 
  FlaskConical, 
  Scan, 
  Activity, 
  Baby, 
  Building2, 
  Users, 
  Award, 
  CreditCard 
} from 'lucide-react';
import { ServiceItem, UnitItem, FAQItem, TestimonialItem, ReasonItem } from './types';

export const WHATSAPP_NUMBER = "558182110053";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20um%20servi%C2%A7o%20particular%20na%20Unimed%20Caruaru.`;

export const NAV_LINKS = [
  { name: 'Serviços', href: '#servicos' },
  { name: 'Unidades', href: '#unidades' },
  { name: 'Vídeos', href: '#videos' },
  { name: 'Dúvidas', href: '#faq' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'laboratorio',
    title: 'Exames Laboratoriais',
    icon: FlaskConical,
    shortDescription: 'Resultados precisos com tecnologia de ponta para sua saúde.',
    details: [
      'Hemograma completo',
      'Colesterol e Triglicerídeos',
      'Glicemia',
      'Exames hormonais',
      'Testes de alergia',
      'Check-up geral'
    ],
    image: 'https://picsum.photos/id/4/800/600'
  },
  {
    id: 'imagem',
    title: 'Centro de Imagem',
    icon: Scan,
    shortDescription: 'Diagnósticos claros com equipamentos de última geração.',
    details: [
      'Raio X Digital',
      'Mamografia',
      'Ressonância Magnética',
      'Ultrassonografia',
      'Tomografia Computadorizada'
    ],
    image: 'https://picsum.photos/id/16/800/600'
  },
  {
    id: 'fisioterapia',
    title: 'Fisioterapia',
    icon: Activity,
    shortDescription: 'Reabilitação especializada para sua qualidade de vida.',
    details: [
      'Pós-operatório ortopédico',
      'Tratamento de dores crônicas (Hérnia, Fibromialgia)',
      'Hidroterapia',
      'Reabilitação esportiva',
      'Fisioterapia motora'
    ],
    image: 'https://picsum.photos/id/98/800/600'
  },
  {
    id: 'maternidade',
    title: 'Maternidade',
    icon: Baby,
    shortDescription: 'Segurança e carinho para o momento mais especial da vida.',
    details: [
      'Parto normal e cesáreo',
      'Equipe obstétrica 24h',
      'Centro cirúrgico dedicado',
      'Unidade Neonatal',
      'Alojamento conjunto',
      'Suporte multiprofissional (Pediatria, Anestesia)'
    ],
    image: 'https://picsum.photos/id/449/800/600'
  }
];

export const UNITS: UnitItem[] = [
  {
    id: 'lab',
    name: 'Laboratório Central',
    services: ['Exames Laboratoriais'],
    addressUrl: 'https://share.google/BPyJZATP5p0B8hFHH',
    image: 'https://picsum.photos/id/180/600/400'
  },
  {
    id: 'imagem_mat',
    name: 'Centro de Imagem & Maternidade',
    services: ['Raio X', 'Tomografia', 'Ressonância', 'Maternidade', 'Ultrassom'],
    addressUrl: 'https://share.google/fAPVxicOnQYR4NJNO',
    image: 'https://picsum.photos/id/201/600/400'
  },
  {
    id: 'fisio',
    name: 'Clínica de Fisioterapia',
    services: ['Fisioterapia', 'Hidroterapia', 'Reabilitação'],
    addressUrl: 'https://share.google/pq0dcuhetY5sjhbCd',
    image: 'https://picsum.photos/id/24/600/400'
  }
];

export const REASONS: ReasonItem[] = [
  {
    icon: Building2,
    title: 'Estrutura Moderna',
    description: 'Ambientes planejados para o seu conforto e bem-estar.'
  },
  {
    icon: Users,
    title: 'Profissionais Qualificados',
    description: 'Equipe multidisciplinar especialista em cuidar de você.'
  },
  {
    icon: Award,
    title: 'Qualidade Reconhecida',
    description: 'Excelência técnica e resultados confiáveis.'
  },
  {
    icon: CreditCard,
    title: 'Pagamento Facilitado',
    description: 'Parcele seus procedimentos no cartão de crédito*.'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Posso fazer exames mesmo sem plano Unimed?',
    answer: 'Sim! Qualquer pessoa pode realizar exames, sessões de fisioterapia, entre outros serviços na Unimed Caruaru sem precisar ter plano de saúde. Atendemos particulares com excelência.'
  },
  {
    question: 'Como funciona o pagamento?',
    answer: 'O pagamento é feito diretamente na unidade no dia do atendimento. Aceitamos várias formas de pagamento e os valores são informados pela consultora no momento do agendamento, garantindo transparência e praticidade.'
  },
  {
    question: 'Preciso de pedido médico?',
    answer: 'Para a maioria dos exames laboratoriais e de imagem, sim — é necessário apresentar um pedido médico. Mas alguns serviços podem variar. Nossa consultora irá orientar você no momento do agendamento.'
  },
  {
    question: 'Precisa marcar antes?',
    answer: 'Sim. O agendamento é feito de forma rápida pelo WhatsApp, para garantir organização, disponibilidade de horário e atendimento ágil nas unidades.'
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: 'Maria Silva',
    role: 'Cliente Particular',
    text: 'Fiz minha ressonância no particular e fui muito bem atendida. O preço foi justo e o agendamento pelo WhatsApp foi super rápido.'
  },
  {
    id: 2,
    name: 'João Santos',
    role: 'Paciente de Fisioterapia',
    text: 'A estrutura da fisioterapia é incrível. Recuperei meu joelho com profissionais muito atenciosos. Recomendo!'
  },
  {
    id: 3,
    name: 'Ana Oliveira',
    role: 'Mãe',
    text: 'Tive meu bebê na maternidade particular da Unimed. Segurança total e uma equipe maravilhosa disponível 24h.'
  }
];