# SPA 静态服务器

一个简单的 Node.js 静态服务器，用于托管已经构建好的前端项目。

## 环境要求

- Node.js 18 或更高版本
- npm

## 安装依赖

```bash
npm install
```

## 启动服务

```bash
npm start
```

默认访问地址：

```text
http://127.0.0.1:3000
```

## 配置

可以通过环境变量修改监听地址和端口：

```bash
HOST=0.0.0.0 PORT=8080 npm start
```

## 静态目录

服务器会托管 `dist` 目录下的文件：

```text
dist/
```

对于没有命中静态文件的请求，服务会返回 `dist/index.html`，用于支持前端 history 路由。
