export interface EntryTestimonial {
    name: string;
    companyAndRole: string;
    quote: string;
    origin: string;
  }
  
  export const testimonials: EntryTestimonial[] = [
    {
      name: 'Julia S.',
      companyAndRole: 'Co-founder @SEVE',
      quote: '“[...] his output is the type of work you can execute straight away. Bastien is competent and collaborative.”',
      origin: "Freelance client",
    },
    {
      name: 'Maxime L.',
      companyAndRole: 'CTO @KAPTCHER',
      quote: '““[... ]high-quality work on improving the conversion of a landing page. [...] provided a complete design proposal.”',
      origin: 'Freelance client',
    },
    {
      name: 'Malgosia G.',
      companyAndRole: 'Head of ESG advisory @EURONEXT',
      quote: '“Excellent work on a project to transform our client acquisition process and adapt website/software application.”',
      origin: 'Freelance client',
    },
  ];
  