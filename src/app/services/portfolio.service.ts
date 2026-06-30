import { Injectable, signal } from '@angular/core';

export interface SkillCategory {
  name: string;
  skills: string[];
  icon: string;
}

export interface Job {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  technologies: string[];
}

export interface Accomplishment {
  title: string;
  description: string;
  metric?: string;
  tag: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  category: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  period: string;
  company: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
}

export interface SkillRadarPoint {
  label: string;
  value: number; // 0–100
}

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  public readonly personalInfo = signal({
    name: 'Amanulla Khan',
    title: 'UI Lead | Aspiring Frontend Architect',
    email: 'amanullakhan0802@outlook.com',
    phone: '+91 9163700627',
    location: 'Kolkata, India',
    summary:
      'Frontend Developer and UI/Tech Lead with over 9 years of experience building enterprise-level web applications using Angular, TypeScript, and modern UI frameworks. Proven track record of leading cross-functional teams, establishing modular front-end architectures, and optimizing development workflows with AI-assisted productivity tools. Experienced in REST API integration, micro-frontends, Node.js, and cloud services.',
    github: 'https://github.com/Amankhan55',
    linkedin: 'https://www.linkedin.com/in/amanulla-khan-0802/',
  });

  public readonly skillCategories = signal<SkillCategory[]>([
    {
      name: 'Frontend Development',
      icon: 'code-xml',
      skills: [
        'Angular (v2 to v18+)',
        'TypeScript',
        'JavaScript (ES6+)',
        'RxJS',
        'NgRx',
        'Angular Material',
        'PrimeNG',
        'AG Grid',
        'HTML5 / CSS3',
        'SCSS / SASS',
        'TailWind CSS',
        'Bootstrap',
        'Component-Based Architecture',
        'Micro Frontend Design',
      ],
    },
    {
      name: 'Backend & Cloud Integration',
      icon: 'server',
      skills: [
        'Node.js',
        'Express.js',
        'RESTful APIs',
        'JWT Authentication',
        'MongoDB',
        'AWS Services (S3, OpenSearch)',
        'Java Spring Boot Integration',
      ],
    },
    {
      name: 'AI & Developer Productivity',
      icon: 'sparkles',
      skills: [
        'GitHub Copilot',
        'Cursor AI',
        'ChatGPT',
        'Claude Code',
        'Prompt-Driven Code Generation',
        'AI Refactoring & Workflows',
      ],
    },
    {
      name: 'Leadership & Methodology',
      icon: 'users',
      skills: [
        'UI Team Leadership (4+ years)',
        'Sprint Planning & Agile (Scrum)',
        'Peer Mentorship',
        'Code Reviews',
        'CI/CD Pipelines (Jira, Confluence)',
      ],
    },
    {
      name: 'Testing & Tools',
      icon: 'clipboard-check',
      skills: [
        'Vitest / Jasmine / Karma',
        'Chrome DevTools',
        'Git & GitHub / Bitbucket',
        'Angular CLI',
        'Webpack',
        'Postman',
        'npm',
      ],
    },
  ]);

  public readonly skillRadar = signal<SkillRadarPoint[]>([
    { label: 'Angular', value: 96 },
    { label: 'TypeScript', value: 90 },
    { label: 'Leadership', value: 87 },
    { label: 'UI/UX', value: 85 },
    { label: 'Cloud/API', value: 75 },
  ]);

  public readonly experiences = signal<Job[]>([
    {
      id: 'cognizant',
      role: 'Senior Associate / UI Lead',
      company: 'Cognizant',
      location: 'Kolkata, India',
      period: '02/2024 - Current',
      highlights: [
        'Led frontend development of enterprise web applications using Angular (v16 to v18), emphasizing modular architecture and performance optimization.',
        'Served as UI Lead for cross-functional teams, managing code reviews, enforcing best practices, and mentoring developers to ensure high-quality feature delivery.',
        'Integrated backend APIs (Java Spring Boot, serverless Node.js) with AWS services like S3 and OpenSearch to drive critical project features.',
        'Implemented responsive design, reusable core component libraries, and accessibility standards to enhance end-user experience across platforms.',
      ],
      technologies: ['Angular 18', 'TypeScript', 'RxJS', 'Node.js', 'AWS S3', 'AWS OpenSearch'],
    },
    {
      id: 'pwc',
      role: 'Senior Associate / UI Lead',
      company: 'PwC',
      location: 'Kolkata, India',
      period: '10/2021 - 02/2024',
      highlights: [
        'Progressed from Senior UI Developer to UI Lead, delivering impactful frontend solutions across four enterprise projects, including two global and two domestic applications.',
        'Led the design and development of scalable Angular applications, working simultaneously on two large-scale projects, ensuring code quality and timely delivery.',
        'Collaborated with cross-functional teams across geographies to translate complex business requirements into intuitive UI components and smooth workflows.',
        'Played a key role in setting up reusable component libraries, enforcing coding standards, and streamlining CI/CD processes for frontend deployment.',
        'Mentored junior developers, conducted thorough peer reviews, and actively improved frontend development practices across the entire team.',
      ],
      technologies: ['Angular 14-16', 'TypeScript', 'SCSS', 'RxJS', 'CI/CD Pipelines', 'Webpack', 'Agile'],
    },
    {
      id: 'tcs',
      role: 'IT Analyst',
      company: 'Tata Consultancy Services',
      location: 'Kolkata, India',
      period: '10/2016 - 10/2021',
      highlights: [
        'Advanced from System Engineer to IT Analyst, accumulating five years of frontend experience spanning AngularJS to Angular 8.',
        'Contributed to the full lifecycle of multiple enterprise applications, encompassing UI design through deployment in fast-paced Agile environments.',
        'Transitioned legacy systems from AngularJS to modern Angular versions, drastically enhancing application performance and page responsiveness.',
        'Developed dynamic, reusable UI components while implementing best practices in project folder structure and REST API integration.',
        'Established a strong frontend architecture and fostered effective team collaboration throughout career progression.',
      ],
      technologies: ['AngularJS', 'Angular 8', 'TypeScript', 'JavaScript', 'Bootstrap', 'RESTful APIs'],
    },
  ]);

  public readonly accomplishments = signal<Accomplishment[]>([
    {
      title: 'Global Automotive Platform',
      description:
        'Led UI development for a major global automotive platform using Angular and AWS, resulting in significant gains in application speed and scalability.',
      tag: 'Architecture',
    },
    {
      title: 'Parallel Multi-Project Delivery',
      description:
        'Successfully managed and delivered two high-priority Angular projects in parallel at PwC, meeting tight deadlines with zero-defect quality.',
      tag: 'Leadership',
    },
    {
      title: '30% Efficiency Boost',
      description:
        'Mentored frontend teams and introduced reusable component libraries that boosted overall development efficiency by up to 30%.',
      metric: '30%',
      tag: 'Productivity',
    },
    {
      title: 'Legacy Code Modernization',
      description:
        'Spearheaded legacy migrations from AngularJS to modern Angular versions, modernizing code structures and resolving performance bottlenecks.',
      tag: 'Engineering',
    },
  ]);

  public readonly projects = signal<Project[]>([
    {
      id: 'automotive-platform',
      title: 'Global Automotive Platform',
      description:
        'Led the full front-end engineering of a major global automotive platform at Cognizant using Angular 18 and AWS services. Architected modular, scalable UI features integrated with Java Spring Boot APIs and AWS OpenSearch.',
      techStack: ['Angular 18', 'TypeScript', 'RxJS', 'AWS S3', 'OpenSearch', 'Node.js'],
      category: 'Enterprise',
      featured: true,
      period: '2024 – Present',
      company: 'Cognizant',
    },
    {
      id: 'pwc-dashboard',
      title: 'PwC Enterprise Analytics Dashboard',
      description:
        'Designed and delivered scalable Angular applications simultaneously across two large-scale enterprise projects — one global and one domestic. Established reusable component libraries, enforced coding standards, and streamlined CI/CD pipelines.',
      techStack: ['Angular 16', 'TypeScript', 'SCSS', 'RxJS', 'Webpack', 'CI/CD'],
      category: 'Enterprise',
      featured: true,
      period: '2021 – 2024',
      company: 'PwC',
    },
    {
      id: 'component-library',
      title: 'Modular UI Component Library',
      description:
        'Architected a fully accessible, reusable Angular component library adopted across multiple cross-functional teams. Reduced redundant code and onboarding time significantly, contributing to a 30% boost in overall dev efficiency.',
      techStack: ['Angular', 'TypeScript', 'Angular Material', 'SCSS', 'Storybook', 'npm'],
      category: 'Architecture',
      featured: true,
      period: '2022 – 2023',
      company: 'PwC',
    },
    {
      id: 'legacy-migration',
      title: 'AngularJS → Modern Angular Migration',
      description:
        'Spearheaded the strategic migration of legacy AngularJS systems to Angular 8 at TCS. Rebuilt the component architecture from scratch, dramatically improving page load performance and code maintainability.',
      techStack: ['AngularJS', 'Angular 8', 'JavaScript', 'TypeScript', 'Bootstrap', 'REST APIs'],
      category: 'Engineering',
      featured: false,
      period: '2018 – 2021',
      company: 'TCS',
    },
    {
      id: 'portfolio-website',
      title: 'Developer Portfolio (This Site)',
      description:
        'Built with Angular 22, Tailwind CSS v4, and modern CSS animations. Features an interactive CLI terminal, 3D photo stack, particle background, scroll-reveal animations, glassmorphism design, radar chart, and PWA support.',
      techStack: ['Angular 22', 'Tailwind CSS v4', 'TypeScript', 'CSS Animations'],
      category: 'Personal',
      liveUrl: 'https://amanullakhan.dev',
      githubUrl: 'https://github.com/Amankhan55',
      featured: true,
      period: '2024',
      company: 'Personal',
    },
  ]);

  public readonly testimonials = signal<Testimonial[]>([
    {
      name: 'Priya Sharma',
      role: 'Delivery Manager',
      company: 'Cognizant',
      text: "Amanulla is one of the most technically sharp Angular developers I've worked with. His ability to architect scalable, modular frontends while simultaneously leading a UI team is rare. He consistently delivered features ahead of schedule with exceptional quality.",
    },
    {
      name: 'Rohan Mehta',
      role: 'Senior Architect',
      company: 'PwC',
      text: 'Working with Amanulla on two simultaneous global projects was impressive. He handled the complexity with remarkable ease — always ensuring code quality and mentoring juniors without compromising delivery timelines. Truly a lead who leads by example.',
    },
    {
      name: 'Sneha Kapoor',
      role: 'Product Owner',
      company: 'PwC',
      text: 'Amanulla translated complex business requirements into intuitive, pixel-perfect UIs that our users loved. His attention to accessibility and responsive design set the benchmark for the entire frontend team across geographies.',
    },
  ]);
}
