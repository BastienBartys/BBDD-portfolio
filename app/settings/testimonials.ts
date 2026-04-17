export interface EntryTestimonial {
    name: string;
    companyAndRole: string;
    quote: string;
    origin: string;
  }
  
  export const testimonials: EntryTestimonial[] = [
    {
      name: 'Julia S.',
      companyAndRole: 'Sève — Co-founder',
      quote: '“[...] his output is the type of work you can execute straight away. Bastien is <span style="font-weight: 500; color: #205820">competent and collaborative</span>.”',
      origin: "Freelance client",
    },
    {
      name: 'Maxime L.',
      companyAndRole: 'Kaptcher — CTO',
      quote: '“[... ]high-quality work on <span style="font-weight: 500; color: #205820">improving the conversion of a landing page</span>. [...] provided a complete design proposal.”',
      origin: 'Freelance client',
    },
    {
      name: 'Malgosia G.',
      companyAndRole: 'Euronext — ESG',
      quote: '“Excellent work on a project to <span style="font-weight: 500; color: #205820">transform our client acquisition process</span> and adapt website/software application.”',
      origin: 'Freelance client',
    },
  ];
  