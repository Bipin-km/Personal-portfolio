// Single source of truth for the site.
// Every number here comes from the verified profile (Resume/PROFILE.md) and the
// papers / repositories it cites. Do not invent metrics.

export const profile = {
  title: 'Er.',
  name: 'Bipin Kumar Marasini',
  short: 'BKM',
  role: 'Software engineer · full stack · ML',
  location: 'Bhaktapur, Nepal',
  email: 'marasinibipinkumar@gmail.com',
  github: 'https://github.com/Bipin-km',
  githubHandle: 'github.com/Bipin-km',
  linkedin: 'https://www.linkedin.com/in/bipin-k-marasini-75795b334/',
  linkedinHandle: 'linkedin.com/in/bipin-k-marasini',
  availability: 'Open to work · remote or Kathmandu Valley',
  headline: ['I build software', 'that *ships*, and models', 'that fit real hardware.'],
  intro:
    'Software engineer from Nepal. I have built and deployed a production platform end to end, from typed React frontends and FastAPI services to PostgreSQL, Docker and CI/CD, and I publish research on efficient machine learning. I write modular, object-oriented, tested code, and I care whether the thing works for the people using it.',
  roles: ['Software engineer', 'Full-stack developer', 'ML / AI engineer', 'Forward-deployed engineer', 'Research engineer'],
}

export const glance = [
  { value: '1', label: 'live platform shipped', note: 'StayNMeal, frontend to server' },
  { value: '3', label: 'research papers', note: '1 accepted · 2 in preparation' },
  { value: '4.7×', label: 'smaller model on CPU', note: '94.14% vs 94.33% accuracy' },
  { value: '1st', label: 'place, waste hackathon', note: 'PragyaBin, June 2025' },
]

