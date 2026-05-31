export type SkillStatus = 'mastered' | 'learning' | 'exploring';
export type SkillCategory = 'backend' | 'ai' | 'devops' | 'frontend' | 'writing';
export type ConnectionType = 'dependency' | 'complementary' | 'progression';
export type ConnectionStrength = 'strong' | 'medium' | 'weak';

export interface SkillConnection {
  targetId: string;
  strength: ConnectionStrength;
  type: ConnectionType;
  description: string;
}

export interface Milestone {
  id: string;
  title: string;
  date: string;
  completed: boolean;
  description: string;
  xpReward: number;
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: number; // 1-5
  status: SkillStatus;
  progress: number; // 0-100
  experience: number;
  maxExperience: number;
  description: string;
  shortDescription: string;
  x: number; // 星图坐标 0-100
  y: number;
  connections: SkillConnection[];
  milestones: Milestone[];
  heatmap: number[]; // 7 days
}

export interface SkillCategoryInfo {
  id: SkillCategory;
  name: string;
  color: string;
}

export const categories: SkillCategoryInfo[] = [
  { id: 'backend', name: '后端', color: '#0E0E0E' },
  { id: 'ai', name: 'AI', color: '#8E1F1F' },
  { id: 'devops', name: '工程', color: '#B79A5B' },
  { id: 'frontend', name: '前端', color: '#8A8178' },
  { id: 'writing', name: '写作', color: '#5B7A6E' },
];

