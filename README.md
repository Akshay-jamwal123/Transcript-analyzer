# Transcript Analyzer (Ollama-based)

## Setup Instructions

### 1. Install Ollama
https://ollama.com

### 2. Pull Model
ollama pull llama3.2

### 3. Start Backend
cd backend
npm install
npm start

### 4. Run Frontend
Open frontend/index.html in browser

## Architecture
Frontend → Backend → Ollama → JSON → UI

## Model Used
llama3.2

## Features
- Evidence extraction
- Score with justification
- KPI mapping
- Gap analysis
- Follow-up questions

## Notes
AI output should be reviewed by a human.