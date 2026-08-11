/* ==================== Color Schemes & Font Options ==================== */

/* 35 color schemes across 7 tone systems.
   Each: { id, name, group, primary, secondary, bg, text, accent } */

export const COLOR_SCHEMES = [
  // ===== Warm 暖色系 =====
  { id:'warm-terracotta', name:'赤陶橙', group:'暖色系', primary:'#C75B12', secondary:'#E8893E', bg:'#FDF6F0', text:'#3D2418', accent:'#D4A574' },
  { id:'warm-amber',      name:'琥珀金', group:'暖色系', primary:'#B8860B', secondary:'#DAA520', bg:'#FFFBF0', text:'#4A3C28', accent:'#E8B842' },
  { id:'warm-rosewood',   name:'玫瑰木', group:'暖色系', primary:'#B5506B', secondary:'#D08B9E', bg:'#FBF4F6', text:'#3D2630', accent:'#E8A5B8' },
  { id:'warm-brick',      name:'砖红',   group:'暖色系', primary:'#A0522D', secondary:'#CD853F', bg:'#FAF5F0', text:'#3D2818', accent:'#D4915C' },
  { id:'warm-camel',      name:'驼绒',   group:'暖色系', primary:'#8B7355', secondary:'#B5A082', bg:'#F8F5F0', text:'#3D3528', accent:'#C4A872' },

  // ===== Cool 冷色系 =====
  { id:'cool-deep-blue',  name:'深海蓝', group:'冷色系', primary:'#1B4D7E', secondary:'#4A90C2', bg:'#F0F5F9', text:'#1A2B3A', accent:'#5BA3D0' },
  { id:'cool-teal',       name:'石青',   group:'冷色系', primary:'#2C7A7B', secondary:'#4FD1C5', bg:'#E6FFFA', text:'#1A3C3D', accent:'#38B2AC' },
  { id:'cool-indigo',     name:'靛蓝',   group:'冷色系', primary:'#312E81', secondary:'#6366F1', bg:'#EEF0FF', text:'#1E1B4B', accent:'#818CF8' },
  { id:'cool-steel',      name:'钢铁蓝', group:'冷色系', primary:'#475569', secondary:'#64748B', bg:'#F1F5F9', text:'#1E293B', accent:'#94A3B8' },
  { id:'cool-glacier',    name:'冰川',   group:'冷色系', primary:'#0E7490', secondary:'#22D3EE', bg:'#ECFEFF', text:'#083344', accent:'#67E8F9' },

  // ===== Neutral 中性色系 =====
  { id:'neutral-graphite',name:'石墨黑', group:'中性色系', primary:'#1F2937', secondary:'#4B5563', bg:'#F9FAFB', text:'#111827', accent:'#6B7280' },
  { id:'neutral-warm-gray',name:'暖灰',  group:'中性色系', primary:'#44403C', secondary:'#78716C', bg:'#FAFAF9', text:'#292524', accent:'#A8A29E' },
  { id:'neutral-mist',    name:'雾白',   group:'中性色系', primary:'#525252', secondary:'#737373', bg:'#FAFAFA', text:'#262626', accent:'#A3A3A3' },
  { id:'neutral-beige',   name:'米褐',   group:'中性色系', primary:'#57534E', secondary:'#857D75', bg:'#FDFCFA', text:'#2D2824', accent:'#B8AC9F' },
  { id:'neutral-charcoal',name:'炭黑',   group:'中性色系', primary:'#18181B', secondary:'#3F3F46', bg:'#FAFAFA', text:'#09090B', accent:'#71717A' },

  // ===== Morandi 莫兰迪色系 =====
  { id:'morandi-blue',    name:'灰雾蓝', group:'莫兰迪色系', primary:'#6B8CAF', secondary:'#9BB5D1', bg:'#EDF1F5', text:'#2D3845', accent:'#AFC4DC' },
  { id:'morandi-rose',    name:'灰玫瑰', group:'莫兰迪色系', primary:'#B58B95', secondary:'#CFB0B5', bg:'#F5EDEE', text:'#4A2D33', accent:'#D4B8BD' },
  { id:'morandi-mint',    name:'灰薄荷', group:'莫兰迪色系', primary:'#8AAA9D', secondary:'#ABC4B8', bg:'#EEF3F0', text:'#2A3D35', accent:'#BDD5C9' },
  { id:'morandi-purple',  name:'灰紫',   group:'莫兰迪色系', primary:'#9B8BD4', secondary:'#BCB0E5', bg:'#F0EDF5', text:'#3D2D5C', accent:'#C8BFF0' },
  { id:'morandi-coffee',  name:'灰咖',   group:'莫兰迪色系', primary:'#A8957B', secondary:'#C4B59E', bg:'#F5F0EA', text:'#3D3429', accent:'#D4C7B3' },
  { id:'morandi-teal',    name:'灰蓝绿', group:'莫兰迪色系', primary:'#7B9E9E', secondary:'#9DBABA', bg:'#EEF4F4', text:'#2A3D3D', accent:'#BDD0D0' },

  // ===== High Contrast 高对比度色系 =====
  { id:'contrast-black-gold',name:'黑金', group:'高对比度', primary:'#1A1A1A', secondary:'#C9A227', bg:'#FFFFFF', text:'#0D0D0D', accent:'#E8B838' },
  { id:'contrast-red-black', name:'红黑', group:'高对比度', primary:'#1A1A1A', secondary:'#C41E3A', bg:'#FFFFFF', text:'#0D0D0D', accent:'#E63946' },
  { id:'contrast-green-gold',name:'深绿金', group:'高对比度', primary:'#1A3A2E', secondary:'#C9A227', bg:'#FFFFFF', text:'#0D1F1A', accent:'#E8B838' },
  { id:'contrast-blue-orange',name:'深蓝橙', group:'高对比度', primary:'#1E3A5F', secondary:'#E85D04', bg:'#FFFFFF', text:'#0D1F30', accent:'#F77F00' },
  { id:'contrast-purple-yellow',name:'紫黄', group:'高对比度', primary:'#3D2B5C', secondary:'#F4A261', bg:'#FFFFFF', text:'#1A1429', accent:'#E9C46A' },

  // ===== Low Saturation 低饱和度色系 =====
  { id:'low-mist-blue',  name:'雾灰蓝', group:'低饱和度', primary:'#5C7A99', secondary:'#8BA5BF', bg:'#F0F4F8', text:'#2A3D4D', accent:'#A8BFCC' },
  { id:'low-sage',       name:'鼠尾草', group:'低饱和度', primary:'#7A8471', secondary:'#9DA897', bg:'#F2F4F0', text:'#3D4538', accent:'#B5C1AC' },
  { id:'low-lavender',   name:'薰衣灰', group:'低饱和度', primary:'#7B7196', secondary:'#9E97B5', bg:'#F0EFF5', text:'#38334D', accent:'#BAB4CC' },
  { id:'low-dusty-pink', name:'灰粉',   group:'低饱和度', primary:'#B08794', secondary:'#C9ACB5', bg:'#F5F0F2', text:'#4A2D35', accent:'#D4BDC3' },
  { id:'low-wheat',      name:'麦灰',   group:'低饱和度', primary:'#8B8169', secondary:'#B0A88E', bg:'#F4F2EC', text:'#3D3829', accent:'#CCC4AC' },

  // ===== Dark Mode 深色模式 =====
  { id:'dark-midnight',  name:'午夜蓝', group:'深色模式', primary:'#60A5FA', secondary:'#93C5FD', bg:'#0F172A', text:'#E2E8F0', accent:'#FCD34D' },
  { id:'dark-teal',      name:'暗夜青', group:'深色模式', primary:'#2DD4BF', secondary:'#5EEAD4', bg:'#0C1F1E', text:'#D1F5F0', accent:'#FBBF24' },
  { id:'dark-purple',    name:'炭灰紫', group:'深色模式', primary:'#A78BFA', secondary:'#C4B5FD', bg:'#18181B', text:'#F4F4F5', accent:'#FBBF24' },
  { id:'dark-amber',     name:'暖夜',   group:'深色模式', primary:'#F59E0B', secondary:'#FCD34D', bg:'#1C1917', text:'#FAFAF9', accent:'#FB923C' },
  { id:'dark-emerald',   name:'墨绿夜', group:'深色模式', primary:'#34D399', secondary:'#6EE7B7', bg:'#0A1F1A', text:'#D1FAE5', accent:'#FCD34D' },
];

