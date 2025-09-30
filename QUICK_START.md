# DBN Internal Chatbot - Quick Start Guide

## 🚀 Getting Started in VS Code

### 1. Download & Setup
1. Download/extract all project files to your desired folder
2. Open the folder in VS Code
3. Open terminal in VS Code (Ctrl+` or View → Terminal)

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

The chatbot will open automatically in your browser at `http://localhost:5173`

## 🔧 Development Workflow

### Frontend Development
- Edit files in `src/` folder
- Changes auto-reload in browser
- Main files to customize:
  - `src/config/systemPrompt.ts` - Bot behavior
  - `src/services/mlService.ts` - Response logic
  - `src/components/Header.tsx` - Branding

### Adding Your Documents
1. Place DBN documents in `training-data/` folder
2. Run: `python scripts/process_documents.py`
3. Start ML backend: `python backend/app.py`

### Production Build
```bash
npm run build
```
Files will be in `dist/` folder for deployment.

## 📁 Key Folders to Edit
- `training-data/` - Your internal DBN documents
- `src/config/` - Bot configuration and prompts
- `src/components/` - UI components and branding
- `backend/` - ML processing (when ready)

## 🔒 Security Note
All processing happens locally - no external API calls or data sharing.