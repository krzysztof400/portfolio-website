interface Project {
  title: string
  description: string
  href: string
}

export const projects: readonly Project[] = [
  {
    title: 'Statistical Arbitrage Engine',
    description: 'My bachelor’s thesis project. I’m building a low-latency C++20 engine for signal processing and paper execution, with a Python backtester for researching strategies.',
    href: 'https://github.com/krzysztof400/statistical_arbitrage',
  },
  {
    title: 'Compiler',
    description: 'A compiler for a virtual machine, with shift-based multiplication and division. Constant folding, strength reduction, and peephole rewrites cut benchmark execution cost by 23%.',
    href: 'https://github.com/krzysztof400/Compiler',
  },
  {
    title: 'ELIZA Chatbot',
    description: 'A rule-based chatbot that talks about movies in the terminal. It uses pattern matching to interpret input and remembers details from the conversation.',
    href: 'https://github.com/krzysztof400/elizaChatbot',
  },
  {
    title: 'LeetCode Portfolio',
    description: 'A collection of LeetCode solutions in Java, C++, and Python.',
    href: 'https://github.com/krzysztof400/Leetcode',
  },
]

export interface TimelineEntry {
  title: string
  organization: string
  period: string
  description?: string
}

interface EducationEntry extends TimelineEntry {
  courses?: readonly string[]
}

export interface Job extends Omit<TimelineEntry, 'description'> {
  bullets: readonly string[]
}

export const experience: readonly Job[] = [
  {
    title: 'Software Engineering Intern',
    organization: 'Point72',
    period: 'Jul 2026 – Oct 2026',
    bullets: [
      'Added two derivative types to a real-time simulator so more than 100 portfolio managers could test capital allocations against live data.',
      'Mapped dependencies across a legacy margin engine and shipped changes while maintaining its 99.9% service objective for daily calculations.',
      'Provisioned Kafka topics to move data between services.',
      'Maintained CI/CD pipelines across GitHub Actions, Bitbucket, and Jenkins, and integrated SonarQube checks.',
    ],
  },
  {
    title: 'Python Developer',
    organization: 'Nokia',
    period: 'Jul 2025 – Jun 2026',
    bullets: [
      'Redesigned the test lab for more than 120 5G devices, retiring over 100 proxy VMs and cutting setup time by 40%.',
      'Updated the Django and Vue lab tools and simplified firmware flashing to reduce wait times.',
      'Synchronized device clocks with NTP across power cycles so engineers could match logs when debugging.',
    ],
  },
  {
    title: 'Private Tutor',
    organization: 'Self-employed',
    period: 'Sep 2023 – Present',
    bullets: [
      'Tutored students in math, physics, and history for up to 20 hours a week while studying.',
      'Advertised lessons and managed scheduling independently.',
    ],
  },
  {
    title: 'Ice cream salesperson',
    organization: 'Lody maślice :)',
    period: 'Jul 2023 – Aug 2023',
    bullets: [
      'self-explanatory',
    ],
  },
  {
    title: 'Fundraiser',
    organization: 'Greenpeace',
    period: 'Jun 2022 – Aug 2022',
    bullets: ['Explained Greenpeace’s work to people on the street and recruited donors.'],
  },
]

export const education: readonly EducationEntry[] = [
  {
    title: 'Bachelor of Engineering in Algorithmic Informatics',
    organization: 'Wrocław University of Science and Technology',
    period: 'Oct 2023 – Mar 2027 (expected)',
    description: 'Thesis on a low-latency signal processing pipeline for statistical arbitrage.',
    courses: [
      'Algorithms & Data Structures',
      'Discrete Optimization',
      'Metaheuristic Algorithms',
      'Haskell (Functional Programming)',
      'Numerical Analysis',
      'Discrete Mathematics',
      'Topology',
      'Graph Theory',
      'Embedded systems',
    ],
  },
  {
    title: 'Interdisciplinary Studies: Culture and humanity, Physics, Economy',
    organization: 'University of Wrocław',
    period: 'Oct 2026 – Jul 2029 (expected)',
    courses: [
      'Mechanic',
      'History of culture and civilisation',
      'Microeconomy',
      'Macroeconomy',
      'Finance',
    ],
  },
  {
    title: 'Erasmus+ Exchange Semester',
    organization: 'ESIEE Paris',
    period: 'Fall 2024',
    courses: [
      'Advanced Linux Operating Systems',
      'HPC and Distributed Programming',
      'Optimal Estimation and Control',
      'Software Security',
      'System Security',
    ],
  },
]