// Research, written as case studies. `figure` drives a small inline chart.
export const research = [
  {
    id: 'bilstm',
    index: 'I',
    title: 'Where the Weights Are',
    subtitle:
      'Embedding-aware pruning, distillation and quantization of BiLSTM sentiment classifiers for CPU deployment',
    status: 'Accepted · NCCI 2026',
    statusTone: 'accepted',
    role: 'Co-first author',
    authors:
      'D. S. Chaudhary*, B. K. Marasini*, K. Dallakoti, R. Kathayat, B. Sapkota  (*equal contribution)',
    origin: 'Grew out of my B.E. minor project on BiGRU compression, presented at ICT Day 2025.',
    question:
      'Compression papers report sparsity. Deployment cares about bytes on disk and milliseconds on a CPU. Which techniques actually shrink and speed up a small recurrent model?',
    did: [
      'Trained a 1.45M-parameter BiLSTM on 2 million Amazon reviews and noticed that 88% of its parameters sit in the word-embedding table, not in the recurrent layers that pruning targets.',
      'Compared lottery-ticket pruning, five embedding-compression strategies, three distillation objectives and four INT8 quantization paths under one protocol.',
      'Made BiLSTMs exportable to ONNX so INT8 inference could run on ONNX Runtime instead of PyTorch.',
    ],
    found: [
      'Pruning 97% of recurrent and dense weights costs about 0.27 accuracy points but does not shrink the stored model at all.',
      'Shrinking the vocabulary from 20k to 4k makes the model 3.4× smaller for 0.14 points.',
      'Stages do not stack: pruning plus vocabulary reduction costs roughly double the sum of their separate costs, and distillation only recovers part of it.',
      'The simplest pipeline wins. Vocabulary reduction then ONNX INT8 is 4.7× smaller (5.82 → 1.24 MB) at 94.14% vs 94.33%, 0.90 ms per review on one CPU thread.',
    ],
    readout: [
      ['Size', '5.82 → 1.24 MB'],
      ['Accuracy', '94.33 → 94.14%'],
      ['Latency', '0.90 ms / review'],
      ['ONNX vs PyTorch INT8', '3.6× faster'],
    ],
    figure: {
      caption: 'Stored model size',
      unit: ' MB',
      digits: 2,
      rows: [
        ['Baseline BiLSTM', 5.82],
        ['97% of weights pruned', 5.82],
        ['Vocabulary 20k → 4k', 1.73],
        ['Vocabulary 4k + ONNX INT8', 1.24],
      ],
      highlight: 3,
    },
    tags: ['PyTorch', 'ONNX Runtime', 'Lottery tickets', 'Distillation', 'INT8'],
    links: [
      ['Paper · arXiv:2612.11281', 'https://arxiv.org/abs/2612.11281'],
      ['Code', 'https://github.com/Bipin-km/bilstm-sentiment-compression'],
    ],
  },
  {
    id: 'manga',
    index: 'II',
    title: 'Benchmarking Manga Inpainting',
    subtitle: 'Pretrained, manga-tuned and from-scratch models at native resolution',
    status: 'Manuscript in preparation',
    statusTone: 'draft',
    role: 'First and corresponding author',
    authors: 'B. K. Marasini, N. K. Sah, R. Kathayat, R. Shakya',
    origin:
      'Started as MangaFillNet, my attempt to distil the LaMa inpainter into small GANs for manga restoration. Building a fair test for it turned into the paper.',
    question:
      'Manga translation tools erase text with LaMa-family inpainters, but nobody had compared inpainters on manga under one controlled protocol. Which route actually works at manga scale?',
    did: [
      'Built a native-resolution benchmark on 907 held-out Manga109-s pages: frozen, checksummed brush masks, edge F1 and LPIPS measured only inside the hole, Holm-corrected paired tests, title-clustered confidence intervals, and every contrast repeated on a second split.',
      'Evaluated 12 inpainting models: released LaMa checkpoints, a manga-specific system, two diffusion inpainters, and 6 models we trained ourselves.',
    ],
    found: [
      'Feed LaMa a white-filled hole instead of the zero fill it was trained on and it looks broken: edge F1 drops from 0.447 to 0.071, worse on 98% of crops. The model is fine; the evaluation was wrong.',
      'Scoring on downscaled, squashed pages makes our 6.8k-image fine-tune look equal to a model trained on 40× more data. At native resolution the gain disappears.',
      'Distillation is real: an 8.8M student beats its identical undistilled twin on every test title, and runs about 3× faster on GPU and 4× on CPU in a quarter of the memory of 51M LaMa.',
      'PSNR ranks models differently from structural and perceptual metrics, so it is a poor guide for line art.',
    ],
    readout: [
      ['Test pages', '907 held out'],
      ['Models compared', '12'],
      ['Fill pitfall (edge F1)', '0.447 → 0.071'],
      ['Distilled student', '8.8M · 3–4× faster'],
    ],
    figure: {
      caption: 'Same LaMa checkpoint, two hole conventions (edge F1)',
      unit: '',
      digits: 3,
      rows: [
        ['Zero fill (correct)', 0.447],
        ['White fill', 0.071],
      ],
      highlight: 1,
    },
    tags: ['PyTorch', 'LaMa', 'GANs', 'Diffusion', 'Distillation', 'Statistics'],
    links: [['Code and protocol', 'https://github.com/Bipin-km/benchmarking-manga-inpainting']],
  },
  {
    id: 'srn',
    index: 'III',
    title: 'Spiking Retentive Network',
    subtitle: 'Gate-free retention for energy-efficient spiking vision',
    status: 'Manuscript in preparation',
    statusTone: 'draft',
    role: 'Co-first author · B.E. major project',
    authors: 'D. S. Chaudhary*, B. K. Marasini*, K. Shrestha, R. Kathayat, S. Maharjan  (*equal contribution)',
    origin: 'Our B.E. major project at Thapathali Campus.',
    question:
      'Spiking networks promise multiplication-free inference, but spiking transformers bring back softmax attention and dense gates. Can token mixing stay binary and sparse end to end?',
    did: [
      'Replaced softmax self-attention with retention: binary queries, keys and values interact through a decay kernel, and RetNet’s multiplicative swish gate is removed, so every weight layer after the stem sees strictly binary input.',
      'Made the decay learnable per head and measured it on the 2-D token grid, with a centre–surround (difference-of-exponentials) kernel at two parameters per head.',
      'Carried a retention state across event frames for cross-time query–key interaction with O(1) memory in the number of timesteps. Parallel and recurrent forms give identical logits.',
    ],
    found: [
      'Trained from scratch: 95.70% on CIFAR-10, 80.03% on CIFAR-100 (+1.4 over Spikformer at the same size and timesteps), 84.40% on CIFAR10-DVS and 98.26% on DVS128 Gesture with 2.56M parameters.',
      '0.28–1.26 mJ per inference under a 45 nm energy model, with 82–92% of neuron activations silent.',
      'The learned decays form a multi-scale bank, from local operators to global ones, far from the inert fixed schedule they replace.',
    ],
    readout: [
      ['CIFAR-10', '95.70%'],
      ['CIFAR-100', '80.03%'],
      ['DVS128 Gesture', '98.26%'],
      ['Silent neurons', '82–92%'],
    ],
    figure: {
      caption: 'Top-1 accuracy by benchmark',
      unit: '%',
      digits: 2,
      rows: [
        ['CIFAR-10', 95.7],
        ['CIFAR-100', 80.03],
        ['CIFAR10-DVS', 84.4],
        ['DVS128 Gesture', 98.26],
      ],
      highlight: 3,
    },
    tags: ['Spiking NNs', 'RetNet', 'Neuromorphic', 'PyTorch'],
    links: [
      ['Code', 'https://github.com/Dharmendra016/Spiking-Retention-Network'],
      ['Technical summary (PDF)', 'https://drive.google.com/file/d/1L8AagK2PktnATU7IP3zPtqdAb5vqLA3J/view'],
    ],
  },
]

