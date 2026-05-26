# 大学生生活幸福指数调研可视化报告 - 技术架构文档

## 1. 架构设计

```
┌─────────────────────────────────────────────────────────┐
│                    页面结构（单页应用）                    │
├─────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
│  │  Hero区域   │  │  内容主体   │  │  数据可视化区   │  │
│  │  (Header)   │  │  (Sections) │  │  (Charts)       │  │
│  └─────────────┘  └─────────────┘  └─────────────────┘  │
├─────────────────────────────────────────────────────────┤
│                      样式层 (CSS)                        │
│  - CSS Variables 定义配色系统                           │
│  - Flexbox/Grid 响应式布局                               │
│  - Animations & Transitions                            │
├─────────────────────────────────────────────────────────┤
│                      脚本层 (JS)                         │
│  - Chart.js 图表渲染                                    │
│  - Intersection Observer 滚动动画                       │
│  - 平滑滚动导航控制                                     │
└─────────────────────────────────────────────────────────┘
```

## 2. 技术选型

### 2.1 前端技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| **HTML5** | - | 语义化页面结构 |
| **CSS3** | - | 样式、布局、动画 |
| **Vanilla JavaScript** | ES6+ | 交互逻辑、图表控制 |
| **Chart.js** | 4.x | 数据可视化图表 |
| **Google Fonts** | - | 字体加载 |

### 2.2 外部资源

#### CDN引入
```
- Chart.js: https://cdn.jsdelivr.net/npm/chart.js
- Google Fonts: Noto Sans SC + DM Sans
```

#### Emoji图标系统
使用Unicode标准emoji作为数据状态标识：
- 🌟 顶级 (Excellent)
- 💪 人上人 (Above Average)  
- 😊 夯 (Good)
- 😐 NPC (Neutral)
- 😢 拉完了 (Poor)

### 2.3 文件结构

```
my_report/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── main.js         # 主逻辑文件
└── assets/
    └── (无外部图片依赖，使用CSS生成装饰)
```

## 3. 页面路由/锚点定义

| 锚点ID | 章节名称 | 导航标签 |
|--------|----------|----------|
| `#hero` | 封面区域 | 首页 |
| `#background` | 研究背景 | 背景 |
| `#methodology` | 研究方法 | 方法 |
| `#findings` | 核心发现 | 发现 |
| `#analysis` | 深度分析 | 分析 |
| `#theory` | 理论解释 | 理论 |
| `#strategy` | 教育策略 | 策略 |
| `#conclusion` | 结论 | 结论 |
| `#references` | 参考文献 | 参考 |

## 4. 数据模型

### 4.1 问卷数据结构

```javascript
// 样本数据
const sampleData = {
  total: 26,
  grade: {
    freshman: 22,    // 84.62%
    sophomore: 1,    // 3.85%
    junior: 2,       // 7.69%
    senior: 1        // 3.85%
  },
  gender: {
    male: 15,        // 57.69%
    female: 11       // 42.31%
  }
};

// 满意度数据（5级：夯、顶级、人上人、NPC、拉完了）
const surveyResults = {
  majorSatisfaction: {
    label: "专业满意度",
    data: [19.23, 7.69, 23.08, 23.08, 26.92],  // [夯, 顶级, 人上人, NPC, 拉完了]
    highlight: "拉完了最高26.92%"
  },
  coursePressure: {...},
  roommateRelation: {...},
  belonging: {...},
  // ... 其他维度
};
```

### 4.2 图表配置

```javascript
// Chart.js 配置模板
const chartConfig = {
  type: 'bar', // 或 'doughnut', 'pie'
  data: {
    labels: ['夯', '顶级', '人上人', 'NPC', '拉完了'],
    datasets: [{
      data: [...],
      backgroundColor: ['#B8D4C8', '#F4A896', '#E8C87D', '#E8E4E1', '#D4A5A5'],
      borderRadius: 8,
    }]
  },
  options: {
    indexAxis: 'y', // 横向条形图
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true }
    }
  }
};
```

## 5. CSS架构

### 5.1 CSS变量定义

```css
:root {
  /* 主色调 */
  --color-coral: #F4A896;
  --color-mist-blue: #A8C5D9;
  
  /* 中性色 */
  --color-warm-gray: #E8E4E1;
  --color-dark-gray: #4A4A4A;
  --color-light-white: #FAFAFA;
  
  /* 点缀色 */
  --color-mint: #B8D4C8;
  --color-amber: #E8C87D;
  --color-rose: #D4A5A5;
  
  /* 字体 */
  --font-primary: 'Noto Sans SC', sans-serif;
  --font-accent: 'DM Sans', sans-serif;
  
  /* 间距 */
  --spacing-unit: 8px;
  --max-width: 1200px;
  --content-width: 800px;
  
  /* 动画 */
  --transition-fast: 300ms ease-out;
  --transition-medium: 500ms ease-out;
}
```

### 5.2 响应式断点

```css
/* 桌面优先 */
/* 平板 */
@media (max-width: 1024px) { ... }
/* 移动端 */
@media (max-width: 768px) { ... }
```

## 6. JavaScript模块

### 6.1 核心功能

```javascript
// 模块1: 图表初始化
function initCharts() {
  // 初始化所有Chart.js图表
}

// 模块2: 滚动动画
function initScrollAnimations() {
  // Intersection Observer 实现
}

// 模块3: 平滑滚动导航
function initSmoothScroll() {
  // 锚点跳转控制
}

// 模块4: 数据悬停交互
function initTooltips() {
  // 详细数据提示
}
```

### 6.2 初始化流程

```javascript
document.addEventListener('DOMContentLoaded', () => {
  initCharts();
  initScrollAnimations();
  initSmoothScroll();
  initNavigation();
});
```

## 7. 性能优化策略

### 7.1 加载优化
- CSS内联关键样式
- JavaScript延迟加载
- 字体display: swap

### 7.2 渲染优化
- CSS动画只使用transform和opacity
- 图表按需渲染（可见时初始化）
- 减少重排重绘

### 7.3 图表懒加载
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      renderChart(entry.target.dataset.chartId);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
```

## 8. 无障碍设计

- 语义化HTML标签
- 足够的颜色对比度（WCAG AA标准）
- 键盘可导航
- 屏幕阅读器文本替代
- focus状态可见

## 9. 浏览器兼容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

**文档版本：** v1.0  
**创建日期：** 2026-05-26  
**状态：** 待用户审批后实施
