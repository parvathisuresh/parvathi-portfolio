/**
 * Parvathi Suresh — portfolio content.
 * Keep claims factual; add dates, contact details and credentials only after verification.
 */
export type Palette = { from: string; via: string; to: string; accent: string };
const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const profile = {
  fullName: 'Parvathi Suresh',
  displayName: 'Parvathi Suresh',
  firstName: 'PARVATHI',
  seriesTag: 'THE SERIES',
  originalLabel: 'A PARVATHI ORIGINAL',
  role: 'Data Analyst | AI Enthusiast',
  tagline: ['Data Analyst', 'AI Enthusiast', 'Computer Science Student'],
  intro: 'A Computer Science and Engineering student building skills in data analytics, machine learning and computer vision. I enjoy turning data into useful insights and exploring practical AI-powered solutions.',
  location: 'Alappuzha, Kerala, India',
  email: 'parvathisuresh0220@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/parvathi-suresh/',
    github: 'https://github.com/parvathisuresh',
  },
  portrait: { src: '/assets/parvathi-photo.webp', srcSet: '', alt: 'Portrait of Parvathi Suresh' },
  interests: ['Data Analytics', 'Machine Learning', 'Computer Vision', 'Generative AI'],
};

export const education = [{
  school: 'Sree Buddha College of Engineering', place: 'Pattoor, Kerala',
  degree: 'B.Tech — Computer Science and Engineering', period: 'August 2023 – May 2027',
}];

export const experience = [
  { company: 'NoviTech R&D Pvt. Ltd.', role: 'Artificial Intelligence Intern', place: 'Internship', period: 'Aug 2026 – Sep 2026', points: ['Practiced face detection, tracking, face and emotion recognition.', 'Explored object tracking, hand gesture recognition, OCR and image processing applications.'] },
  { company: 'NoviTech R&D Pvt. Ltd.', role: 'Data Analytics Intern', place: 'Internship', period: 'Jun 2026 – Jul 2026', points: ['Cleaned datasets in Excel and Python, queried data using SQL, and assisted with Power BI dashboards.', 'Worked on resolving data quality issues in reports.'] },
  { company: 'Luminar Technolab', role: 'Flutter Development Intern', place: 'Internship', period: 'Dec 2024', points: ['Gained practical exposure to mobile app development with Dart and Flutter.', 'Built and customized user interfaces using widgets and explored basic debugging techniques.'] },
];