export const production = {
  title: 'StayNMeal',
  url: 'https://staynmeal.com',
  urlLabel: 'staynmeal.com',
  context: 'Built during my Software / AI internship at Itechnopad (remote), Jan to Aug 2026.',
  summary:
    'A live hospitality and booking platform. I worked across the whole stack, from the React frontend to the FastAPI services, the database, and the server it runs on.',
  pieces: [
    ['Frontend', 'React, TypeScript, Zustand state management'],
    ['Backend', 'FastAPI services, API encryption, a comprehensive test suite'],
    ['Data', 'PostgreSQL, Redis caching'],
    ['AI', 'Booking chatbot, automated image validation, duplicate checker'],
    ['Product', 'Tenant management module, secure financial transaction flows'],
    ['Ops', 'Docker on a Hetzner VPS via Coolify, CI/CD on Azure DevOps'],
  ],
  flow: ['React + TS', 'FastAPI', 'PostgreSQL · Redis', 'Docker · Coolify', 'Hetzner VPS'],
  practice: [
    ['Modular frontends', 'Typed React + TypeScript components with Zustand state management; reusable component architecture instead of copy-paste.'],
    ['Object-oriented by habit', 'Research code is engineered too: the SRN repository is a Python package of models, datasets, a trainer and evaluation modules (19 classes), driven by YAML configs and covered by tests.'],
    ['Tested and automated', 'A comprehensive test suite and a CI/CD pipeline on Azure DevOps, so every change is checked before it reaches the server.'],
    ['Secure by default', 'Encrypted API traffic and careful handling of payment and tenant data.'],
  ],
}

export const principles = [
  {
    n: '01',
    title: 'Measure the deployed thing',
    body: 'A 97%-sparse model that is the same size on disk has not been compressed. I report bytes, milliseconds and the hardware they were measured on.',
  },
  {
    n: '02',
    title: 'Audit the evaluation first',
    body: 'One wrong fill value made a state-of-the-art inpainter look useless. Before I trust a ranking, I check the inputs, the resolution and the metric.',
  },
  {
    n: '03',
    title: 'Design code to be changed',
    body: 'Small modules, clear object boundaries, typed interfaces and tests. Requirements move; good structure makes the next change cheap instead of scary.',
  },
  {
    n: '04',
    title: 'Own it in production',
    body: 'I have taken a product from React components to a Dockerised server with CI/CD and kept it running. Shipping, debugging and listening to users are part of the job.',
  },
]

