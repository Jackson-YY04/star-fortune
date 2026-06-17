## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend["前端层 - React 18 + TypeScript"]
        Router["React Router v6 路由"]
        Store["Zustand 学习状态/进度/收藏"]
        Pages["页面组件"]
        Components["通用组件 (Card/Button/Progress/RingChart)"]
        Hooks["自定义 Hooks (useSpeech/useProgress/useStats)"]
    end
    subgraph Data["数据层"]
        Words["词库数据 (按章节分主题)"]
        Storage["localStorage 持久化"]
        TTS["Web Speech API (听写发音)"]
    end
    Frontend --> Data
    Words --> Storage
    Hooks --> TTS
```

纯前端项目，无需后端服务。词库以 TypeScript 常量形式按主题分文件存放，学习进度、收藏、统计通过 localStorage 持久化。

## 2. 技术说明

- **框架**：React@18 + TypeScript
- **构建工具**：Vite@5
- **模板**：react-ts
- **样式**：Tailwind CSS@3 + CSS Modules（特殊纹理/动画）
- **状态管理**：Zustand（含 persist 中间件）
- **路由**：React Router DOM v6
- **图标**：lucide-react
- **动画**：framer-motion（页面切换/卡片动画）+ CSS keyframes
- **图表**：自研 SVG 组件（雷达图、柱状图、环形进度），避免引入图表库
- **发音**：Web Speech API SpeechSynthesis（无需外部资源）
- **存储**：localStorage（通过 zustand/middleware/persist）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 首页 Dashboard |
| `/library` | 词库章节列表 |
| `/library/:chapterId` | 章节单词详情 |
| `/study/flashcard` | 闪卡学习（可带 `?chapter=` 或 `?mode=favorites`） |
| `/study/quiz` | 四选一测验（可带 `?chapter=`） |
| `/study/dictation` | 听写拼写（可带 `?chapter=`） |
| `/favorites` | 生词本 |
| `/stats` | 学习统计 |

## 4. 组件结构

```
src/
├── components/
│   ├── layout/
│   │   ├── AppShell.tsx          # 全局壳：顶部导航 + 主内容区
│   │   └── BottomTab.tsx         # 移动端底部 Tab
│   ├── ui/
│   │   ├── Card.tsx              # 纸纹卡片容器
│   │   ├── Button.tsx            # 通用按钮（含三色变体）
│   │   ├── ProgressRing.tsx      # 环形进度
│   │   ├── ProgressBar.tsx       # 线性进度
│   │   ├── RadialChart.tsx       # SVG 雷达图
│   │   ├── BarChart.tsx          # 7 日柱状图
│   │   ├── PaperNoise.tsx        # 纸张噪点背景
│   │   └── FlipCard.tsx          # 翻面动画容器
│   └── decoration/
│       ├── FeatherPen.tsx        # 装饰羽毛笔 SVG
│       └── InkSplash.tsx         # 墨迹装饰
├── pages/
│   ├── Home.tsx
│   ├── Library.tsx
│   ├── ChapterDetail.tsx
│   ├── Flashcard.tsx
│   ├── Quiz.tsx
│   ├── Dictation.tsx
│   ├── Favorites.tsx
│   └── Stats.tsx
├── data/
│   ├── chapters.ts               # 12 章节元数据
│   └── words/
│       ├── nature.ts             # 自然地理
│       ├── plants.ts             # 植物
│       ├── animals.ts            # 动物
│       ├── people.ts             # 人物
│       ├── actions.ts            # 动作
│       ├── personality.ts        # 性格
│       ├── emotion.ts            # 情感
│       ├── culture.ts            # 文化教育
│       ├── health.ts             # 健康医疗
│       ├── society.ts            # 社会经济
│       ├── technology.ts         # 科技
│       └── daily.ts              # 日常生活
├── hooks/
│   ├── useSpeech.ts              # Web Speech API 封装
│   ├── useProgress.ts            # 学习进度计算
│   └── useStreak.ts              # 连续打卡
├── store/
│   └── studyStore.ts             # Zustand 状态（含 persist）
├── types/
│   └── index.ts
├── lib/
│   └── utils.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 5. 数据模型

