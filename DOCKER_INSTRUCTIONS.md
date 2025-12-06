# 🐳 Docker Instructions for SockStar 3D

Complete guide to running SockStar with Docker.

## Prerequisites

Make sure you have Docker installed:
- **Docker Desktop** (for Mac/Windows): https://www.docker.com/products/docker-desktop
- **Docker Engine** (for Linux): https://docs.docker.com/engine/install/

Verify installation:
```bash
docker --version
docker-compose --version
```

## 🚀 Quick Start (Using Docker Compose)

The easiest way to run the application:

### 1. Build and Start
```bash
cd /home/neil/sockstar-3d
docker-compose up --build
```

### 2. Access the Application
Open your browser and visit: **http://localhost:3000**

### 3. Stop the Application
```bash
# Stop containers (Ctrl+C in the terminal, then)
docker-compose down
```

## 🔧 Manual Docker Commands

If you prefer to use Docker commands directly:

### Build the Docker Image
```bash
cd /home/neil/sockstar-3d
docker build -t sockstar-3d:latest .
```

### Run the Container
```bash
docker run -d \
  --name sockstar-3d \
  -p 3000:3000 \
  --restart unless-stopped \
  sockstar-3d:latest
```

### View Logs
```bash
docker logs -f sockstar-3d
```

### Stop the Container
```bash
docker stop sockstar-3d
docker rm sockstar-3d
```

## 📋 Useful Docker Commands

### View Running Containers
```bash
docker ps
```

### View All Containers (including stopped)
```bash
docker ps -a
```

### Remove the Image
```bash
docker rmi sockstar-3d:latest
```

### Restart Container
```bash
docker restart sockstar-3d
```

### Execute Commands Inside Container
```bash
docker exec -it sockstar-3d sh
```

### Check Container Health
```bash
docker inspect sockstar-3d | grep -A 10 Health
```

## 🔄 Development vs Production

### Development (Current npm run dev)
```bash
# Keep using:
npm run dev
# Accessible at: http://localhost:3002
```

### Production (Docker)
```bash
docker-compose up --build
# Accessible at: http://localhost:3000
```

## 🌐 Port Configuration

By default, the Docker container runs on **port 3000**.

To change the port, edit `docker-compose.yml`:
```yaml
ports:
  - "8080:3000"  # Access at http://localhost:8080
```

Or with manual Docker run:
```bash
docker run -d -p 8080:3000 --name sockstar-3d sockstar-3d:latest
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find what's using port 3000
sudo lsof -i :3000

# Or use a different port
docker run -d -p 3001:3000 --name sockstar-3d sockstar-3d:latest
```

### Build Fails
```bash
# Clean Docker cache and rebuild
docker-compose down
docker system prune -a
docker-compose up --build
```

### Container Won't Start
```bash
# Check logs
docker logs sockstar-3d

# Check if port is available
netstat -tulpn | grep 3000
```

### Out of Disk Space
```bash
# Remove unused Docker resources
docker system prune -a --volumes
```

## 📦 Image Information

- **Base Image**: node:20-alpine
- **Size**: ~200-300MB (optimized multi-stage build)
- **Security**: Runs as non-root user (nextjs)
- **Health Check**: Built-in HTTP health check

## 🔐 Environment Variables

Add environment variables in `docker-compose.yml`:
```yaml
environment:
  - NODE_ENV=production
  - PORT=3000
  - API_URL=https://api.example.com
```

## 📊 Monitoring

### View Resource Usage
```bash
docker stats sockstar-3d
```

### View Container Info
```bash
docker inspect sockstar-3d
```

## 🚢 Deployment

### Save Image to File
```bash
docker save sockstar-3d:latest | gzip > sockstar-3d.tar.gz
```

### Load Image from File
```bash
docker load < sockstar-3d.tar.gz
```

### Push to Docker Hub
```bash
# Tag the image
docker tag sockstar-3d:latest yourusername/sockstar-3d:latest

# Push to Docker Hub
docker push yourusername/sockstar-3d:latest
```

## ✅ Verification

After starting the container, verify everything works:

1. **Health Check**:
   ```bash
   curl http://localhost:3000
   ```

2. **Container Status**:
   ```bash
   docker ps | grep sockstar-3d
   ```

3. **Browse**: Open http://localhost:3000 in your browser

## 🎯 Best Practices

1. **Always use docker-compose** for easier management
2. **Check logs** if something doesn't work: `docker logs -f sockstar-3d`
3. **Rebuild after changes**: `docker-compose up --build`
4. **Clean up regularly**: `docker system prune`

## 🆘 Getting Help

If you encounter issues:
```bash
# Full container logs
docker logs sockstar-3d

# Interactive shell access
docker exec -it sockstar-3d sh

# Inspect container configuration
docker inspect sockstar-3d
```

---

**Your SockStar 3D app is now Dockerized! 🎉**
