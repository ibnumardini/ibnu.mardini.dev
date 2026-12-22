export interface SocialLink {
	label: string;
	url: string;
	icon: string;
}

export interface SkillGroup {
	category: string;
	items: string[];
}

export interface ExperienceEntry {
	company: string;
	companyUrl?: string;
	role: string;
	dates: string;
	bullets: string[];
}

export interface Project {
	title: string;
	description: string;
	tags: string[];
	repoUrl: string;
	liveUrl?: string;
	pinned?: boolean;
	images?: { src: string; caption?: string }[];
	type: string;
}

export interface EducationEntry {
	institution: string;
	institutionUrl?: string;
	program: string;
	dates: string;
}

export interface CertificationEntry {
	name: string;
	issuer: string;
	year: string;
	credentialUrl?: string;
}

export interface ExternalLink {
	title: string;
	description: string;
	url: string;
	icon: string;
}

export type NoteCategory = 'quote' | 'snippet' | 'config';

export interface Note {
	category: NoteCategory;
	text: string;
}

export const profile = {
	name: 'Muhammad Fatkurozi',
	username: 'ibnumardini',
	title: 'Software Engineer | Full-stack Developer | Back-end Specialist',
	summary:
		`Software Engineer with ${(new Date().getFullYear() - 2019) - 1}+ years of experience specializing in high-scale REST APIs, distributed systems, and modern back-end stacks (Go, TypeScript, Laravel). Experienced in leading back-end teams, optimizing infrastructure, and delivering reliable production systems.`,
	location: 'Yogyakarta, Indonesia',
	cvUrl: 'https://docs.google.com/document/d/10jEKHz9dVOidL-HIlIyVba3p2lmTQHJpcHN6k5EHW34/export?format=pdf',
	socials: [
		{ label: 'Email', url: 'mailto:work.ibnumardini@gmail.com', icon: 'tabler:mail' },
		{ label: 'GitHub', url: 'https://github.com/ibnumardini', icon: 'tabler:brand-github' },
		{ label: 'X', url: 'https://x.com/ibnumardini', icon: 'tabler:brand-x' },
		{ label: 'Facebook', url: 'https://fb.com/ibnumardini/', icon: 'tabler:brand-facebook' },
		{ label: 'Instagram', url: 'https://instagram.com/ibnu.mardini.dev/', icon: 'tabler:brand-instagram' },
		{ label: 'LinkedIn', url: 'https://linkedin.com/in/ibnumardini', icon: 'tabler:brand-linkedin' },
	] satisfies SocialLink[],
	elsewhere: [
		{
			title: 'link.mardini.dev',
			description: 'All my links and profiles in one place.',
			url: 'https://link.mardini.dev/',
			icon: 'tabler:link',
		},
		{
			title: 'write.fatkur.id',
			description: 'A more personal blog and journal.',
			url: 'https://write.fatkur.id/',
			icon: 'tabler:notebook',
		},
		{
			title: 'Medium',
			description: 'Articles and writing published on Medium.',
			url: 'https://ibnumardini.medium.com/',
			icon: 'tabler:brand-medium',
		},
	] satisfies ExternalLink[],
	notes: [
		{ category: 'quote', text: '"Talk is cheap. Show me the code." - Linus Torvalds' },
		{ category: 'quote', text: '"With great power comes great responsibility."' },
		{ category: 'snippet', text: 'echo "Taskfile.yml" >> .git/info/exclude' },
		{ category: 'config', text: 'nix profile upgrade --all' },
		{ category: 'snippet', text: 'btop > htop > top' },
	] satisfies Note[],
	skills: [
		{
			category: 'Back-end',
			items: [
				'PHP',
				'JavaScript',
				'TypeScript',
				'Go',
				'Laravel',
				'CodeIgniter',
				'Node.js',
				'Express.js',
				'NestJs',
				'AdonisJs',
				'Echo Framework',
				'GORM',
				'Prisma',
			],
		},
		{
			category: 'Frontend',
			items: ['HTML', 'CSS', 'ReactJS', 'Alpine.js', 'jQuery', 'Sass', 'Tailwind CSS', 'Bootstrap', 'Ant Design'],
		},
		{
			category: 'DBMS',
			items: ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB', 'Redis', 'Firebase'],
		},
		{
			category: 'DevOps & Infrastructure',
			items: [
				'GNU/Linux',
				'Docker',
				'Kubernetes',
				'Nginx',
				'Haproxy',
				'Traefik',
				'Object Storage S3',
				'OpenTelemetry',
				'Grafana',
				'Loki',
				'Prometheus',
				'GitLab CI/CD',
				'Dokploy',
			],
		},
		{
			category: 'Cloud Platforms',
			items: ['AWS', 'Vultr', 'Google Cloud', 'GitLab', 'GitHub', 'Firebase', 'Cloudflare'],
		},
		{
			category: 'Tools',
			items: ['Git', 'Helm', 'RabbitMQ', 'Vite', 'Jira', 'Postman', 'VSCode'],
		},
	] satisfies SkillGroup[],
	experience: [
		{
			company: 'DSI SISTEM (PT DSI)',
			companyUrl: 'http://digitalsolusindo.id',
			role: 'Back-end Developer',
			dates: 'Nov 2026 - Present',
			bullets: [
				'Enhance and support legacy apps and APIs in Go and PostgreSQL.',
				'Integrated Internet Booking Engine (IBE) with Channel Manager to synchronize real-time availability and rates across external OTAs.',
			],
		},
		{
			company: 'PT Kedata Indonesia Digital',
			companyUrl: 'https://kedata.online',
			role: 'Back-end Developer',
			dates: 'Dec 2025 - Aug 2026',
			bullets: [
				'Enhance and support legacy APIs and apps on Go and PostgreSQL.',
				'Architected advanced synchronization workflows to guarantee high-precision data alignment across multiple heterogeneous databases.',
			],
		},
		{
			company: 'PT Teknologi Pelanggan Bahagia (PT TPB)',
			companyUrl: 'https://woo-wa.com',
			role: 'Web Developer',
			dates: 'Jan 2025 - Nov 2025',
			bullets: [
				'Modernize and maintain legacy APIs and apps on Express.js and Laravel.',
				'Implement CI/CD for better deployment and reduce manual processes by 98%.',
				'Improved the application by integrating RabbitMQ and Server-Sent Events for real-time reminder notifications.',
			],
		},
		{
			company: 'Woowa CRM',
			companyUrl: 'https://woowacrm.com',
			role: 'Back-end Lead',
			dates: 'March 2024 - Jan 2025',
			bullets: [
				'Effectively led a team of 3-4 members to achieve project goals.',
				'Conducted comprehensive code reviews on merge requests to prevent potential production bugs.',
				'Organize application deployment to a Kubernetes cluster with 100% zero downtime.',
				'Enhanced developer experience (DX) by ensuring 100% of generated code meets standards.',
			],
		},
		{
			company: 'Woowa CRM',
			companyUrl: 'https://woowacrm.com',
			role: 'Back-end Web Developer',
			dates: 'April 2022 - Feb 2024',
			bullets: [
				'Entrusted with the design, development, and maintenance of RESTful API services and Web App products, using Node.js, Express.js, TypeScript, NestJs, ReactJs, Laravel, MySQL, PostgreSQL, MongoDB, Redis, Firebase, Docker, Kubernetes.',
				'Efficiently manage millions of contact records, ensuring rapid response times.',
				'Design an expandable database schema to accommodate growing data needs.',
			],
		},
		{
			company: 'PT Qodr Bee Berinovasi',
			companyUrl: 'https://qodrbee.com',
			role: 'Web Developer',
			dates: 'Sept 2019 - April 2022',
			bullets: [
				'Entrusted with designing, building, and sustaining client websites, information systems, RESTful APIs, and company products using PHP, WordPress, Laravel, CodeIgniter, Go, MySQL, PostgreSQL, and RabbitMQ.',
				"Developed a streamlined version of the company's WordPress plugin, optimizing performance by reducing 80% of non-essential features.",
				'Successfully developed a high-volume WhatsApp broadcast application in Go, leveraging RabbitMQ for efficient message handling and delivery.',
			],
		},
	] satisfies ExperienceEntry[],
	education: [
		{
			institution: 'Universitas Mercu Buana Yogyakarta (UMBY)',
			institutionUrl: 'https://mercubuana-yogya.ac.id/',
			program: 'S.Kom, Computer Science (GPA: 3.85/4)',
			dates: 'Sept 2023 - Present',
		},
		{
			institution: 'Qodr.id',
			institutionUrl: 'https://qodr.id',
			program: 'Senior Web Developer, Bootcamp',
			dates: 'July 2019 - July 2022',
		},
		{
			institution: 'SMK Negeri 1 Liwa',
			institutionUrl: 'https://smknegeri1liwa.web.id/',
			program: 'Computer and Network Engineering (TKJ)',
			dates: '2016-2019',
		},
	] satisfies EducationEntry[],
	certifications: [
		{
			name: 'Belajar Dasar Pemrograman JavaScript',
			issuer: 'Dicoding',
			year: '2021',
			credentialUrl: 'https://www.dicoding.com/certificates/EYZRNONLMZYY',
		},
		{
			name: 'Belajar Membuat Aplikasi Back-End untuk Pemula',
			issuer: 'Dicoding',
			year: '2021',
			credentialUrl: 'https://www.dicoding.com/certificates/98XWW4OBXKM3',
		},
		{
			name: 'Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)',
			issuer: 'Dicoding',
			year: '2021',
			credentialUrl: 'https://www.dicoding.com/certificates/4EXG86L4QZRL',
		},
		{
			name: 'Belajar Dasar Pemrograman Web',
			issuer: 'Dicoding',
			year: '2022',
			credentialUrl: 'https://www.dicoding.com/certificates/1OP86MOROZXQ',
		},
		{
			name: 'Belajar Membuat Aplikasi Front-End untuk Pemula',
			issuer: 'Dicoding',
			year: '2022',
			credentialUrl: 'https://www.dicoding.com/certificates/JLX1GEYVN272',
		},
		{
			name: 'Belajar Membuat Aplikasi Web dengan React',
			issuer: 'Dicoding',
			year: '2022',
			credentialUrl: 'https://www.dicoding.com/certificates/1UXYM8Y9XXYM',
		},
		{
			name: 'Belajar Fundamental Front-End Web Development',
			issuer: 'Dicoding',
			year: '2022',
			credentialUrl: 'https://www.dicoding.com/certificates/EYX49WGKOPDL',
		},
		{
			name: 'PRO22-Batch 2-React Developer',
			issuer: 'Digital Talent Scholarship',
			year: '2022',
			credentialUrl:
				'https://www.linkedin.com/posts/ibnumardini_pro22-batch-2-react-developer-activity-6972190327638028288-Zegc',
		},
		{
			name: 'Belajar Membuat Aplikasi Back-End untuk Pemula dengan Cloudeka',
			issuer: 'Dicoding',
			year: '2022',
			credentialUrl: 'https://www.dicoding.com/certificates/1OP85933LPQK',
		},
		{
			name: 'Menjadi Front-End Web Developer Expert',
			issuer: 'Dicoding',
			year: '2023',
			credentialUrl: 'https://www.dicoding.com/certificates/N9ZO48KKRZG5',
		},
	] satisfies CertificationEntry[],
	projects: [
		{
			title: 'logn',
			description:
				'A simple Go library for log management, designed to keep logging setup minimal and consistent across Go projects.',
			tags: ['Go'],
			repoUrl: 'https://github.com/ibnumardini/logn',
			liveUrl: 'https://ibnumardini.github.io/logn/',
			type: 'Library',
		},
		{
			title: 'Hutang Piutang App',
			description: 'A web app for managing transactions of debts and receivables.',
			tags: ['PHP', 'MySQL', 'Bootstrap 5'],
			repoUrl: 'https://github.com/ibnumardini/hutang-piutang-app',
			images: [
				{ src: 'hutang-piutang-app/1.webp', caption: 'Login Page' },
				{ src: 'hutang-piutang-app/2.webp', caption: 'Register Page' },
				{ src: 'hutang-piutang-app/3.webp', caption: 'Dashboard Page' },
			] satisfies Project['images'],
			type: 'Web App',
		},
		{
			title: 'SIMALU',
			description:
				'A web app for schools and organizations to manage alumni directories and work histories.',
			tags: ['PHP', 'Laravel 11', 'MySQL 8', 'JavaScript', 'Bootstrap 5', 'Tabler.io'],
			repoUrl: 'https://github.com/ibnumardini/simalu',
			liveUrl: 'https://simalu.mardini.dev/',
			pinned: true,
			images: [
				{ src: 'simalu/1.webp', caption: 'Landing Page' },
				{ src: 'simalu/2.webp', caption: 'Alumni List' },
				{ src: 'simalu/3.webp', caption: 'Login Page' },
				{ src: 'simalu/4.webp', caption: 'Dashboard' },
				{ src: 'simalu/5.webp', caption: 'Alumni Management' },
				{ src: 'simalu/6.webp', caption: 'Create Alumni' },
				{ src: 'simalu/7.webp', caption: 'Alumni Work Histories' },
				{ src: 'simalu/8.webp', caption: 'Settings → Profile' },
				{ src: 'simalu/9.webp', caption: 'Settings → Roles' },
			] satisfies Project['images'],
			type: 'Web App',
		},
		{
			title: 'My UMBY Profile API',
			description:
				'An API gateway that fetches and validates Universitas Mercu Buana Yogyakarta student records from official academic sources.',
			tags: ['JavaScript', 'Node.js', 'Express.js'],
			repoUrl: 'https://github.com/ibnumardini/my-umby-profile-api',
			liveUrl: 'https://my-umby-profile-api.vercel.app/',
			type: 'API',
		},
		{
			title: 'My UMBY Profile',
			description:
				'A web interface for looking up and verifying Universitas Mercu Buana Yogyakarta student records.',
			tags: ['JavaScript', 'React.js', 'Vite'],
			repoUrl: 'https://github.com/ibnumardini/my-umby-profile',
			liveUrl: 'https://umby.mardini.dev/',
			images: [
				{ src: 'my-umby-profile/1.webp', caption: 'Landing Page' },
			] satisfies Project['images'],
			type: 'Web App',
		},
		{
			title: 'Wilayah Indonesia',
			description: 'A CLI tool to manage and transform Indonesian administrative region data.',
			tags: ['JavaScript', 'Node.js', 'Commander.js'],
			repoUrl: 'https://github.com/ibnumardini/wilayah-indonesia',
			liveUrl: 'https://ibnumardini.github.io/wilayah-indonesia/',
			type: 'CLI App',
		},
		{
			title: 'Wilayah ID API',
			description:
				'A REST API serving Indonesian administrative region data from provinces down to villages.',
			tags: ['Go', 'MySQL', 'go-chi'],
			repoUrl: 'https://github.com/ibnumardini/wilayah-indonesia-api',
			liveUrl: 'https://wilayah-indonesia-api.mardini.dev/swagger/index.html',
			pinned: true,
			type: 'API',
		},
		{
			title: 'Dengue Expert App',
			description: 'An expert system for diagnosing dengue fever (DBD) using rule-based reasoning.',
			tags: ['PHP', 'Laravel', 'Filament', 'MySQL'],
			repoUrl: 'https://github.com/ibnumardini/dengue-expert-app',
			images: [
				{ src: 'dengue-expert-app/1.png', caption: 'Login Page' },
				{ src: 'dengue-expert-app/2.png', caption: 'Dashboard Page' },
				{ src: 'dengue-expert-app/3.png', caption: 'Medical Record Page' },
				{ src: 'dengue-expert-app/4.png', caption: 'Create Medical Record Page' },
				{ src: 'dengue-expert-app/5.png', caption: 'Edit Medical Record & Result Page' },
				{ src: 'dengue-expert-app/6.png', caption: 'Disease Management Page' },
				{ src: 'dengue-expert-app/7.png', caption: 'Symptom Management Page' },
				{ src: 'dengue-expert-app/8.png', caption: 'Rule Management Page' },
				{ src: 'dengue-expert-app/9.png', caption: 'User Management Page' },
				{ src: 'dengue-expert-app/10.png', caption: 'Role Management Page' },
			] satisfies Project['images'],
			type: 'Web App',
		},
		{
			title: 'MeetKeep - Google Meet Timer & Enhancer',
			description: 'A Chrome extension that automatically injects a meeting timer into Google Meet.',
			tags: ['JavaScript', 'WXT'],
			repoUrl: 'https://github.com/ibnumardini/meetkeep',
			liveUrl: 'https://ibnumardini.github.io/meetkeep/',
			images: [
				{ src: 'meetkeep/1.png', caption: 'Real-time Timer' },
				{ src: 'meetkeep/2.png', caption: 'Meeting Time Recap' },
			] satisfies Project['images'],
			type: 'Chrome Extension',
		},
		{
			title: 'NoteSpace',
			description: 'A personal web app for writing and organizing notes.',
			tags: ['PHP', 'CodeIgniter 4', 'MySQL'],
			repoUrl: 'https://github.com/ibnumardini/NoteSpace',
			images: [
				{ src: 'notespace/1.png', caption: 'Sign-in Page' },
				{ src: 'notespace/2.png', caption: 'Sign-up Page' },
				{ src: 'notespace/3.png', caption: 'Dashboard Page' },
				{ src: 'notespace/4.png', caption: 'Create Note Page' },
				{ src: 'notespace/5.png', caption: 'Detail Note Page' },
			] satisfies Project['images'],
			type: 'Web App',
		},
		{
			title: 'My Portfolio',
			description: 'This site: my projects, work history, and blog.',
			tags: ['TypeScript', 'Astro', 'Tailwind CSS'],
			repoUrl: 'https://github.com/ibnumardini/ibnu.mardini.dev',
			liveUrl: 'https://ibnu.mardini.dev/',
			images: [
				{ src: 'my-portfolio/1.webp', caption: 'Landing Page' },
				{ src: 'my-portfolio/2.webp', caption: 'About Me Page' },
				{ src: 'my-portfolio/3.webp', caption: 'Projects Page' },
				{ src: 'my-portfolio/4.webp', caption: 'Blog Page' },
			] satisfies Project['images'],
			type: 'Web App',
		},
		{
			title: 'Lightspeed - Video Speed Controller Pro',
			description: 'Video speed controller for your browser. Quick presets, fine-tune steps, and custom speeds up to 16x.',
			tags: ['JavaScript', 'WXT'],
			repoUrl: 'https://github.com/ibnumardini/lightspeed',
			liveUrl: 'https://ibnumardini.github.io/lightspeed/',
			images: [
				{ src: 'lightspeed/1.webp', caption: 'Popup Interface' },
				{ src: 'lightspeed/2.webp', caption: 'Light & Dark Themes with Accents' },
				{ src: 'lightspeed/3.webp', caption: 'Customize everything with live preview' },
			] satisfies Project['images'],
			type: 'Chrome Extension',
		},
		{
			title: "Fatkur's Writing",
			description: 'A more personal blog and journal.',
			tags: ['TypeScript', 'Astro', 'Tailwind CSS'],
			repoUrl: 'https://github.com/ibnumardini/write.fatkur.id',
			liveUrl: 'https://write.fatkur.id/',
			images: [
				{ src: 'write-fatkur-id/1.webp', caption: 'Home Page' },
				{ src: 'write-fatkur-id/2.webp', caption: 'Home Page (Dark Mode)' },
				{ src: 'write-fatkur-id/3.webp', caption: 'Article Page' },
			] satisfies Project['images'],
			type: 'Web App',
		},
	] satisfies Project[],
};
