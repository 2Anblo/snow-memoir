export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  stack: string[];
  year: string;
  link: string;
  github?: string;
  demo?: string;
  cover: string;
  role: string;
  duration: string;
  features: string[];
  highlights: { title: string; description: string }[];
}

export const projects: Project[] = [
  {
    id: "mobe",
    name: "墨白",
    description: "极简笔记应用。一个人的产品实验——验证从想法到上线的完整闭环。",
    longDescription: "墨白是一个极简 Markdown 笔记应用，Electron + React 实现。它是我验证产品完整闭环的实验：从一个想法出发，独立完成设计、开发、测试和发布。\\n\\n最宝贵的收获不是代码本身，而是理解了前后端协作的痛点。这让我在后端开发中更懂得如何为前端提供友好的接口设计。",
    stack: ["Electron", "React", "TypeScript"],
    year: "2024",
    link: "#",
    github: "#",
    cover: "/projects/mobe-cover.jpg",
    role: "独立开发",
    duration: "3 个月",
    features: ["Markdown 实时预览", "本地文件存储", "标签系统", "快捷键驱动"],
    highlights: [
      { title: "产品闭环", description: "从需求分析到用户反馈，走完了一个产品的完整生命周期。" },
      { title: "接口设计思维", description: "作为前端消费者，深刻理解了什么是好的 API 设计。" },
      { title: "跨端经验", description: "Electron 桌面端的开发经验补充了纯后端的技术视角。" },
    ],
  },
  {
    id: "shuangren",
    name: "霜刃",
    description: "AI 驱动的代码审查工具。Java 后端 + Python AI 服务，探索大模型在工程实践中的落地。",
    longDescription: "霜刃是一个 AI 代码审查工具，核心想法是让 AI 辅助发现代码中的潜在问题。系统分为两部分：Java 后端负责 Git 仓库管理、任务调度和结果存储；Python 服务负责调用 OpenAI API 进行代码分析。\\n\\n这个项目让我深入实践了 Java 与 Python 服务的跨语言协作，也积累了大量 LLM 集成的实战经验。",
    stack: ["Java", "Spring Boot", "Python", "OpenAI", "PostgreSQL"],
    year: "2024",
    link: "#",
    github: "#",
    cover: "/projects/shuangren-cover.jpg",
    role: "核心开发",
    duration: "4 个月",
    features: ["自动代码审查", "Git 仓库集成", "Java-Python 跨服务调用", "审查报告生成"],
    highlights: [
      { title: "跨语言架构", description: "Java 业务层 + Python AI 层的分层设计，通过 gRPC 高效通信。" },
      { title: "LLM 集成经验", description: "Prompt 工程、Token 优化、流式响应——完整的 AI 接入实践。" },
      { title: "工程化落地", description: "将 AI 能力产品化，而非炫技，关注实际审查准确率和开发者体验。" },
    ],
  },
  {
    id: "guitu",
    name: "归途",
    description: "微服务架构的完整实践。Spring Cloud 全家桶，从 0 搭建分布式系统。",
    longDescription: "归途是一个老建筑记录平台，是我深入实践微服务架构的项目。使用 Spring Cloud 全家桶：Nacos 注册配置中心、Gateway 网关、Sentinel 限流、Seata 分布式事务。\\n\\n从单体到微服务的拆分过程中，深刻理解了服务边界划分、数据一致性、链路追踪等核心问题。",
    stack: ["Java", "Spring Cloud", "Nacos", "MySQL", "Redis", "Docker"],
    year: "2023",
    link: "#",
    github: "#",
    cover: "/projects/guitu-cover.jpg",
    role: "后端负责人",
    duration: "5 个月",
    features: ["Spring Cloud 微服务", "Nacos 注册中心", "分布式事务", "Docker 容器化部署"],
    highlights: [
      { title: "微服务拆分", description: "根据 DDD 原则拆分服务边界，不是简单拆而是合理拆。" },
      { title: "分布式事务", description: "Seata AT 模式的实践，理解了 CAP 与 BASE 在实际业务中的权衡。" },
      { title: "运维意识", description: "Docker 化部署 + Nacos 配置管理，代码之外的基础设施能力。" },
    ],
  },
  {
    id: "jinghuo",
    name: "静火",
    description: "高并发电商核心系统。订单、库存、支付，后端工程师的试金石。",
    longDescription: "静火是一套高并发电商核心系统，负责订单、库存、支付三个核心模块。日常 QPS 过万，大促期间需要支撑十倍流量。\\n\\n项目中大量使用 Redis 缓存、消息队列削峰填谷、数据库分库分表等技术手段。每一次大促都是一次系统的压力测试。",
    stack: ["Java", "Spring Boot", "Redis", "Kafka", "MySQL", "RocketMQ"],
    year: "2023",
    link: "#",
    github: "#",
    cover: "/projects/jinghuo-cover.jpg",
    role: "核心开发",
    duration: "2 年",
    features: ["高并发订单处理", "Redis 缓存策略", "消息队列削峰", "库存扣减一致性"],
    highlights: [
      { title: "高并发实战", description: "从理论到实战，真正理解了缓存穿透、雪崩、击穿的区别与应对方案。" },
      { title: "数据一致性", description: "分布式环境下的库存扣减，最终一致性方案的设计与实现。" },
      { title: "故障意识", description: "经历过线上故障的洗礼，理解了监控、告警、降级在工程中的重要性。" },
    ],
  },
  {
    id: "cangfeng",
    name: "藏锋",
    description: "密码管理工具，Rust 核心 + Tauri 前端。后端工程师的跨语言探索。",
    longDescription: "藏锋是一个安全的密码管理工具，使用 Rust 编写加密核心，Tauri 构建桌面端。端到端 AES-256 加密，零信任架构。\\n\\n作为后端工程师，我想突破 Java 的舒适区。Rust 的内存安全和性能优势让我重新思考了系统编程的可能性。",
    stack: ["Rust", "Tauri", "AES-256", "SQLite"],
    year: "2022",
    link: "#",
    github: "#",
    cover: "/projects/cangfeng-cover.jpg",
    role: "独立开发",
    duration: "3 个月",
    features: ["Rust 加密核心", "AES-256 端到端加密", "Tauri 桌面端", "零信任架构"],
    highlights: [
      { title: "跨语言探索", description: "从 Java 到 Rust，完全不同的编程范式，拓宽了技术视野。" },
      { title: "安全实践", description: "深入理解了现代密码学的应用场景，不只是调用 API 而是理解原理。" },
      { title: "全栈独立完成", description: "后端 + 桌面端 + 加密算法，一个人走完全程。" },
    ],
  },
  {
    id: "shenyou",
    name: "深游",
    description: "交互式叙事引擎。状态机驱动的分支逻辑，后端架构设计的有趣实验。",
    longDescription: "深游是一个交互式叙事引擎，核心挑战在于用状态机管理数百个分支节点。\\n\\n后端使用 Node.js + MongoDB + GraphQL，但架构思想是通用的：如何设计一个灵活、可扩展的规则引擎。这个项目让我对状态机和领域驱动设计有了更深的理解。",
    stack: ["Node.js", "MongoDB", "GraphQL", "Framer Motion"],
    year: "2023",
    link: "#",
    github: "#",
    cover: "/projects/shenyou-cover.jpg",
    role: "全栈开发",
    duration: "4 个月",
    features: ["状态机引擎", "分支叙事系统", "可视化编辑器", "GraphQL API"],
    highlights: [
      { title: "状态机设计", description: "自研状态机引擎管理复杂分支，理解了状态模式的威力。" },
      { title: "DDD 实践", description: "领域驱动设计在创意项目中的应用，业务建模能力提升。" },
      { title: "架构思维", description: "如何设计一个不确定需求的产品架构——预留扩展，保持简洁。" },
    ],
  },
  {
    id: "suying",
    name: "素影",
    description: "图片处理工具。WebGL 实时滤镜，前端兴趣的延伸作品。",
    longDescription: "素影是一个轻量级图片处理工具，核心使用 WebGL 进行 GPU 加速的实时滤镜处理。\\n\\n作为后端工程师，我对前端技术始终保持好奇。这个项目让我深入了解了 WebGL、Canvas 和前端性能优化。偶尔写前端，像换一支笔写字，感觉不同但同样有趣。",
    stack: ["WebGL", "Canvas API", "TypeScript", "Vite"],
    year: "2022",
    link: "#",
    github: "#",
    demo: "#",
    cover: "/projects/suying-cover.jpg",
    role: "核心开发",
    duration: "3 个月",
    features: ["WebGL 实时滤镜", "GPU 加速处理", "批量处理", "东方美学滤镜预设"],
    highlights: [
      { title: "GPU 编程入门", description: "WebGL 着色器编程，理解了 GPU 并行计算的思维方式。" },
      { title: "前端性能", description: "4K 图片实时处理的前端性能优化，极限压榨浏览器能力。" },
      { title: "兴趣驱动", description: "不为工作，不为业绩，纯粹因为好奇而做。" },
    ],
  },
  {
    id: "wuxue",
    name: "无雪",
    description: "天气可视化 PWA。不到 200KB 的轻量应用，技术极简主义的实验。",
    longDescription: "无雪是一个天气可视化 PWA，用诗意的视觉语言呈现天气数据。\\n\\n整个应用不到 200KB，秒级加载。技术栈极简：原生 Canvas + Workbox PWA + OpenWeatherMap API。这个项目验证了'技术应该服务于体验，而非堆砌复杂度'的理念。",
    stack: ["Canvas API", "Workbox", "PWA", "Geolocation"],
    year: "2022",
    link: "#",
    github: "#",
    demo: "#",
    cover: "/projects/wuxue-cover.jpg",
    role: "独立开发",
    duration: "2 个月",
    features: ["Canvas 手绘动画", "PWA 离线使用", "程序化天气渲染", "极致轻量"],
    highlights: [
      { title: "极简技术栈", description: "不用框架，不写冗余代码，追求最小可行产品。" },
      { title: "PWA 实践", description: "Service Worker、缓存策略、离线体验，完整的 PWA 工程化。" },
      { title: "创意编程", description: "将天气数据转译为视觉，技术 + 艺术的跨界实验。" },
    ],
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