/* Group order for display */
export const COLOR_GROUPS = ['暖色系','冷色系','中性色系','莫兰迪色系','高对比度','低饱和度','深色模式'];

/* Font family options for the typography panel */
export const FONT_OPTIONS = [
  { id:'jetbrains', label:'JetBrains Mono', family:"'JetBrains Mono','Fira Code',ui-monospace,'SF Mono',monospace" },
  { id:'fira',      label:'Fira Code',       family:"'Fira Code','JetBrains Mono',ui-monospace,monospace" },
  { id:'noto',      label:'思源黑体',        family:"'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif" },
  { id:'system',    label:'系统默认',        family:"-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif" },
  { id:'songti',    label:'宋体',            family:"'Songti SC','SimSun','STSong',serif" },
  { id:'serif',     label:'衬线',            family:"'Times New Roman','Songti SC',serif" },
];

/** Get font family CSS value by id. */
export function getFontFamily(id) {
  const f = FONT_OPTIONS.find(o => o.id === id);
  return f ? f.family : FONT_OPTIONS[0].family;
}

/** Get color scheme by id. */
export function getColorScheme(id) {
  return COLOR_SCHEMES.find(s => s.id === id) || COLOR_SCHEMES[6]; // default cool-deep-blue
}

/* Background color options per color scheme group.
   Each group has 4 options: default (scheme's own bg) + 3 alternatives. */