export const skills: Skill[] = [
  // Backend - Core
  {
    id: 'java',
    name: 'Java',
    category: 'backend',
    level: 4,
    status: 'mastered',
    progress: 88,
    experience: 8800,
    maxExperience: 10000,
    description: '主力编程语言，深入 JVM、并发编程、性能调优',
    shortDescription: '主力语言，深入 JVM',
    x: 50, y: 50,
    connections: [
      { targetId: 'springboot', strength: 'strong', type: 'dependency', description: 'Spring Boot 基于 Java' },
      { targetId: 'mysql', strength: 'strong', type: 'complementary', description: 'Java 生态的标准数据库' },
      { targetId: 'redis', strength: 'strong', type: 'complementary', description: 'Java 高并发标配缓存' },
      { targetId: 'kafka', strength: 'medium', type: 'complementary', description: 'Java 异步消息处理' },
      { targetId: 'rust', strength: 'weak', type: 'complementary', description: '另一把值得学习的刀' },
    ],
    milestones: [
      { id: 'm1', title: 'Java 基础语法', date: '2017', completed: true, description: '从 Hello World 到面向对象', xpReward: 100 },
      { id: 'm2', title: 'JVM 深入理解', date: '2020', completed: true, description: '内存模型、GC 算法、性能调优', xpReward: 500 },
      { id: 'm3', title: '高并发编程', date: '2022', completed: true, description: '线程池、锁优化、无锁编程', xpReward: 500 },
      { id: 'm4', title: 'GraalVM Native Image', date: '2024', completed: false, description: '云原生时代的 Java 启动优化', xpReward: 300 },
    ],
    heatmap: [0.9, 0.8, 1.0, 0.7, 0.6, 0.9, 0.8],
  },
  {
    id: 'springboot',
    name: 'Spring Boot',
    category: 'backend',
    level: 4,
    status: 'mastered',
    progress: 85,
    experience: 8500,
    maxExperience: 10000,
    description: '日常开发框架，理解自动配置原理和扩展机制',
    shortDescription: '日常框架，理解自动配置',
    x: 35, y: 30,
    connections: [
      { targetId: 'springcloud', strength: 'strong', type: 'progression', description: '微服务进阶' },
      { targetId: 'mysql', strength: 'medium', type: 'complementary', description: 'Spring Data 整合' },
      { targetId: 'redis', strength: 'medium', type: 'complementary', description: 'Spring Cache 集成' },
    ],
    milestones: [
      { id: 'm1', title: '第一个 Spring Boot 项目', date: '2018', completed: true, description: 'CRUD 入门', xpReward: 100 },
      { id: 'm2', title: '自动配置原理深入', date: '2021', completed: true, description: '@Conditional、Starter 自定义', xpReward: 500 },
      { id: 'm3', title: '源码阅读', date: '2023', completed: true, description: 'IOC、AOP 底层实现', xpReward: 500 },
    ],
    heatmap: [0.8, 0.7, 0.9, 0.6, 0.5, 0.8, 0.7],
  },
  {
    id: 'springcloud',
    name: 'Spring Cloud',
    category: 'backend',
    level: 3,
    status: 'mastered',
    progress: 72,
    experience: 7200,
    maxExperience: 10000,
    description: '微服务架构实践，Nacos、Gateway、Sentinel 全家桶',
    shortDescription: '微服务架构实践',
    x: 22, y: 18,
    connections: [
      { targetId: 'nacos', strength: 'strong', type: 'dependency', description: '注册配置中心' },
      { targetId: 'docker', strength: 'medium', type: 'complementary', description: '容器化部署' },
      { targetId: 'kafka', strength: 'medium', type: 'complementary', description: '服务间异步通信' },
    ],
    milestones: [
      { id: 'm1', title: '单体拆微服务', date: '2021', completed: true, description: 'DDD 服务边界划分', xpReward: 500 },
      { id: 'm2', title: '生产环境部署', date: '2022', completed: true, description: 'Nacos + Gateway 集群', xpReward: 500 },
    ],
    heatmap: [0.5, 0.4, 0.6, 0.3, 0.4, 0.5, 0.4],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'backend',
    level: 4,
    status: 'mastered',
    progress: 80,
    experience: 8000,
    maxExperience: 10000,
    description: '索引优化、查询调优、分库分表、事务机制',
    shortDescription: '索引、调优、分库分表',
    x: 70, y: 30,
    connections: [
      { targetId: 'redis', strength: 'strong', type: 'complementary', description: '缓存 + 数据库经典组合' },
    ],
    milestones: [
      { id: 'm1', title: 'SQL 调优实战', date: '2019', completed: true, description: 'Explain 分析、索引优化', xpReward: 300 },
      { id: 'm2', title: '分库分表实践', date: '2022', completed: true, description: 'ShardingSphere 应用', xpReward: 500 },
    ],
    heatmap: [0.6, 0.7, 0.5, 0.8, 0.6, 0.5, 0.7],
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'backend',
    level: 4,
    status: 'mastered',
    progress: 78,
    experience: 7800,
    maxExperience: 10000,
    description: '缓存策略、分布式锁、限流、高可用部署',
    shortDescription: '缓存、分布式锁、限流',
    x: 75, y: 55,
    connections: [
      { targetId: 'kafka', strength: 'weak', type: 'complementary', description: '缓存 + 消息队列组合拳' },
    ],
    milestones: [
      { id: 'm1', title: '缓存三剑客', date: '2020', completed: true, description: '穿透、雪崩、击穿防护', xpReward: 300 },
      { id: 'm2', title: 'Redisson 分布式锁', date: '2021', completed: true, description: '看门狗、红锁', xpReward: 300 },
    ],
    heatmap: [0.7, 0.6, 0.8, 0.5, 0.7, 0.6, 0.8],
  },
  {
    id: 'kafka',
    name: 'Kafka',
    category: 'backend',
    level: 3,
    status: 'learning',
    progress: 60,
    experience: 6000,
    maxExperience: 10000,
    description: '消息队列核心原理，削峰填谷，Exactly-Once 语义',
    shortDescription: '消息队列，削峰填谷',
    x: 65, y: 75,
    connections: [
      { targetId: 'docker', strength: 'weak', type: 'complementary', description: 'Kafka 容器化部署' },
    ],
    milestones: [
      { id: 'm1', title: 'Kafka 基础使用', date: '2021', completed: true, description: 'Producer、Consumer、Topic', xpReward: 200 },
      { id: 'm2', title: '生产环境调优', date: '2024', completed: false, description: '分区策略、ISR 机制', xpReward: 500 },
    ],
    heatmap: [0.3, 0.4, 0.2, 0.5, 0.3, 0.4, 0.3],
  },

  // AI
  {
    id: 'llm',
    name: 'LLM',
    category: 'ai',
    level: 2,
    status: 'learning',
    progress: 45,
    experience: 4500,
    maxExperience: 10000,
    description: '大模型集成、Prompt 工程、RAG 架构、AI Agent',
    shortDescription: '大模型集成与工程化',
    x: 20, y: 55,
    connections: [
      { targetId: 'java', strength: 'medium', type: 'complementary', description: 'Java 集成 LLM SDK' },
      { targetId: 'rag', strength: 'strong', type: 'progression', description: 'RAG 是 LLM 落地关键' },
    ],
    milestones: [
      { id: 'm1', title: '第一个 AI 项目', date: '2024', completed: true, description: 'Spring Boot 集成 OpenAI', xpReward: 500 },
      { id: 'm2', title: 'Prompt 工程化', date: '2024', completed: false, description: '模板管理、版本控制', xpReward: 300 },
      { id: 'm3', title: 'RAG 架构搭建', date: '2025', completed: false, description: '向量数据库 + 检索增强', xpReward: 500 },
    ],
    heatmap: [0.5, 0.6, 0.8, 0.7, 0.9, 0.8, 0.7],
  },
  {
    id: 'rag',
    name: 'RAG',
    category: 'ai',
    level: 1,
    status: 'exploring',
    progress: 20,
    experience: 2000,
    maxExperience: 10000,
    description: '检索增强生成，向量数据库，Embedding 模型',
    shortDescription: '检索增强生成',
    x: 12, y: 40,
    connections: [
      { targetId: 'llm', strength: 'strong', type: 'dependency', description: 'LLM 的能力增强' },
    ],
    milestones: [
      { id: 'm1', title: 'RAG 原理学习', date: '2024', completed: true, description: '理解检索 + 生成流程', xpReward: 100 },
      { id: 'm2', title: '向量数据库实践', date: '2025', completed: false, description: 'Milvus / Pinecone', xpReward: 500 },
    ],
    heatmap: [0.2, 0.1, 0.3, 0.2, 0.4, 0.3, 0.2],
  },

  // DevOps
  {
    id: 'docker',
    name: 'Docker',
    category: 'devops',
    level: 3,
    status: 'mastered',
    progress: 70,
    experience: 7000,
    maxExperience: 10000,
    description: '容器化部署，镜像优化，Compose 编排',
    shortDescription: '容器化部署',
    x: 35, y: 72,
    connections: [
      { targetId: 'k8s', strength: 'strong', type: 'progression', description: '容器编排进阶' },
    ],
    milestones: [
      { id: 'm1', title: 'Docker 基础', date: '2020', completed: true, description: '镜像、容器、Dockerfile', xpReward: 200 },
      { id: 'm2', title: '生产部署', date: '2022', completed: true, description: '多阶段构建、镜像优化', xpReward: 300 },
    ],
    heatmap: [0.4, 0.3, 0.5, 0.4, 0.3, 0.4, 0.5],
  },
  {
    id: 'k8s',
    name: 'K8s',
    category: 'devops',
    level: 2,
    status: 'exploring',
    progress: 30,
    experience: 3000,
    maxExperience: 10000,
    description: '容器编排，Pod 管理，Service 网络',
    shortDescription: '容器编排',
    x: 28, y: 82,
    connections: [],
    milestones: [
      { id: 'm1', title: 'K8s 概念学习', date: '2024', completed: true, description: 'Pod、Deployment、Service', xpReward: 100 },
      { id: 'm2', title: '集群搭建', date: '2025', completed: false, description: '自建 K8s 集群', xpReward: 500 },
    ],
    heatmap: [0.1, 0.2, 0.1, 0.1, 0.2, 0.1, 0.1],
  },
  {
    id: 'nacos',
    name: 'Nacos',
    category: 'devops',
    level: 3,
    status: 'mastered',
    progress: 65,
    experience: 6500,
    maxExperience: 10000,
    description: '注册中心、配置中心、服务发现',
    shortDescription: '注册配置中心',
    x: 15, y: 25,
    connections: [],
    milestones: [
      { id: 'm1', title: 'Nacos 集群部署', date: '2021', completed: true, description: '生产环境高可用', xpReward: 300 },
    ],
    heatmap: [0.3, 0.2, 0.3, 0.4, 0.3, 0.2, 0.3],
  },

  // Frontend
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    level: 2,
    status: 'learning',
    progress: 55,
    experience: 5500,
    maxExperience: 10000,
    description: '兴趣使然的前端探索，组件化思维、Hooks、状态管理',
    shortDescription: '兴趣驱动的前端探索',
    x: 82, y: 42,
    connections: [
      { targetId: 'java', strength: 'weak', type: 'complementary', description: '前后端思维的互补' },
    ],
    milestones: [
      { id: 'm1', title: '第一个 React 项目', date: '2023', completed: true, description: '个人博客', xpReward: 200 },
      { id: 'm2', title: '这个网站', date: '2024', completed: true, description: '独立设计与实现', xpReward: 500 },
    ],
    heatmap: [0.4, 0.5, 0.3, 0.6, 0.5, 0.7, 0.6],
  },

  // Writing
  {
    id: 'writing',
    name: '写作',
    category: 'writing',
    level: 3,
    status: 'mastered',
    progress: 75,
    experience: 7500,
    maxExperience: 10000,
    description: '技术博客、学习笔记、用写作整理思考',
    shortDescription: '技术博客与思考整理',
    x: 85, y: 70,
    connections: [
      { targetId: 'java', strength: 'weak', type: 'complementary', description: '输出倒逼输入' },
    ],
    milestones: [
      { id: 'm1', title: '开始写博客', date: '2019', completed: true, description: '记录学习过程', xpReward: 200 },
      { id: 'm2', title: '系列文章', date: '2023', completed: true, description: 'Java 并发系列', xpReward: 500 },
    ],
    heatmap: [0.6, 0.5, 0.7, 0.5, 0.6, 0.8, 0.7],
  },
];

export function getSkillById(id: string): Skill | undefined {
  return skills.find((s) => s.id === id);
}

export const playerProfile = {
  title: 'Java 后端工程师',
  level: 24,
  totalExperience: 12580,
  nextLevelExperience: 16000,
  masteredCount: 6,
  learningCount: 3,
  exploringCount: 4,
  monthlyGrowth: 320,
  streakDays: 12,
};

export const statusLabels: Record<SkillStatus, string> = {
  mastered: '已掌握',
  learning: '学习中',
  exploring: '待探索',
};

export const statusColors: Record<SkillStatus, { bg: string; border: string; text: string }> = {
  mastered: { bg: 'rgba(14, 14, 14, 0.08)', border: 'rgba(14, 14, 14, 0.2)', text: '#0E0E0E' },
  learning: { bg: 'rgba(142, 31, 31, 0.06)', border: 'rgba(142, 31, 31, 0.3)', text: '#8E1F1F' },
  exploring: { bg: 'rgba(138, 129, 120, 0.06)', border: 'rgba(138, 129, 120, 0.2)', text: '#8A8178' },
};
