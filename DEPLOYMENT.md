# 🚀 HiAnime API - Render Deployment Guide

## 📋 About HiAnime API

This is a **Bun + Hono** based anime API that provides:
- ✅ Anime search and browse functionality
- ✅ Episode streaming links
- ✅ High-quality image CDN integration
- ✅ Rate limiting and CORS support
- ✅ Swagger UI documentation

## 🔧 Render Configuration

The `render.yaml` file is configured for Bun deployment:

```yaml
services:
  - type: web
    name: hianime-api
    env: bun
    buildCommand: bun install
    startCommand: bun start
    envVars:
      - key: NODE_ENV
        value: production
      - key: PORT
        value: 10000
      - key: ORIGIN
        value: "*"
      - key: BASE_URL
        value: "https://hianime-api.onrender.com"
      - key: RATE_LIMIT_WINDOW_MS
        value: "60000"
      - key: RATE_LIMIT_LIMIT
        value: "100"
    healthCheckPath: /ping
    autoDeploy: true
    plan: starter
```

## 🎯 Deployment Steps

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Configure for Render deployment"
   git push origin main
   ```

2. **Connect to Render:**
   - Go to [Render Dashboard](https://dashboard.render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository

3. **Configure Service:**
   - **Name**: `hianime-api`
   - **Environment**: `Bun`
   - **Build Command**: `bun install`
   - **Start Command**: `bun start`

4. **Environment Variables:**
   - `NODE_ENV`: `production`
   - `PORT`: `10000`
   - `ORIGIN`: `*`
   - `BASE_URL`: `https://hianime-api.onrender.com`
   - `RATE_LIMIT_WINDOW_MS`: `60000`
   - `RATE_LIMIT_LIMIT`: `100`

5. **Deploy:**
   - Click "Create Web Service"
   - Wait for build to complete (3-5 minutes)

## 🔍 API Endpoints

After deployment, your API will be available at:
`https://hianime-api.onrender.com`

### Available Endpoints:

- **Home Page**: `GET /api/v1/home`
- **Anime List**: `GET /api/v1/animes/{query}/{category}?page={page}`
- **Anime Details**: `GET /api/v1/anime/{animeId}`
- **Search**: `GET /api/v1/search?keyword={query}&page={page}`
- **Search Suggestions**: `GET /api/v1/search/suggestion?keyword={query}`
- **Episodes**: `GET /api/v1/episodes/{animeId}`
- **Episode Servers**: `GET /api/v1/servers?id={id}`
- **Streaming Links**: `GET /api/v1/stream?id={id}&server={server}&type={dub|sub}`

### Documentation:
- **Swagger UI**: `https://hianime-api.onrender.com/ui`
- **API Docs**: `https://hianime-api.onrender.com/doc`
- **Health Check**: `https://hianime-api.onrender.com/ping`

## 🔍 Troubleshooting

### Common Issues:

**"Build failed"**
- ✅ **Solution**: Ensure `bun` is selected as environment
- ✅ **Reason**: This is a Bun project, not Node.js

**"Port already in use"**
- ✅ **Solution**: Updated `index.js` to use `process.env.PORT`
- ✅ **Reason**: Render assigns dynamic ports

**"CORS errors"**
- ✅ **Solution**: `ORIGIN=*` allows all origins
- ✅ **Reason**: Configured for cross-origin requests

**"Rate limiting"**
- ✅ **Solution**: Configured with reasonable limits
- ✅ **Reason**: 100 requests per minute per IP

## 📊 Expected Build Output

```
✓ Installing dependencies with Bun
✓ Starting HiAnime API server
✓ Server running on port 10000
✓ Health check at /ping
```

## 🌐 After Deployment

Your HiAnime API will be live at:
`https://hianime-api.onrender.com`

### Test the API:

```bash
# Health check
curl https://hianime-api.onrender.com/ping

# Home page data
curl https://hianime-api.onrender.com/api/v1/home

# Search anime
curl "https://hianime-api.onrender.com/api/v1/search?keyword=naruto"
```

## 🔄 Auto-Deploy

- ✅ **Enabled**: Changes to main branch auto-deploy
- ✅ **Health Checks**: Automatic monitoring at `/ping`
- ✅ **Logs**: Available in Render dashboard

## 💡 Tips

1. **First Deploy**: May take 5-8 minutes (Bun cold start)
2. **Subsequent Deploys**: 2-3 minutes
3. **Free Tier**: 750 hours/month
4. **Bun Runtime**: Faster than Node.js for this API

## 🎉 Success!

Your HiAnime API will be live with:
- ✅ Real anime data scraping
- ✅ High-quality image CDN
- ✅ Episode streaming functionality
- ✅ Search and browse capabilities
- ✅ Rate limiting and security
- ✅ Swagger documentation
- ✅ CORS support for frontend integration

## 🔗 Update Your Anime Site

After deploying the API, update your anime streaming site's `lib/api.ts`:

```typescript
private baseUrl = 'https://hianime-api.onrender.com/api/v1';
```

This will connect your frontend to the newly deployed API! 