export const BG_OPTIONS = {
  '暖色系': [
    { id:'default', name:'暖白',   color:'#FDF6F0' },
    { id:'white',   name:'纯白',   color:'#FFFFFF' },
    { id:'cream',   name:'米黄',   color:'#FAF3E8' },
    { id:'milk',    name:'奶茶',   color:'#F5EBE0' },
  ],
  '冷色系': [
    { id:'default', name:'冰灰蓝', color:'#F0F5F9' },
    { id:'white',   name:'纯白',   color:'#FFFFFF' },
    { id:'sky',     name:'淡天蓝', color:'#E8F0FE' },
    { id:'fog',     name:'雾灰',   color:'#F4F6F8' },
  ],
  '中性色系': [
    { id:'default', name:'雾白',   color:'#FAFAFA' },
    { id:'white',   name:'纯白',   color:'#FFFFFF' },
    { id:'warm',    name:'暖白',   color:'#F5F5F4' },
    { id:'grey',    name:'灰白',   color:'#EFEFEE' },
  ],
  '莫兰迪色系': [
    { id:'default', name:'灰雾底', color:'#EDF1F5' },
    { id:'white',   name:'纯白',   color:'#FFFFFF' },
    { id:'oat',     name:'燕麦',   color:'#F0EDEA' },
    { id:'lavender', name:'灰紫白', color:'#EAE8EC' },
  ],
  '高对比度': [
    { id:'default', name:'纯白',   color:'#FFFFFF' },
    { id:'cold',    name:'冷白',   color:'#FAFAFA' },
    { id:'warm',    name:'暖白',   color:'#F5F5F0' },
    { id:'dark',    name:'纯黑',   color:'#0D0D0D' },
  ],
  '低饱和度': [
    { id:'default', name:'雾底',   color:'#F0F4F8' },
    { id:'white',   name:'纯白',   color:'#FFFFFF' },
    { id:'warm',    name:'暖灰白', color:'#F2EFEA' },
    { id:'cold',    name:'冷灰白', color:'#ECEEF0' },
  ],
  '深色模式': [
    { id:'default', name:'深底',   color:'#0F172A' },
    { id:'black',   name:'纯黑',   color:'#000000' },
    { id:'navy',    name:'深蓝黑', color:'#1A1A2E' },
    { id:'brown',   name:'暖棕黑', color:'#1C1917' },
  ],
};

/** Get the effective background color for a scheme, respecting user override. */
export function getBgColor(scheme, bgOverride) {
  if (!bgOverride || bgOverride === 'default') return scheme.bg;
  const group = scheme.group;
  const options = BG_OPTIONS[group] || [];
  const found = options.find(o => o.id === bgOverride);
  return found ? found.color : scheme.bg;
}

/** Generate CSS variables from a color scheme. */
export function schemeToCSS(scheme) {
  return [
    `--rv-primary:${scheme.primary}`,
    `--rv-secondary:${scheme.secondary}`,
    `--rv-bg:${scheme.bg}`,
    `--rv-text-color:${scheme.text}`,
    `--rv-accent:${scheme.accent}`,
  ].join(';');
}

/** Contact definitions for the info form */
export const CONTACT_DEFS = [
  { key:'phone',      label:'电话' },
  { key:'email',      label:'邮箱' },
  { key:'city',       label:'城市' },
  { key:'wechat',     label:'微信' },
  { key:'github',     label:'GitHub' },
  { key:'blog',       label:'博客' },
  { key:'gender',     label:'性别' },
  { key:'birthday',   label:'生日' },
  { key:'workStatus', label:'工作状态' },
];
