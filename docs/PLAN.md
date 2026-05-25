# LAPS 开发计划

## 阶段总览

| 阶段 | 内容 | 预计文件数 | 依赖 |
|------|------|-----------|------|
| 阶段1 | 项目配置与基础设施 | 6 | - |
| 阶段2 | 类型定义与数据层 | 4 | 阶段1 |
| 阶段3 | 工具函数与状态管理 | 3 | 阶段2 |
| 阶段4 | 通用组件 | 5 | 阶段3 |
| 阶段5 | 页面组件 | 3 | 阶段4 |
| 阶段6 | 入口与路由集成 | 3 | 阶段5 |
| 阶段7 | 静态资源与部署配置 | 3 | 阶段6 |
| 阶段8 | 测试与验证 | - | 阶段7 |

---

## 阶段1：项目配置与基础设施

### 1.1 更新 package.json
- **文件**: `package.json`
- **内容**: 修改项目名称为 `laps-test`，确认所有依赖版本
- **状态**: ☐

### 1.2 配置 Tailwind CSS
- **文件**: `tailwind.config.js`
- **内容**: 森林色系自定义主题（cream、forest、moss、brown系列）
- **状态**: ☐

### 1.3 配置 PostCSS
- **文件**: `postcss.config.js`
- **内容**: Tailwind + autoprefixer 插件（npx 已自动生成）
- **状态**: ☐

### 1.4 配置 Vite
- **文件**: `vite.config.ts`
- **内容**: base 路径配置（COS 部署）、resolve alias
- **状态**: ☐

### 1.5 更新入口 HTML
- **文件**: `index.html`
- **内容**: 中文标题、meta 描述、lang="zh-CN"
- **状态**: ☐

### 1.6 全局样式
- **文件**: `src/index.css`
- **内容**: Tailwind 指令、全局样式（字体、背景色）、自定义工具类
- **状态**: ☐

---

## 阶段2：类型定义与数据层

### 2.1 TypeScript 类型定义
- **文件**: `src/types/index.ts`
- **内容**:
  - `Dimension` 类型（Load/Anchor/Pace/Strategy）
  - `PersonalityType` 接口（code, formalName, nickname, oneLiner, description, traits[], quote, momentsCopy, imageFile）
  - `Question` 接口（id, text, dimension, options[{text, value}]）
  - `QuizState` 接口（currentIndex, answers[], result, status）
- **状态**: ☐

### 2.2 16种人格数据
- **文件**: `src/data/personalities.ts`
- **内容**: 完整的16种人格数据数组，每种包含：
  - code（如 SNGW）
  - formalName（如 低耗蛰居型）
  - nickname（如 低能量老鼠人）
  - oneLiner（一句话）
  - description（详细介绍 100-200字）
  - traits（典型表现 5条）
  - quote（传播金句）
  - momentsCopy（朋友圈文案模板）
  - imageFile（对应素材文件名）
- **数据来源**: ChatGPT对话记录
- **状态**: ☐

### 2.3 20道测试题数据
- **文件**: `src/data/questions.ts`
- **内容**: 20道选择题数组，每题包含：
  - id（1-20）
  - text（题目文字）
  - dimension（'Load' | 'Anchor' | 'Pace' | 'Strategy'）
  - options[{text, value}]（2个选项，value对应维度端值）
- **题目分布**: 每维度5题，打乱顺序
- **状态**: ☐

### 2.4 人格映射表
- **文件**: `src/data/personalityMap.ts`
- **内容**: 代码→人格数据的 Map，用于快速查找
- **状态**: ☐

---

## 阶段3：工具函数与状态管理

### 3.1 计分逻辑
- **文件**: `src/utils/scoring.ts`
- **内容**:
  - `calculateResult(answers)` - 根据答案数组计算4维分数
  - `getDominantType(scores)` - 确定最终人格代码
  - 平局处理逻辑
- **状态**: ☐