### 5.1 数据结构

```typescript
// 单词
interface Word {
  id: string;                    // 唯一 ID
  word: string;                  // 英文
  phonetic: string;              // IPA 音标
  pos: string;                   // 词性 (n./v./adj./adv.)
  meaning: string;               // 中文释义
  example: string;               // 英文例句
  exampleCN: string;             // 例句中文翻译
}

// 章节
interface Chapter {
  id: string;                    // 章节 ID
  name: string;                  // 章节中文名
  nameEN: string;                // 章节英文名
  icon: string;                  // lucide 图标名
  color: string;                 // 主题色 HEX
  wordCount: number;             // 单词数
}

// 学习记录（每词一条）
interface WordRecord {
  wordId: string;
  status: 'unknown' | 'vague' | 'known';  // 不认识/模糊/认识
  reviewCount: number;           // 复习次数
  lastReviewAt: number;          // 最近复习时间戳
  isFavorite: boolean;           // 是否收藏
}

// 每日统计
interface DailyStat {
  date: string;                  // YYYY-MM-DD
  learned: number;               // 当日学习词数
  quizScore: number;             // 测验最高分
}

// 全局状态 (Zustand)
interface StudyStore {
  records: Record<string, WordRecord>;   // 单词 -> 记录
  dailyStats: Record<string, DailyStat>; // 日期 -> 统计
  streak: number;                        // 连续打卡天数
  lastStudyDate: string | null;          // 上次学习日期
  dailyGoal: number;                     // 每日目标，默认 20

  // actions
  setWordStatus: (wordId: string, status: WordRecord['status']) => void;
  toggleFavorite: (wordId: string) => void;
  recordLearn: (count: number) => void;
  resetAll: () => void;
}
```

### 5.2 词库组织

- 12 个主题章节，每个章节 30-50 个单词，共 400+ 词（首版可扩展）
- 章节分类参照雅思词汇真经：自然地理、植物、动物、人物、动作、性格、情感、文化教育、健康医疗、社会经济、科技、日常生活
- 每个单词含：英文、音标、词性、中文、英文例句、中文例句

### 5.3 持久化策略

- `records`、`dailyStats`、`streak`、`lastStudyDate` 全部写入 localStorage
- localStorage key：`ielts-zhenjing-study-v1`
- 启动时通过 zustand/persist 自动 hydrate

## 6. 关键实现说明

### 6.1 闪卡学习

- 每次进入随机打乱当前章节（或生词本）单词顺序
- 卡片正面显示英文+音标，点击/点击底部按钮翻面
- 三色按钮对应 unknown/vague/known，写入 store
- 完成一组（10 个）后自动返回首页

### 6.2 四选一测验

- 随机抽取 10 题，每题从当前章节随机抽一个单词作为「正确项」，从其他章节抽 3 个释义混淆项
- 题型两种随机：① 看英文选中文 ② 看中文选英文
- 答对：选项 scale 弹跳 + 中央撒花 + 立即进入下一题
- 答错：选项红色晃动 0.5s + 显示正确答案 + 1s 后进入下一题
- 完成展示得分、用时、错题列表

### 6.3 听写拼写

- 播放按钮调用 `useSpeech` 朗读单词（英式发音优先，fallback 浏览器默认）
- 用户输入框逐字符与正确答案比对，正确的字符变绿，错误的变红
- 提交后显示对错 + 单词完整释义，「下一个」按钮进入下一题

### 6.4 装饰纹理

- 全站 `<body>` 叠加一层 SVG `<feTurbulence>` 噪点作为底纹（pointer-events: none）
- 卡片背景使用 CSS 多层渐变 + 极淡的纤维纹理 PNG（base64 inline）

### 6.5 动画与微交互

- 页面切换：framer-motion AnimatePresence 包裹路由出口，opacity + y 位移
- 进度环：SVG stroke-dasharray 动画 + 中央数字 count-up
- 听写播放：CSS keyframe 三圈水波纹
- 答题正确：中央 6 个小色点向上飞散（CSS keyframe）
