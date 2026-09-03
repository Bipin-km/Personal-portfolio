// Single source of truth for the site.
// Every number here is taken from the verified resume profile. Do not invent metrics.

export const profile = {
  name: 'Bipin Kumar Marasini',
  role: 'AI / ML Engineer',
  location: 'Bhaktapur, Nepal',
  degree: 'B.E. Computer Engineering, Tribhuvan University, 2026',
  email: 'marasinibipinkumar@gmail.com',
  github: 'https://github.com/Bipin-km',
  githubHandle: 'github.com/Bipin-km',
  linkedin: 'https://www.linkedin.com/in/bipin-k-marasini-75795b334/',
  availability: 'Open to remote and Kathmandu Valley roles',
  headline: 'Efficient AI, applied to real problems.',
  intro:
    "I'm a recent computer engineering graduate. I work on efficient model development, and I want to put it to work on data science, automation, and apps that solve real problems.",
}

// Featured work: the three research efforts plus the production platform.
export const featured = [
  {
    id: 'bigru',
    title: 'BiGRU Sentiment Compression',
    kind: 'Research',
    summary:
      'Compressed a sentiment model by 89.6 percent with almost no accuracy cost, combining lottery-ticket pruning, knowledge distillation, and quantization-aware training.',
    readout: [
      ['Size', '24 MB to 2.5 MB'],
      ['Accuracy', '92.79% to 92.72%'],
      ['Training data', '10M Amazon reviews'],
    ],
    stack: ['PyTorch', 'Pruning (LTH)', 'Distillation', 'QAT'],
    note: 'Nominated, ICT Day 2025',
    link: 'https://github.com/Bipin-km/Bigru_Sentiment_Analysis',
    linkLabel: 'Repository',
  },
  {
    id: 'mangafillnet',
    title: 'MangaFillNet',
    kind: 'Research',
    summary:
      'Distilled a 51M-parameter inpainting teacher into 3.5M to 8.8M student GANs for manga restoration, keeping most of the perceptual quality.',
    readout: [
      ['Parameters', '51M to 8.8M'],
      ['Edge F1', '0.432'],
      ['LPIPS', '0.0206'],
    ],
    stack: ['PyTorch', 'FFC-GAN', 'LaMa teacher', 'Manga109'],
    note: 'Manuscript in preparation',
    link: null,
    linkLabel: null,
  },
  {
    id: 'srn',
    title: 'Spiking Retentive Networks',
    kind: 'Research',
    summary:
      'A hybrid spiking and retentive network that replaces softmax attention with spike-sparse retention, evaluated across image, video, audio, and text.',
    readout: [
      ['Parameters', '9.3M'],
      ['CIFAR-10', '94.5% at 100 epochs'],
      ['Energy', 'over 10x vs transformer'],
    ],
    stack: ['Spiking NN', 'RetNet', 'PyTorch'],
    note: 'Manuscript in preparation',
    link: null,
    linkLabel: null,
  },
  {
    id: 'staynmeal',
    title: 'StayNMeal',
    kind: 'Production',
    summary:
      'A live hospitality platform: tenant management, financial transaction flows, an AI booking assistant, and an automated image-validation pipeline.',
    readout: [
      ['Frontend', 'React and TypeScript'],
      ['Backend', 'FastAPI, PostgreSQL, Redis'],
      ['Deploy', 'Docker on Hetzner'],
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Docker'],
    note: 'Built during the Itechnopad internship',
    link: 'https://staynmeal.com',
    linkLabel: 'Live site',
  },
]

export const approach = {
  paragraphs: [
    'My main interest is efficient AI model development: pruning, distillation, quantization, and spiking architectures that keep models small and cheap to run without giving up much accuracy. I have worked on this across text, vision, and audio.',
    'I also want to work on the applied side: data science, automation, and apps that solve real problems. I have already shipped and operated a production platform end to end, from the React frontend to FastAPI services, the database, and deployment.',
  ],
  timeline: [
    {
      when: '2026',
      what: 'B.E. Computer Engineering',
      where: 'Thapathali Campus, Tribhuvan University',
    },
    {
      when: 'Jan to Jul 2026',
      what: 'Software and AI Intern, Itechnopad (Remote)',
      where:
        'Built and deployed StayNMeal, integrated the booking assistant and image-validation pipeline, worked on secure payment flows.',
    },
    {
      when: 'Jun 2025',
      what: 'First place, Bin There Hacked That waste hackathon',
      where:
        'Led the team and built PragyaBin, an AI waste-sorting prototype with hardware and a demo app.',
    },
    {
      when: 'Jan to May 2023',
      what: 'Freelance front-end developer, Josh Lifestyle',
      where: 'React component architecture for an e-commerce platform.',
    },
  ],
}

export const stack = [
  {
    group: 'Machine learning',
    items: [
      'Model compression: pruning, distillation, QAT',
      'Neural architecture search',
      'Generative models: inpainting, GANs',
      'Spiking neural networks',
      'PyTorch',
      'TensorFlow',
    ],
  },
  {
    group: 'Full stack',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Node.js', 'PostgreSQL', 'MySQL', 'Redis'],
  },
  {
    group: 'Languages',
    items: ['Python', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'Rust (learning)'],
  },
  {
    group: 'Infrastructure',
    items: ['Git', 'Docker', 'Linux', 'CI/CD', 'AWS', 'Hetzner'],
  },
]

export const more = [
  {
    title: 'PragyaBin',
    detail: 'First place, Bin There Hacked That (2025). AI waste sorting with hardware and a demo app.',
  },
  {
    title: 'PG Listing RAG chatbot',
    detail: 'Local retrieval-augmented Q&A over rental listings. Ollama, LangChain, and pgvector.',
  },
  {
    title: 'Emergency Rescue Coordination',
    detail: 'Disaster response coordination tool. Built at Sagarmatha Hacks.',
  },
  {
    title: 'Josh Lifestyle',
    detail: 'E-commerce front-end with a reusable React component architecture.',
  },
]

export const contact = {
  headline: 'Open to work',
  body:
    "I'm open to ML, full-stack, or broader computer engineering work, remote or around the Kathmandu Valley. Security system design, automation, data pipelines: I care about the problem, not the title. I learn fast, and I'm comfortable both building quickly with AI tools like Claude and going deep to understand a system properly.",
}
