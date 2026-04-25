# PneumoNet v2: Premium AI Pneumonia Detection

A full-stack, state-of-the-art medical imaging application using Deep Learning.

## Tech Stack
- **Frontend**: Next.js 15, Tailwind CSS 4, Framer Motion, Lucide React
- **Backend**: FastAPI, Uvicorn, FastAI (PyTorch)
- **Model**: ResNet50 fine-tuned for Pneumonia Detection

## Directory Structure
- `backend/`: FastAPI server and AI model (`export.pkl`)
- `frontend/`: Next.js application

## How to Run Locally

### 1. Start the Backend
Open a terminal in the `backend/` directory:
```bash
# It is recommended to use the existing 'pneumonia_env' virtual environment
cd backend
../../pneumonia_env/bin/python main.py
```
The backend will start at `http://localhost:8000`.

### 2. Start the Frontend
Open a new terminal in the `frontend/` directory:
```bash
cd frontend
npm install
npm run dev
```
The frontend will start at `http://localhost:3000`.

## Features
- **Dashboard UI**: Modern healthcare dashboard with glassmorphism.
- **Real-time Inference**: Sub-second analysis of chest X-rays.
- **Interactive Results**: Animated probability bars and classification alerts.
- **Mobile Responsive**: Fully optimized for all device sizes.
