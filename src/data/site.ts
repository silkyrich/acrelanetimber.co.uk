export const site = {
  name: 'Acrelane Timber',
  shortName: 'Acrelane',
  tagline: 'Family-run timber merchant in the heart of Brixton since the trade was honest.',
  address: {
    line1: '47-55 Acre Lane',
    city: 'London',
    postcode: 'SW2 5TN',
  },
  phone: '020 7326 1037',
  phoneTel: '+442073261037',
  email: 'sales@acrelanetimber.co.uk',
  hours: [
    { day: 'Monday – Friday', open: '07:00', close: '17:00' },
    { day: 'Saturday', open: '08:00', close: '13:00' },
    { day: 'Sunday', open: 'Closed', close: '' },
  ],
  notice: 'We will be closed Monday 25th May for the Spring Bank Holiday.',
  // SW2 5TN — Brixton
  mapEmbed: 'https://www.google.com/maps?q=47-55+Acre+Lane+London+SW2+5TN&output=embed',
  whatThreeWords: '///lifted.bumps.cleans',
} as const;
