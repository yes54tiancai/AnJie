# Todo App - 任务待办应用

一个简单的全栈任务管理应用，使用 React + Spring Boot + SQLite。

## 技术栈

- **前端**: React + Vite + Nginx
- **后端**: Spring Boot 3.x (Java 17)
- **数据库**: SQLite
- **部署**: Docker + Docker Compose

## 快速开始

### 方式一：Docker 部署（推荐）

```bash
# 启动所有服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

访问 http://localhost:3000

### 方式二：本地开发

**后端：**
```bash
cd backend
./mvnw spring-boot:run
```

**前端：**
```bash
cd frontend
npm install
npm run dev
```

## API 接口

| 方法 | 端点 | 描述 |
|------|------|------|
| GET | /api/tasks | 获取所有任务 |
| GET | /api/tasks/{id} | 获取单个任务 |
| POST | /api/tasks | 创建任务 |
| PUT | /api/tasks/{id} | 更新任务 |
| DELETE | /api/tasks/{id} | 删除任务 |
| PATCH | /api/tasks/{id}/complete | 完成任务 |

## 项目结构

```
todo-app/
├── backend/              # Spring Boot 后端
│   ├── src/
│   ├── Dockerfile
│   └── pom.xml
├── frontend/              # React 前端
│   ├── src/
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
└── README.md
```

## Mock 数据

首次启动会自动初始化以下示例任务：
1. 完成项目文档
2. 准备演示文稿
3. 代码评审

## 许可证

MIT
