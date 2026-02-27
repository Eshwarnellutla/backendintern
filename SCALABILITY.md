# Scalability & Deployment Note

As applications scale in terms of requests per second (RPS) and data volume, the current monolithic structure with a local MongoDB requires upgrading. Below are key ways to adapt this project for scale and production readiness.

## 1. Architectural Scaling
- **Microservices Shift**: If the application gains features (like a heavy notification engine or analytics), we should decouple the `Auth Service` and `Task Service` into independently deployable containers.
- **Load Balancing**: Use Nginx or AWS ALB (Application Load Balancer) to distribute incoming traffic across multiple instances of the Node.js backend.
- **Horizontal Pod Autoscaling**: Deploy via Kubernetes (K8s) so that the core backend services scale horizontally based on CPU or memory thresholds.

## 2. Caching Strategy
- **Redis Integration**: 
  - Store JWT blocklists (if we add logout invalidation) inside a Redis cache.
  - Implement caching on `GET /tasks` where if a user's task list is frequently requested but rarely changed, we hit the fast memory footprint of Redis before touching MongoDB.
  - Rate limiting via tools like `express-rate-limit` using a Redis store to prevent brute-force endpoints (e.g., `/auth/login`).

## 3. Database Management
- **MongoDB Clusters**: Shift from local un-sharded DB to a managed MongoDB Atlas cluster to handle horizontal scaling, replication, and failovers across multiple availability zones.
- **Indexing**: The existing application queries tasks primarily by `user: req.user.id`. Setting up a database-level Index on `{ user: 1, status: 1 }` in the MongoDB Task collection will significantly boost read performance.

## 4. Deployment Readiness
- **Dockerization**: The immediate next step is creating `Dockerfile`s and a `docker-compose.yml` to package the frontend (nginx-alpine), the backend (node-alpine), and the db (mongo). This ensures reproducible local dev environments and immediate prod CI/CD readiness.
- **Logging & Monitoring**: Replace standard `morgan` prints with structured logging (e.g., `Winston` or `Pino`) piped into the ELK stack or Datadog. Implement health check endpoints for uptime monitoring.

## 5. Security enhancements
- Rotating secrets (AWS Secrets Manager) rather than relying on standard `.env` values.
- Implementation of CSRF tokens and setting JWT inside encrypted `HttpOnly` Cookies instead of localStorage to prevent XSS.
