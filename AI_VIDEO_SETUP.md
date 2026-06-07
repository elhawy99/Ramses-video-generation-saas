# 🎬 AI VIDEO GENERATION SETUP GUIDE
## Ramses Video Generation SaaS Platform

**Complete Setup Guide for Integrating Replicate AI Video Generation**

---

## 📋 TABLE OF CONTENTS

1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Step-by-Step Setup](#step-by-step-setup)
4. [Testing Locally](#testing-locally)
5. [Deployment](#deployment)
6. [Troubleshooting](#troubleshooting)

---

## 📖 OVERVIEW

This guide walks you through enabling AI video generation on your Ramses platform using the Replicate API.

**What You'll Get:**
- ✅ Users can describe videos
- ✅ AI automatically generates videos
- ✅ Videos are stored in database
- ✅ Users can download videos
- ✅ Credit system tracks usage

**Cost:** $0.01 per video

**Time Required:** 2-3 hours for full setup

---

## ✅ PREREQUISITES

Before starting, you need:

1. Ramses Codebase - Already cloned
2. Replicate Account - FREE (sign up at https://replicate.com)
3. Node.js - Already installed
4. MongoDB - Already running
5. .env File - Already created

---

## 🚀 STEP 1: GET REPLICATE API TOKEN (5 minutes)

1. Go to https://replicate.com
2. Click "Sign Up"
3. Use Google, GitHub, or email
4. Verify your email
5. Go to https://replicate.com/account/api-tokens
6. Copy your API token (starts with r8_)

---

## 🔧 STEP 2: UPDATE .ENV FILE

Edit `.env` in your project root:

```env
REPLICATE_API_TOKEN=r8_your_token_here
```

Replace `r8_your_token_here` with your actual token!

---

## 🧪 STEP 3: TEST LOCALLY

1. Start MongoDB:
   ```bash
   mongod
   ```

2. Start backend:
   ```bash
   cd backend
   npm run dev
   ```

3. Start frontend:
   ```bash
   cd frontend
   npm run dev
   ```

4. Sign up at http://localhost:3000
5. Click "Create Video"
6. Enter: "A sunset over mountains"
7. Select HD Quality
8. Click "Generate Video"

**Wait 1-2 minutes for video to generate!**

---

## 📤 STEP 4: DEPLOY TO PRODUCTION

1. Push code to GitHub:
   ```bash
   git add .
   git commit -m "Add AI video generation"
   git push origin main
   ```

2. Vercel automatically deploys frontend

3. Update Railway environment variables:
   - Add: REPLICATE_API_TOKEN=r8_your_token_here
   - Deploy automatically restarts

4. Test on live website!

---

## 🎉 YOU'RE DONE!

Your Ramses platform now generates real AI videos!

**Users can:**
1. Sign up (free)
2. Describe a video
3. Get AI-generated video (1-2 minutes)
4. Download their video
5. Subscribe for unlimited videos

---

## 📞 SUPPORT

For issues, contact: ma9933151@gmail.com

© 2024 Ramses Video Generation. All rights reserved.
