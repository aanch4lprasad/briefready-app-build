export const PROJECT_TYPES = ['website', 'mobile-app', 'design-job'] as const
export type ProjectType = (typeof PROJECT_TYPES)[number]

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  website: 'Website',
  'mobile-app': 'Mobile App',
  'design-job': 'Design Job',
}

export type Priority = 'high' | 'medium' | 'low'

export interface ChecklistItem {
  id: string
  label: string
  description: string
  priority: Priority
  question: string
}

export const CHECKLISTS: Record<ProjectType, ChecklistItem[]> = {
  website: [
    {
      id: 'goal',
      label: 'Purpose & audience',
      description: 'What the site is for and who it is meant to reach',
      priority: 'high',
      question:
        'Could you share the main goal of the website and who your ideal visitors are?',
    },
    {
      id: 'pages',
      label: 'Pages & structure',
      description: 'Which pages or sections the site needs',
      priority: 'high',
      question:
        'Which pages would you like on the site (for example Home, About, Services, Contact)?',
    },
    {
      id: 'features',
      label: 'Core features',
      description: 'Functionality like forms, booking, galleries, search, login',
      priority: 'high',
      question:
        'Are there specific features you need, such as a contact form, booking, a gallery, or user login?',
    },
    {
      id: 'deadline',
      label: 'Deadline',
      description: 'A concrete launch or delivery date',
      priority: 'high',
      question: 'Is there a specific date you would like the website to go live by?',
    },
    {
      id: 'content',
      label: 'Content ownership',
      description: 'Who provides text, photos, and other content',
      priority: 'medium',
      question:
        'Will you be providing the text and images, or would you like help creating them?',
    },
    {
      id: 'budget',
      label: 'Budget',
      description: 'Budget range for the project',
      priority: 'medium',
      question: 'Do you have a budget range in mind for this project?',
    },
    {
      id: 'branding',
      label: 'Branding & visual style',
      description: 'Logo, colours, fonts, or reference sites',
      priority: 'medium',
      question:
        'Do you have an existing logo, brand colours, or a few websites whose style you like?',
    },
    {
      id: 'devices',
      label: 'Devices',
      description: 'Mobile, tablet, and desktop expectations',
      priority: 'medium',
      question:
        'Should the site be optimised for mobile phones as well as desktop computers?',
    },
    {
      id: 'integrations',
      label: 'Integrations',
      description: 'Payments, CMS, analytics, social media, email tools',
      priority: 'low',
      question:
        'Does the site need to connect to anything else, such as payments, social media, or an email newsletter?',
    },
    {
      id: 'hosting',
      label: 'Domain & hosting',
      description: 'Whether a domain and hosting already exist',
      priority: 'low',
      question: 'Do you already own a domain name and hosting, or should we set those up?',
    },
    {
      id: 'maintenance',
      label: 'Post-launch updates',
      description: 'Who updates and maintains the site after launch',
      priority: 'low',
      question:
        'After launch, would you like to update the content yourself or have ongoing support?',
    },
  ],
  'mobile-app': [
    {
      id: 'platforms',
      label: 'Target platforms',
      description: 'iOS, Android, web, or a combination',
      priority: 'high',
      question: 'Should this app work on Android, iOS, web browsers, or all of them?',
    },
    {
      id: 'core-flow',
      label: 'Core user flow',
      description: 'The main steps a user takes in the app',
      priority: 'high',
      question:
        'Could you walk me through the main steps a user should take, from opening the app to finishing their task?',
    },
    {
      id: 'payments',
      label: 'Payments',
      description: 'In-app payment versus offline or no payment',
      priority: 'high',
      question:
        'Should users pay inside the app, or only place requests and pay another way?',
    },
    {
      id: 'deadline',
      label: 'Deadline',
      description: 'A concrete delivery or launch date',
      priority: 'high',
      question: 'Is there a specific date you need the app to be ready by?',
    },
    {
      id: 'accounts',
      label: 'User accounts',
      description: 'Whether users sign up, log in, or use it as guests',
      priority: 'medium',
      question: 'Do users need to create an account, or can they use the app as guests?',
    },
    {
      id: 'admin',
      label: 'Admin & management',
      description: 'Who manages data, orders, or content on the business side',
      priority: 'medium',
      question:
        'Who will manage things on your side (orders, content, users), and do they need a dashboard?',
    },
    {
      id: 'existing-content',
      label: 'Existing content & data',
      description: 'Menus, catalogues, or data that already exist digitally',
      priority: 'medium',
      question:
        'Do you already have the content the app needs (menu, products, listings) in a digital format?',
    },
    {
      id: 'budget',
      label: 'Budget',
      description: 'Budget range for the project',
      priority: 'medium',
      question: 'Do you have a budget range in mind for this app?',
    },
    {
      id: 'branding',
      label: 'Branding & visual style',
      description: 'Logo, colours, or reference apps',
      priority: 'low',
      question: 'Do you have a logo, brand colours, or apps whose look you like?',
    },
    {
      id: 'notifications',
      label: 'Notifications & offline',
      description: 'Push notifications or offline behaviour',
      priority: 'low',
      question:
        'Should the app send notifications (for example order updates), or work without internet?',
    },
    {
      id: 'publishing',
      label: 'App store publishing',
      description: 'Who handles store accounts and submission',
      priority: 'low',
      question:
        'Do you have Apple / Google developer accounts, or should publishing to the stores be included?',
    },
  ],
  'design-job': [
    {
      id: 'deliverables',
      label: 'Deliverables',
      description: 'Exactly which assets need to be designed',
      priority: 'high',
      question:
        'Could you list exactly which designs you need (for example logo, posters, social posts)?',
    },
    {
      id: 'formats',
      label: 'Formats & sizes',
      description: 'Dimensions, file types, print or digital',
      priority: 'high',
      question:
        'What sizes and file formats do you need, and will they be used for print, digital, or both?',
    },
    {
      id: 'deadline',
      label: 'Deadline',
      description: 'A concrete delivery date',
      priority: 'high',
      question: 'Is there a specific date you need the final files by?',
    },
    {
      id: 'audience',
      label: 'Target audience',
      description: 'Who the design should appeal to',
      priority: 'medium',
      question: 'Who is the main audience these designs should appeal to?',
    },
    {
      id: 'brand',
      label: 'Brand guidelines',
      description: 'Existing logo, colours, fonts, or guidelines',
      priority: 'medium',
      question: 'Do you have brand guidelines, colours, or fonts I should follow?',
    },
    {
      id: 'references',
      label: 'Style references',
      description: 'Examples of designs the client likes or dislikes',
      priority: 'medium',
      question: 'Could you share two or three examples of designs you like (or dislike)?',
    },
    {
      id: 'copy',
      label: 'Copy & assets',
      description: 'Who provides text, photos, or illustrations',
      priority: 'medium',
      question:
        'Will you provide the text and images to include, or should I source or write them?',
    },
    {
      id: 'budget',
      label: 'Budget',
      description: 'Budget range for the work',
      priority: 'medium',
      question: 'Do you have a budget range in mind for this work?',
    },
    {
      id: 'revisions',
      label: 'Revision rounds',
      description: 'How many rounds of changes are included',
      priority: 'low',
      question: 'How many rounds of revisions would you expect before final approval?',
    },
    {
      id: 'usage',
      label: 'Usage & ownership',
      description: 'Where the designs will be used and who owns the files',
      priority: 'low',
      question:
        'Where will these designs be used, and do you need the editable source files?',
    },
  ],
}

export const PRIORITY_RANK: Record<Priority, number> = { high: 0, medium: 1, low: 2 }
