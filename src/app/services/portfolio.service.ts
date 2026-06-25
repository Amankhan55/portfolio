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

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  public readonly personalInfo = signal({
    name: 'Amanulla Khan',
    title: 'Frontend Architect & UI Lead',
    email: 'amanullakhan0802@outlook.com',
    phone: '+91 9163700627',
    location: 'Kolkata, India 700157',
    summary: 'Frontend Developer and UI/Tech Lead with over 9 years of experience building enterprise-level web applications using Angular, TypeScript, and modern UI frameworks. Proven track record of leading cross-functional teams, establishing modular front-end architectures, and optimizing development workflows with AI-assisted productivity tools. Experienced in REST API integration, micro-frontends, Node.js, and cloud services.',
    github: 'https://github.com/Amankhan55',
    linkedin: 'https://www.linkedin.com/in/amanulla-khan-0802/'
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
        'Micro Frontend Design'
      ]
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
        'Java Spring Boot Integration'
      ]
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
        'AI Refactoring & Workflows'
      ]
    },
    {
      name: 'Leadership & Methodology',
      icon: 'users',
      skills: [
        'UI Team Leadership (4+ years)',
        'Sprint Planning & Agile (Scrum)',
        'Peer Mentorship',
        'Code Reviews',
        'CI/CD Pipelines (Jira, Confluence)'
      ]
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
        'npm'
      ]
    }
  ]);

  public readonly experiences = signal<Job[]>([
    {
      id: 'cognizant',
      role: 'Senior Associate / UI Lead',
      company: 'Cognizant',
      location: 'Kolkata, India',
      period: '02/2025 - Current',
      highlights: [
        'Led frontend development of enterprise web applications using Angular (v16 to v18), emphasizing modular architecture and performance optimization.',
        'Served as UI Lead for cross-functional teams, managing code reviews, enforcing best practices, and mentoring developers to ensure high-quality feature delivery.',
        'Integrated backend APIs (Java Spring Boot, serverless Node.js) with AWS services like S3 and OpenSearch to drive critical project features.',
        'Implemented responsive design, reusable core component libraries, and accessibility standards to enhance end-user experience across platforms.'
      ],
      technologies: ['Angular 18', 'TypeScript', 'RxJS', 'Node.js', 'AWS S3', 'AWS OpenSearch']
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
        'Mentored junior developers, conducted thorough peer reviews, and actively improved frontend development practices across the entire team.'
      ],
      technologies: ['Angular 14-16', 'TypeScript', 'SCSS', 'RxJS', 'CI/CD Pipelines', 'Webpack', 'Agile']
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
        'Established a strong frontend architecture and fostered effective team collaboration throughout career progression.'
      ],
      technologies: ['AngularJS', 'Angular 8', 'TypeScript', 'JavaScript', 'Bootstrap', 'RESTful APIs']
    }
  ]);

  public readonly accomplishments = signal<Accomplishment[]>([
    {
      title: 'Global Automotive Platform',
      description: 'Led UI development for a major global automotive platform using Angular and AWS, resulting in significant gains in application speed and scalability.',
      tag: 'Architecture'
    },
    {
      title: 'Parallel Multi-Project Delivery',
      description: 'Successfully managed and delivered two high-priority Angular projects in parallel at PwC, meeting tight deadlines with zero-defect quality.',
      tag: 'Leadership'
    },
    {
      title: '30% Efficiency Boost',
      description: 'Mentored frontend teams and introduced reusable component libraries that boosted overall development efficiency by up to 30%.',
      metric: '30%',
      tag: 'Productivity'
    },
    {
      title: 'Legacy Code Modernization',
      description: 'Spearheaded legacy migrations from AngularJS to modern Angular versions, modernizing code structures and resolving performance bottlenecks.',
      tag: 'Engineering'
    }
  ]);
}