export type Metric = { value: string; label: string };
export type Project = { id: string; title: string; year: string; genre: string; logline: string; stack: string[]; build: string[]; features: string[]; metrics: Metric[]; github?: string; palette: Palette; motif: 'shield' | 'flow' | 'tenants' };
export const projects: Project[] = [
  { id: 'voicepay', title: 'VoicePay', year: '2026', genre: 'Accessibility • Python • FastAPI', logline: 'A voice-based multimodal authentication system designed to make simulated digital payments more accessible to visually impaired users.', stack: ['Python', 'FastAPI', 'JavaScript', 'HTML', 'CSS', 'PostgreSQL / SQLite'], build: ['Developed an academic prototype with a FastAPI backend and web frontend.', 'Designed voice-based authentication and simulated send/receive payment flows. The prototype is not connected to banks, UPI or live payment networks.'], features: ['Voice-based interaction concept', 'Multimodal authentication workflow', 'Simulated wallet and payment flows', 'Accessibility-focused design'], metrics: [], github: 'https://github.com/parvathisuresh/Voice_pay', palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' }, motif: 'shield' },
  { id: 'coord', title: 'CO-ORD', year: '2026', genre: 'Full Stack • Collaboration • AI', logline: 'A collaborative hackathon project exploring coordination and AI-assisted workflows.', stack: ['React', 'Express', 'Firebase', 'FastAPI', 'LLM API'], build: ['Worked with a team to develop a web application using a React frontend and Express backend.', 'Integrated Firebase and an LLM API workflow through a FastAPI service.'], features: ['Collaborative workflow concept', 'React and Express application', 'Firebase integration', 'LLM API integration'], metrics: [], github: 'https://github.com/theworkroomdp-droid/CO-ORD', palette: crimson, motif: 'flow' },
  { id: 'contradiction-agent', title: 'Contradiction Agent', year: '2026', genre: 'Python • FastAPI • Multi-Agent AI', logline: 'A multi-agent research prototype designed to identify and examine contradictions in research findings.', stack: ['Python', 'FastAPI', 'Multi-Agent AI', 'Gemini', 'Claude'], build: ['Built a three-agent Python and FastAPI research workflow as part of a hackathon team.', 'Used Gemini for testing and Claude for the final workflow.'], features: ['Multi-agent research workflow', 'Contradiction-focused analysis', 'Python and FastAPI backend'], metrics: [], palette: jade, motif: 'tenants' },
  { id: 'face-emotions', title: 'Face & Emotion Recognition', year: '2026', genre: 'AI • Computer Vision • OpenCV', logline: 'A computer-vision learning project exploring facial analysis and emotion classification.', stack: ['Python', 'OpenCV', 'Computer Vision', 'Machine Learning'], build: ['Built and evaluated a face-emotion classification project; recorded model accuracy of approximately 95.66%.'], features: ['Face and image processing', 'Emotion classification', 'Model evaluation'], metrics: [{ value: '95.66%', label: 'recorded model accuracy' }], palette: violet, motif: 'tenants' },
  { id: 'color-detection', title: 'OpenCV Color Detection', year: '2026', genre: 'Python • OpenCV • Image Processing', logline: 'A computer-vision utility for identifying colours in images or live camera input.', stack: ['Python', 'OpenCV', 'imutils'], build: ['Created a colour-detection project using Python and OpenCV.'], features: ['Image processing', 'Colour detection', 'Camera-based interaction'], metrics: [], palette: jade, motif: 'flow' },
];

export type Achievement = { id: string; title: string; org: string; detail: string; laurel: string; link?: string };
export const achievements: Achievement[] = [
  { id: 'emerge', title: 'Hackathon Participant', org: 'EMERGE 4.0', detail: 'Participated as part of Team KRAFT NIGHT in the CO-ORD project.', laurel: 'Hackathon' },
  { id: 'vyuham', title: 'Hackathon Participant', org: "VYUHAM’26 — Agent Forge", detail: 'Participated with Team ZENITH in a multi-agent research project.', laurel: 'Hackathon' },
  { id: 'mulearn', title: 'Data Science Challenge', org: 'MuLearn', detail: 'Completed an 11-day Data Science task.', laurel: 'Learning milestone' },
];
export type Certification = { issuer: string; name: string; link: string };
export const certifications: Certification[] = [
  { issuer: 'NVIDIA', name: 'AI Certification', link: '' },
  { issuer: 'Google', name: 'AI Readiness / Gemini for Data Science and Analysts', link: '' },
  { issuer: 'Coursera', name: 'Data Science with AI', link: '' },
  { issuer: 'Other', name: 'Python Using AI', link: '' },
  { issuer: 'Other', name: 'Data Analytics — Analysis & Visualization', link: '' },
  { issuer: 'Other', name: 'Power BI Dashboard Development', link: '' },
];
export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };
export const skillCategories: SkillCategory[] = [
  { id: 'programming', title: 'Programming', subtitle: 'Languages', skills: [{ name: 'Python', mono: 'Py' }, { name: 'SQL', mono: 'Sq' }, { name: 'C', mono: 'C' }] },
  { id: 'analytics', title: 'Data Analytics', subtitle: 'Data preparation and insights', skills: [{ name: 'Power BI', mono: 'BI' }, { name: 'Dashboard Development', mono: 'DD' }, { name: 'Excel', mono: 'Ex' }, { name: 'Pandas', mono: 'Pd' }, { name: 'NumPy', mono: 'Np' }, { name: 'Matplotlib', mono: 'Mp' }, { name: 'Seaborn', mono: 'Sb' }, { name: 'Power Query', mono: 'PQ' }, { name: 'DAX', mono: 'Dx' }, { name: 'EDA', mono: 'Ed' }] },
  { id: 'ai', title: 'AI & Machine Learning', subtitle: 'Applied AI skills', skills: [{ name: 'Machine Learning', mono: 'ML' }, { name: 'Computer Vision', mono: 'CV' }, { name: 'OpenCV', mono: 'OC' }, { name: 'NLP', mono: 'NL' }, { name: 'Image Processing', mono: 'IP' }, { name: 'Model Evaluation', mono: 'ME' }, { name: 'Generative AI', mono: 'AI' }] },
  { id: 'development', title: 'Development', subtitle: 'Tools and frameworks', skills: [{ name: 'FastAPI', mono: 'FA' }, { name: 'Flutter', mono: 'Fl' }, { name: 'React basics', mono: 'Re' }, { name: 'Git / GitHub', mono: 'Gt' }, { name: 'HTML / CSS', mono: 'HC' }] },
];
export const skillEvidence: Record<string, string[]> = {
  Python: ['VoicePay', 'OpenCV Color Detection', 'Face & Emotion Recognition'], SQL: ['VoicePay'], 'Power BI': ['Power BI dashboard development'], 'Power Query': ['Data preparation and dashboard development'], DAX: ['Dashboard development'], OpenCV: ['Face & Emotion Recognition', 'OpenCV Color Detection'], 'Computer Vision': ['Face & Emotion Recognition'], FastAPI: ['VoicePay'],
};
export type Episode = { code: string; title: string; description: string; tags: string[]; runtime: string; palette: Palette };
export type Season = { number: number; title: string; period: string; synopsis: string; episodes: Episode[] };
export const seasons: Season[] = [
  { number: 1, title: 'The Beginning', period: '2023 – 2027', synopsis: 'The engineering journey at Sree Buddha College of Engineering.', episodes: [{ code: 'S01 E01', title: 'The Student', description: 'B.Tech in Computer Science and Engineering, August 2023 – May 2027.', tags: ['B.Tech', 'Computer Science'], runtime: '2023 – 2027', palette: violet }] },
  { number: 2, title: 'Discovering Data', period: '2025 – 2026', synopsis: 'Building foundations in data analytics, visualization and Python.', episodes: [{ code: 'S02 E01', title: 'The Analyst', description: 'Exploring data analysis with Python, SQL, Excel and Power BI.', tags: ['Python', 'SQL', 'Power BI'], runtime: 'Learning journey', palette: ocean }, { code: 'S02 E02', title: 'The Dashboard', description: 'Working with data preparation, Power Query, DAX and visualization.', tags: ['Power Query', 'DAX', 'EDA'], runtime: 'Project work', palette: amber }] },
  { number: 3, title: 'Exploring AI', period: '2025 – 2026', synopsis: 'Learning machine learning and computer vision through hands-on projects.', episodes: [{ code: 'S03 E01', title: 'The Vision', description: 'Exploring face and emotion recognition and image processing with OpenCV.', tags: ['OpenCV', 'Computer Vision'], runtime: 'Project work', palette: crimson }, { code: 'S03 E02', title: 'The Experiment', description: 'Building an accessible voice-based simulated payment prototype.', tags: ['FastAPI', 'Python', 'Accessibility'], runtime: 'VoicePay', palette: jade }] },
  { number: 4, title: 'Building Together', period: '2026', synopsis: 'Internship experiences, collaborative projects and hackathons.', episodes: [{ code: 'S04 E01', title: 'The Intern', description: 'Internship experiences with NoviTech in Data Analytics and Luminar in Flutter.', tags: ['Data Analytics', 'Flutter'], runtime: 'Internships', palette: amber }, { code: 'S04 E02', title: 'The Team Player', description: 'Collaborative hackathon work at EMERGE 4.0 and VYUHAM’26.', tags: ['Teamwork', 'Problem Solving'], runtime: 'Hackathons', palette: ocean }] },
  { number: 5, title: 'What’s Next', period: 'Now streaming', synopsis: 'Continuing to grow in analytics, AI and software development.', episodes: [{ code: 'S05 E01', title: 'The Next Chapter', description: 'Deepening practical skills and building meaningful projects in Data Analytics and AI.', tags: ['Analytics', 'AI', 'Learning'], runtime: 'In progress', palette: violet }] },
];
export type TopPick = { label: string; title: string; detail: string; palette: Palette };
export const topPicks: TopPick[] = [
  { label: 'Featured build', title: 'VoicePay', detail: 'Accessible simulated payments', palette: ocean },
  { label: 'Collaborative build', title: 'CO-ORD', detail: 'React • Express • Firebase • AI', palette: crimson },
  { label: 'Computer vision', title: 'Face & Emotion', detail: 'Recorded accuracy 95.66%', palette: violet },
  { label: 'Programming', title: 'Python', detail: 'Analytics and AI projects', palette: amber },
  { label: 'Analytics', title: 'Power BI', detail: 'Data analysis and visualization', palette: jade },
  { label: 'Hackathon', title: 'EMERGE 4.0', detail: 'Team KRAFT NIGHT', palette: ocean },
  { label: 'Hackathon', title: 'VYUHAM’26', detail: 'Team ZENITH', palette: crimson },
  { label: 'Internship', title: 'NoviTech', detail: 'Data Analytics', palette: violet },
  { label: 'Internship', title: 'Luminar', detail: 'Flutter', palette: amber },
  { label: 'Current focus', title: 'Data + AI', detail: 'Learning by building', palette: jade },
];
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };
export const introSlides: IntroSlide[] = [
  { kicker: 'Education', title: 'B.Tech · CSE', lines: ['Sree Buddha College of Engineering, Pattor', 'August 2023 – May 2027'] },
  { kicker: 'Analytics', title: 'Data into insight.', lines: ['Python · SQL · Excel · Power BI', 'Pandas · NumPy · Power Query · DAX'], chips: ['EDA', 'Data Visualization'] },
  { kicker: 'AI', title: 'Building with intelligence.', lines: ['Machine Learning · Computer Vision', 'OpenCV · NLP · Generative AI'], chips: ['Image Processing', 'Model Evaluation'] },
  { kicker: 'Projects', title: 'Selected work', lines: ['VoicePay — voice-based simulated payment prototype', 'CO-ORD — collaborative full-stack hackathon project', 'Face & Emotion Recognition — Computer Vision'] },
  { kicker: 'Experience', title: 'Learning in practice', lines: ['Data Analytics Intern · NoviTech', 'Flutter Intern · Luminar'] },
  { kicker: 'Community', title: 'Teamwork & challenges', lines: ['EMERGE 4.0 · Team KRAFT NIGHT', 'VYUHAM’26 · Team ZENITH', 'MuLearn 11-day Data Science task'] },
  { kicker: 'Current mission', title: 'Now exploring', lines: ['Data Analytics · AI · Full-stack development'] },
];
export type ProfileId = 'parvathi' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';
export const viewerProfiles: { id: ProfileId; name: string; blurb: string; color: string; order: SectionId[] }[] = [
  { id: 'parvathi', name: 'Parvathi', blurb: 'The full series, in order', color: '#e5132b', order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'] },
  { id: 'recruiter', name: 'Recruiter', blurb: 'Resume, achievements & skills first', color: '#4cc9ff', order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'] },
  { id: 'developer', name: 'Developer', blurb: 'Projects, stack & GitHub first', color: '#46e3a8', order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'] },
  { id: 'creative', name: 'Creative', blurb: 'The story arc & highlights first', color: '#ffb547', order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'] },
];
export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & experience', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Projects • Selected work`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Highlights from my journey', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'Achievements', meta: `${achievements.length} Moments • ${certifications.length} Credentials`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume-style overview', palette: violet },
};
