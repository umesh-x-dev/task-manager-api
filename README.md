# Task Manager API

![CI Pipeline](https://github.com/umesh-x-dev/task-manager-api/actions/workflows/ci.yml/badge.svg)

A Node.js and Express REST API for managing tasks, containerized with Docker and tested through a GitHub Actions CI pipeline.

## Pipeline
Push → Lint → Test → Security audit → Docker build

## Endpoints
- `GET /health`
- `GET /tasks`
- `POST /tasks`
- `PUT /tasks/:id`
- `DELETE /tasks/:id`

## Run locally
```bash
npm install
npm start
```

## Run tests
```bash
npm test
```

## Run with Docker
```bash
docker build -t task-manager-api .
docker run -p 3000:3000 task-manager-api
```
**Live demo:** https://task-manager-api-t9rp.onrender.com/health
**Docker Hub:** https://hub.docker.com/r/umesh12321/task-manager-api

> The free Render plan sleeps when idle, so the first request may take about a minute.