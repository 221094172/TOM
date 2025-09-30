# DBN Internal Chatbot - Setup Instructions

## 📦 Installation Guide

### Prerequisites
- Node.js 18+ installed on your system
- Git (optional, for version control)
- Python 3.8+ (for ML backend setup)

### Quick Start

1. **Extract the project files** to your desired directory

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to the provided local URL (usually http://localhost:5173)

## 🔧 Production Setup

### Frontend Deployment
```bash
# Build for production
npm run build

# The built files will be in the 'dist' folder
# Deploy these to your internal web server
```

### Backend ML Integration

#### Option 1: Python Backend
```bash
# Create virtual environment
python -m venv dbn-chatbot-env
source dbn-chatbot-env/bin/activate  # On Windows: dbn-chatbot-env\Scripts\activate

# Install ML dependencies
pip install transformers torch sentence-transformers flask flask-cors pandas numpy scikit-learn

# Run the backend server
python backend/app.py
```

#### Option 2: Node.js Backend
```bash
# Install ML dependencies
npm install @tensorflow/tfjs-node natural compromise

# Run the backend server
node backend/server.js
```

## 🏦 Customization for DBN

### 1. Update Branding
- Replace logo in `src/components/Header.tsx`
- Update colors in `tailwind.config.js` to match DBN brand colors
- Modify the system prompt in `src/config/systemPrompt.ts` with specific DBN policies

### 2. Add Your Internal Documents
- Place your policy documents in `training-data/` folder
- Run the document processing script to create embeddings
- Update the knowledge base with your specific procedures

### 3. Configure Security
- Set up authentication with your Active Directory
- Configure network access restrictions
- Enable audit logging for compliance

## 🔐 Security Checklist

- [ ] Deploy on internal network only
- [ ] Configure firewall rules
- [ ] Set up user authentication
- [ ] Enable conversation logging
- [ ] Encrypt data at rest
- [ ] Regular security updates

## 📞 Support

For technical questions during setup:
1. Check the troubleshooting section in README.md
2. Review the ML integration guide in `docs/`
3. Contact your IT department for infrastructure support

---

**Important**: This is a complete, self-contained system designed to work entirely within your organization's network infrastructure.