### 3.2 分享工具
- **文件**: `src/utils/share.ts`
- **内容**:
  - `generateShareImage(element)` - html2canvas 生成图片
  - `copyToClipboard(text)` - 复制文案到剪贴板
  - `downloadImage(canvas)` - 下载图片
- **状态**: ☐

### 3.3 答题状态管理
- **文件**: `src/context/QuizContext.tsx`
- **内容**:
  - QuizProvider 组件
  - useQuiz hook
  - 状态：currentIndex, answers[], result, quizStatus
  - 动作：startQuiz, answerQuestion, resetQuiz, restoreProgress
  - **localStorage 集成**：
    - 每次选择后自动保存到 localStorage
    - 初始化时从 localStorage 恢复
    - 提供 `hasUnfinishedQuiz()` 检测函数
- **状态**: ☐

---

## 阶段4：通用组件

### 4.1 进度条组件
- **文件**: `src/components/ProgressBar.tsx`
- **内容**: 顶部进度条（当前题号/总题数），森林绿渐变
- **Props**: current, total
- **状态**: ☐

### 4.2 题目卡片组件
- **文件**: `src/components/QuestionCard.tsx`
- **内容**: 
  - 题目文字
  - 两个选项按钮（大号、圆角、森林绿边框）
  - 选中态样式
  - 点击后 300ms 延迟回调
- **Props**: question, onAnswer, isSelected
- **状态**: ☐

### 4.3 维度介绍组件
- **文件**: `src/components/DimensionIntro.tsx`
- **内容**: 四个维度的介绍卡片（首页使用），森林绿边框 + 浅苔绿背景
- **状态**: ☐

### 4.4 分享按钮组件
- **文件**: `src/components/ShareButton.tsx`
- **内容**:
  - "生成分享图片"按钮
  - "复制朋友圈文案"按钮
  - 加载态与完成态
- **Props**: personalityData, resultCardRef
- **状态**: ☐

### 4.5 结果卡片组件（用于截图）
- **文件**: `src/components/ResultCard.tsx`
- **内容**: 
  - 供 html2canvas 截图使用的卡片
  - 包含：人格图、代码、称号、一句话、金句
  - 固定宽度，适合社交媒体分享
  - 暖米色背景 + 森林绿装饰
- **Props**: personality, ref（forwardRef）
- **状态**: ☐

---

## 阶段5：页面组件

### 5.1 首页
- **文件**: `src/pages/HomePage.tsx`
- **组件结构**:
  ```
  <div className="min-h-screen bg-cream">
    {/* Hero区域 */}
    <div>标题 + 副标题 + 介绍文案</div>
    {/* 四维度介绍 */}
    <DimensionIntro />
    {/* 开始测试按钮 */}
    <button>开始测试</button>
    {/* 如有未完成测试，显示"继续测试" */}
  </div>
  ```
- **响应式**: 移动端垂直排列，PC端居中最大宽度
- **状态**: ☐

### 5.2 答题页
- **文件**: `src/pages/QuizPage.tsx`
- **组件结构**:
  ```
  <div className="min-h-screen bg-cream">
    <ProgressBar current={index+1} total={20} />
    <QuestionCard question={q} onAnswer={handleAnswer} />
    {/* 过渡动画 */}
  </div>
  ```
- **逻辑**:
  - 从 QuizContext 获取状态
  - 选择选项→保存答案→300ms延迟→跳转下一题
  - 检测 localStorage 中是否有未完成测试
  - 最后一题答完后计算结果并跳转
- **边界情况**: 直接访问/test无数据时跳回首页
- **状态**: ☐

### 5.3 结果页
- **文件**: `src/pages/ResultPage.tsx`
- **组件结构**:
  ```
  <div className="min-h-screen bg-cream">
    {/* 结果卡片（可截图区） */}
    <ResultCard ref={cardRef} personality={data} />
    {/* 人格详细介绍 */}
    {/* 典型表现列表 */}
    {/* 传播金句 */}
    {/* 朋友圈文案 */}
    {/* 分享按钮区 */}
    <ShareButton />
    {/* 重新测试按钮 */}
  </div>
  ```
