/* ==================== State Manager ==================== */
/* Single source of truth with observer pattern. */

export const state = {
  // Markdown source — the primary content
  markdown: `# 何清
算法工程师 · 深度学习方向

## 教育背景

### 深圳大学 · 计算机科学（本科）
2019.09 - 2023.06

- GPA 3.8 / 4.0，专业排名前 5%
- 核心课程：数据结构、机器学习、深度学习、计算机视觉

### 深圳大学 · 电子信息（硕士）
2023.09 - 2026.06

- 研究方向：**面向 RHEED 图像的深度学习分类与检测**
- 导师：章秦 / 谭浩 教授

## 工作经历

### 某科技公司 · 算法实习生
2025.03 - 2025.09

- 负责推荐系统排序模型的特征工程与离线评估
- 将 CTR 预估 AUC 提升 **+1.4%**

## 项目经历

### RHEED 图像智能分析平台
2024.01 - 至今

- 基于 **PyTorch** 实现晶体表面形貌分类与缺陷检测
- 构建 12k 张标注数据集，mAP 达 0.91
- 前端可视化界面支持实时推理展示

## 专业技能

- 语言：Python、C++、TypeScript
- 框架：PyTorch、OpenCV、React
- 工具：Git、Docker、Linux

## 荣誉奖项

### 研究生一等奖学金
2024

- 连续两年获得校级学术奖学金

## 自我评价

踏实严谨，具备从模型训练到前端落地的全链路经验，热爱将研究付诸可用产品。`,

  // Personal metadata (used by template headers)
  personal: {
    name: '何清',
    title: '算法工程师 · 深度学习方向',
    photo: '',
    contacts: {
      phone:    { label:'电话',    value:'173-7354-6038',   visible:true },
      email:    { label:'邮箱',    value:'heqing@szu.edu.cn', visible:true },
      city:     { label:'城市',    value:'深圳',            visible:true },
      wechat:   { label:'微信',    value:'hq876677504',     visible:true },
      github:   { label:'GitHub',  value:'github.com/heqing', visible:false },
      blog:     { label:'博客',    value:'',               visible:false },
      gender:   { label:'性别',    value:'男',              visible:true },
      birthday: { label:'生日',    value:'2001.03',         visible:true },
      workStatus:{label:'状态',    value:'应届硕士',         visible:true },
    }
  },

  // Template & appearance
  templateId: 'colorblock',
  colorScheme: 'cool-deep-blue',  // color scheme id from presets.js
  bgOverride: null,  // background color override id (null = use scheme default)

  // Typography settings (user-adjustable)
  typography: {
    fontFamily: 'jetbrains',  // jetbrains | fira | noto | system | songti | serif
    fontSize: 15,             // 12-18 px
    lineHeight: 1.8,          // 1.4-2.2
    letterSpacing: 0.3,      // 0-1 px
    paragraphSpacing: 8,     // 0-16 px
    textAlign: 'justify',    // justify | left
    contentPadding: 20,      // 12-40 px (left/right margin of content area)
  },

  // Editor state
  splitRatio: 0.42,
  cursorPos: null,  // { line, ch }
};

const listeners = new Set();
let debounceTimer = null;

/** Subscribe to state changes. Returns unsubscribe function. */
export function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/** Notify all listeners (debounced by default). */
export function notify(opts = {}) {
  if (opts.immediate) {
    clearTimeout(debounceTimer);
    flush();
    return;
  }
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(flush, 250);
}

function flush() {
  for (const cb of listeners) {
    try { cb(state); } catch (e) { console.error('State listener error:', e); }
  }
}

/** Patch state shallowly and notify. */
export function update(patch, opts) {
  Object.assign(state, patch);
  notify(opts);
}

/** Deep-set a nested path (dot-notation). */
export function setPath(path, value, opts) {
  const keys = path.split('.');
  let obj = state;
  for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
  obj[keys[keys.length - 1]] = value;
  notify(opts);
}

/** Replace entire state (used by loadHTML / loadDraft). */
export function replaceState(newState) {
  Object.assign(state, newState);
  notify({ immediate: true });
}