export const experience = [
  {
    when: 'Jan – Aug 2026',
    what: 'Software / AI Intern',
    where: 'Itechnopad · remote',
    points: [
      'Built and deployed staynmeal.com: React + TypeScript frontend, FastAPI backend, PostgreSQL.',
      'Integrated an AI booking chatbot, automated image validation and a duplicate checker.',
      'Implemented tenant management and secure financial transaction flows; ran deployment on Hetzner with Coolify and Azure DevOps CI/CD.',
    ],
  },
  {
    when: 'Graduated May 2026',
    what: 'B.E. Computer Engineering',
    where: 'Thapathali Campus, Tribhuvan University',
    points: [
      'Passed with Distinction, aggregate 80.74%.',
      'Minor project on sentiment-model compression: presented at ICT Day 2025, later accepted at NCCI 2026.',
      'Major project: the Spiking Retentive Network.',
    ],
  },
  {
    when: 'Jan – May 2023',
    what: 'Freelance Front-End Developer',
    where: 'Josh Lifestyle · remote',
    points: ['Reusable ReactJS component architecture and responsive layouts for an e-commerce platform.'],
  },
]

export const credentials = [
  ['Licensed engineer', 'Er. title, Nepal'],
  ['Distinction', 'B.E. aggregate 80.74%'],
  ['NCCI 2026', 'Paper accepted · conference 21 Dec'],
  ['ICT Day 2025', 'Minor project presented'],
]

export const more = [
  {
    title: 'PragyaBin',
    tag: '1st place · June 2025',
    detail:
      'AI-assisted smart waste-management prototype with hardware and a demo app, built at the “Bin There, Hacked That!” hackathon. I led the team and designed the waste-tracking and sorting logic.',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7337434523732787200/',
    linkLabel: 'Post',
  },
  {
    title: 'Listing search chatbot',
    tag: 'LLM + RAG',
    detail:
      'Answers questions over about 50 rental listings: retrieval through LangChain, embeddings in PostgreSQL + pgvector, answers from a local LLM via Ollama. A small end-to-end experiment, not a product.',
    link: null,
  },
  {
    title: 'Emergency Rescue Coordination',
    tag: 'Sagarmatha Hacks',
    detail: 'Real-time disaster-response platform in ReactJS for coordinating relief efforts.',
    link: null,
  },
]

export const toolbox = [
  {
    group: 'Software engineering',
    items: ['Object-oriented design', 'Design patterns', 'Data structures & algorithms', 'REST API design', 'Testing', 'Git workflows & code review'],
  },
  {
    group: 'Efficient ML',
    items: ['Pruning (lottery tickets)', 'Knowledge distillation', 'Quantization (PTQ, QAT, INT8)', 'ONNX Runtime', 'Spiking neural networks', 'Neural architecture search'],
  },
  {
    group: 'Models & research',
    items: ['PyTorch', 'TensorFlow', 'GANs and inpainting', 'Diffusion models', 'RNNs and retention', 'Paired statistics'],
  },
  {
    group: 'Product engineering',
    items: ['React', 'TypeScript', 'FastAPI', 'Node.js', 'PostgreSQL', 'Redis', 'Tailwind CSS'],
  },
  {
    group: 'Infrastructure',
    items: ['Docker', 'Linux', 'Git', 'CI/CD (Azure DevOps)', 'Coolify on Hetzner', 'AWS'],
  },
  {
    group: 'Languages',
    items: ['Python', 'C++', 'TypeScript / JavaScript', 'SQL', 'Rust (learning)'],
  },
]

export const contact = {
  headline: 'Let’s build something efficient.',
  body:
    'I’m looking for full-time software, full-stack, ML / AI, forward-deployed or research-engineering roles, remote or in the Kathmandu Valley, and I can start immediately. I care about the problem more than the title: product features, data pipelines, automation, model optimisation.',
}
