/* ==================== H2 Section Icons ==================== */
/* Maps section title keywords to SVG icons.
   Used by templates to decorate h2 headings. */

/* Icon library — each is an inline SVG string.
   All use stroke="currentColor" so they inherit the h2 color. */

const ICONS = {
  education: '<svg class="h2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/></svg>',
  work: '<svg class="h2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  project: '<svg class="h2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  skills: '<svg class="h2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-6 6a2 2 0 0 0 2.8 2.8l6-6a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.1-2.1z"/></svg>',
  award: '<svg class="h2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.5 13.5L17 22l-5-3-5 3 1.5-8.5"/></svg>',
  certificate: '<svg class="h2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13l2 2 4-4"/></svg>',
  research: '<svg class="h2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>',
  publication: '<svg class="h2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  self: '<svg class="h2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  contact: '<svg class="h2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  default: '<svg class="h2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
};

/* Keyword → icon mapping. Order matters: first match wins.
   Each category has multiple keywords (synonyms) to handle user variations. */
const KEYWORD_MAP = [
  { icon: 'education',   keywords: ['教育', '学历', '学校', '院校', '学业', '学习经历', '学习', 'academic', 'education'] },
  { icon: 'work',        keywords: ['工作', '实习', '经历', '职业', '就业', '任职', 'work', 'experience', 'internship', 'career'] },
  { icon: 'project',     keywords: ['项目', '工程', '实践', 'product', 'project'] },
  { icon: 'skills',      keywords: ['技能', '技术', '能力', '专长', '擅长', 'skill', 'tech', 'ability'] },
  { icon: 'award',       keywords: ['荣誉', '获奖', '奖项', '奖励', '奖学金', 'achievement', 'award', 'honor'] },
  { icon: 'certificate', keywords: ['证书', '资格', '认证', '资质', 'certificate', 'certification', 'license'] },
  { icon: 'research',    keywords: ['研究', '科研', '学术', '方向', '课题', 'research', 'study'] },
  { icon: 'publication', keywords: ['论文', '发表', '著作', '出版', '专利', 'paper', 'publication', 'patent'] },
  { icon: 'self',        keywords: ['自我', '个人', '评价', '简介', '总结', '介绍', 'about', 'summary', 'profile', 'self'] },
  { icon: 'contact',     keywords: ['联系', '方式', 'contact', 'phone', 'email'] },
];

/** Get icon SVG for a section title. Returns default icon if no match. */
export function getH2Icon(title) {
  if (!title) return ICONS.default;
  const lower = title.toLowerCase();
  for (const entry of KEYWORD_MAP) {
    for (const kw of entry.keywords) {
      if (lower.includes(kw.toLowerCase())) {
        return ICONS[entry.icon];
      }
    }
  }
  return ICONS.default;
}

/** Get all icon mappings for the help/guide modal. */
export function getIconGuide() {
  return KEYWORD_MAP.map(entry => ({
    icon: ICONS[entry.icon],
    iconKey: entry.icon,
    keywords: entry.keywords,
  }));
}

/** Insert icons into all h2 elements in an HTML string. */
export function insertH2Icons(bodyHTML) {
  return bodyHTML.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (m, attrs, text) => {
    const title = text.replace(/<[^>]*>/g, '').trim();
    const iconSVG = getH2Icon(title);
    return `<h2${attrs}>${iconSVG}<span>${text.trim()}</span></h2>`;
  });
}
