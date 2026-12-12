export const profile = {
  name: 'Orgil Batbileg',
  handle: 'mad-osohito',
  location: 'Ulaanbaatar, Mongolia',
  github: 'https://github.com/mad-osohito',
  source: 'https://github.com/mad-osohito/CV',
  linkedin: 'https://www.linkedin.com/in/orgil-batbileg-b418952a5/',
  email: 'osohitooss@gmail.com',
  art: 'https://www.deviantart.com/orgilbatbileg',
  previousGithub: 'https://github.com/Whatevahappens',
}

export const experience = [
  {
    company: 'Grapecity Mongolia', role: 'Data Analyst', focus: 'Machine learning & computer vision', period: 'Nov 2026 — Present', current: true,
    description: 'Analytics & Intelligence Division. Developing and evaluating machine learning components for financial technology applications.',
    highlights: [
      'Train and evaluate computer vision models for document detection and optical character recognition (OCR).',
      'Investigate face matching and liveness detection for identity verification.',
      'Benchmark locally hosted language models for reasoning and coding tasks.',
    ],
    stack: ['Python', 'PyTorch', 'Computer vision', 'OCR', 'Local LLMs'],
  },
  {
    company: 'Netcapital Financial Group', role: 'Special Assets Data Analyst', focus: 'AI automation & data analytics', period: 'Sep — Nov 2026',
    description: 'Developed AI-assisted workflows and data processing systems for financial operations.',
    highlights: [
      'Built AI agents for document processing, information retrieval and workflow automation.',
      'Optimized backend API performance and evaluated OCR pipelines for real-world data.',
      'Fine-tuned small language models for SQL-oriented tasks and supported staff adoption of AI tools.',
    ],
    stack: ['Python', 'SQL', 'REST APIs', 'AI agents', 'SLM fine-tuning'],
  },
  {
    company: 'M Bank', role: 'System Maintenance / Automation Intern', focus: 'System log analysis & anomaly detection', period: 'Jun — Aug 2026',
    description: 'Paid internship through the MCS Internship program, focusing on system maintenance, log analysis and automation.',
    highlights: [
      'Analyzed system logs to identify abnormal patterns.',
      'Developed an Isolation Forest-based anomaly detection tool.',
      'Wrote scripts for detailed anomaly analysis and root-cause identification.',
      'Reported analytical findings to the system support team.',
    ],
    stack: ['Python', 'Drain3', 'Word2Vec', 'Isolation Forest', 'Log analysis'],
  },
  {
    company: 'E-Mongol Academy', role: 'Backend Developer Intern', focus: 'Backend engineering', period: 'Internship',
    description: 'Contributed backend features to a property management system under the guidance of senior developers.',
    highlights: ['Implemented secure backend functionality using Java, Spring Boot and JWT authentication.'],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'MongoDB'],
  },
]

export const projects = [
  {
    name: 'Intelligent Asset Management', kind: 'Bachelor’s thesis · 2026', mark: '01', type: 'Academic project',
    description: 'A full-stack mobile/web system that automates institutional asset auditing with computer vision, comparing detections with inventory records to identify discrepancies.',
    details: 'Designed the detection pipeline, API services, database and user interface as an integrated system.',
    metrics: [['86.2%', 'Precision'], ['80.0%', 'Recall'], ['83.0%', 'F1 score']],
    stack: ['YOLO', 'PyTorch', 'Go / Gin', 'FastAPI', 'React', 'PostgreSQL', 'Docker'],
  },
  {
    name: 'AI workflow automation', kind: 'Professional work · 2026', mark: '02', type: 'Private work',
    description: 'AI-assisted document processing, information retrieval, OCR and financial operations workflows.',
    details: 'Focused on automation, latency reduction, validation and practical integration into existing systems.',
    stack: ['Python', 'LLMs', 'AI agents', 'REST APIs', 'SQL'],
  },
  {
    name: 'Local language model evaluation', kind: 'Professional work · 2026', mark: '03', type: 'Private work',
    description: 'Evaluating small language models on reasoning, coding and structured data tasks, with an interest in local deployment and reproducible benchmarking.',
    details: 'Compare model behavior, reliability and resource requirements rather than relying on a single accuracy score.',
    stack: ['SLMs', 'Ollama', 'Fine-tuning', 'Benchmarking'],
  },
  {
    name: 'CV / portfolio', kind: 'Personal project', mark: '04', type: 'Public repository',
    description: 'A lightweight, responsive portfolio built with React and Vite. No backend, tracking scripts or remote font dependencies.',
    details: 'The source is publicly viewable on GitHub.',
    stack: ['React', 'Vite', 'CSS'],
    url: profile.source,
  },
]

export const skills = [
  ['Machine learning', ['PyTorch', 'Model training', 'Fine-tuning', 'Model evaluation', 'Object detection', 'OCR']],
  ['Language models', ['Local inference', 'SLMs', 'AI agents', 'Ollama', 'Benchmarking']],
  ['Programming', ['Python', 'Go', 'Java', 'C++', 'C#', 'TypeScript', 'SQL']],
  ['Systems & backend', ['FastAPI', 'Gin', 'Spring Boot', 'REST APIs', 'JWT', 'Docker']],
  ['Data & web', ['PostgreSQL', 'MongoDB', 'MS SQL Server', 'React', 'HTML / CSS']],
  ['Tools & platforms', ['Git', 'GitHub', 'Linux', 'Arch Linux', 'EndeavourOS', 'Windows']],
]

export const achievements = [
  ['Best Graduate Award', 'School-level award.'],
  ['School Mathematics Olympiad', '1st place in Grades 7 and 12.'],
  ['EnglishScore', 'C1 overall, score 510.'],
]
