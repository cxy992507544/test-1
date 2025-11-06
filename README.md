# 工单管理系统

基于 React + TypeScript 构建的工单管理系统界面。

## 技术栈

- React 18
- TypeScript
- Vite
- CSS Modules

## 项目结构

```
src/
├── components/          # 可复用组件
│   ├── Avatar/         # 头像组件
│   ├── AvatarGroup/    # 头像组组件
│   ├── Badge/          # 徽章组件
│   ├── Button/         # 按钮组件
│   ├── TicketCard/     # 工单卡片组件
│   └── TicketSection/  # 工单分组组件
├── pages/              # 页面组件
│   └── TicketManagement/
├── types/              # TypeScript 类型定义
├── constants/          # 常量配置
├── data/               # 模拟数据
└── styles/             # 全局样式
```

## 设计特点

### 1. 组件抽象
- **原子组件**: Avatar, Badge, Button 等基础组件
- **复合组件**: AvatarGroup, TicketCard 等业务组件
- **布局组件**: TicketSection 用于内容分组

### 2. 代码风格
- 使用 TypeScript 严格模式
- CSS Modules 实现样式隔离
- 统一的命名规范和文件组织

### 3. 工程化思维
- 类型安全的数据模型
- 可配置的常量管理
- 清晰的目录结构
- 组件的高内聚低耦合

## 安装与运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 功能特性

- 工单状态分组展示（进行中、暂停中、未开始、历史数据）
- 工单卡片展示（类型、优先级、创建者、协作者、时间等信息）
- 历史工单的子工单展开显示
- 响应式布局设计