- **边界情况**: 
  - URL参数中的typeCode无效 → 提示并跳回首页
  - 直接访问结果页无数据 → 跳回首页
- **状态**: ☐

---

## 阶段6：入口与路由集成

### 6.1 路由配置
- **文件**: `src/App.tsx`
- **内容**:
  ```
  <QuizProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/test" element={<QuizPage />} />
        <Route path="/result/:typeCode" element={<ResultPage />} />
      </Routes>
    </BrowserRouter>
  </QuizProvider>
  ```
- **状态**: ☐

### 6.2 应用入口
- **文件**: `src/main.tsx`
- **内容**: ReactDOM.createRoot + App 渲染
- **状态**: ☐

### 6.3 TypeScript 配置调整
- **文件**: `tsconfig.app.json`
- **内容**: 放宽 noUnusedLocals/noUnusedParameters（开发期间）
- **状态**: ☐

---

## 阶段7：静态资源与部署配置

### 7.1 复制图片素材
- **操作**: 将 `images/` 目录内容复制到 `public/images/`
- **状态**: ☐

### 7.2 腾讯云 COS 部署脚本
- **文件**: `deploy.sh`
- **内容**:
  - `npm run build`
  - 使用 COS CLI 上传 dist/ 到存储桶
  - 配置静态网站托管
- **状态**: ☐

### 7.3 404 页面处理
- **文件**: `public/404.html`
- **内容**: SPA 路由回退页面（COS 静态托管需要）
- **状态**: ☐

---

## 阶段8：测试与验证清单

### 功能测试
- ☐ 首页正常展示，点击"开始测试"跳转到答题页
- ☐ 答题页：每题正常显示、选择后自动跳转、进度条更新
- ☐ 刷新页面后恢复答题进度
- ☐ 有未完成测试时首页显示"继续测试"
- ☐ 全部完成后跳转结果页，URL 包含正确代码
- ☐ 结果页展示正确的人格信息
- ☐ 分享图片生成成功（html2canvas）
- ☐ 朋友圈文案可复制
- ☐ 直接访问 /result/无效代码 跳回首页
- ☐ 直接访问 /test 无数据时跳回首页

### 响应式测试
- ☐ 手机端（375px）布局正常
- ☐ 平板端（768px）布局正常
- ☐ PC端（1024px+）布局正常

### 配色检查
- ☐ 无蓝色/橙色/红色等鲜艳颜色
- ☐ 全站统一使用森林色系
- ☐ 文字对比度可读

---

## 文件结构总览

```
E:\LAPS\
├── docs/
│   ├── PRD.md              ← 产品需求文档
│   └── PLAN.md             ← 本文件
├── public/
│   ├── favicon.svg
│   ├── 404.html            ← COS SPA 回退
│   └── images/             ← 人格图片素材（16张PNG）
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── types/
│   │   └── index.ts
│   ├── data/
│   │   ├── personalities.ts
│   │   ├── questions.ts
│   │   └── personalityMap.ts
│   ├── utils/
│   │   ├── scoring.ts
│   │   └── share.ts
│   ├── context/
│   │   └── QuizContext.tsx
│   ├── hooks/
│   │   └── (in QuizContext.tsx 中)
│   ├── components/
│   │   ├── ProgressBar.tsx
│   │   ├── QuestionCard.tsx
│   │   ├── DimensionIntro.tsx
│   │   ├── ShareButton.tsx
│   │   └── ResultCard.tsx
│   └── pages/
│       ├── HomePage.tsx
│       ├── QuizPage.tsx
│       └── ResultPage.tsx
├── deploy.sh                ← 部署脚本
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
└── tsconfig.node.json
```
