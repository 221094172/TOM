# DBN Chatbot Customization Guide

## 🎯 Key Folders to Edit for Your Banking Use Case

### 1. **`training-data/` - Your Internal Documents**
**Priority: HIGH** - This is where you add your actual DBN documents

```
training-data/
├── policies/           # Add your internal policies here
│   ├── credit_policy.pdf
│   ├── risk_management.pdf
│   └── compliance_procedures.docx
├── procedures/         # Banking procedures and workflows
│   ├── loan_application_process.pdf
│   └── sme_evaluation_guide.docx
├── products/          # Loan products and services
│   ├── sme_loans.pdf
│   └── agricultural_finance.pdf
└── compliance/        # Regulatory documents
    ├── aml_procedures.pdf
    └── kyc_guidelines.docx
```

### 2. **`src/config/systemPrompt.ts` - Bot Personality & Knowledge**
**Priority: HIGH** - Customize the bot's responses for DBN

**What to edit:**
- Update bank-specific terminology
- Add your actual loan products and interest rates
- Include specific DBN policies and procedures
- Modify compliance requirements to match Namibian regulations

```typescript
// Example customizations:
export const DBN_SYSTEM_PROMPT = `
You are the Development Bank of Namibia (DBN) Internal Assistant...

### DBN Loan Products (Update with your actual products)
- SME Development Loans: N$50,000 - N$5,000,000
- Agricultural Finance: Seasonal & development loans
- Housing Finance: Up to N$2,000,000
- Green Finance: Renewable energy projects

### Your Specific Policies
- Credit approval limits: [Add your actual limits]
- Risk rating criteria: [Your specific criteria]
- Documentation requirements: [Your requirements]
`;
```

### 3. **`src/services/mlService.ts` - Response Logic**
**Priority: MEDIUM** - Update responses to match your services

**What to edit:**
- Replace example loan amounts with actual DBN limits
- Update interest rates and terms
- Add specific department contacts
- Include actual policy references

### 4. **`src/components/Header.tsx` - Branding**
**Priority: MEDIUM** - Make it look like DBN

**What to edit:**
```typescript
// Replace with DBN colors and logo
<div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-lg">
  {/* Replace with actual DBN logo */}
  <Building2 className="w-7 h-7 text-white" />
</div>
<div>
  <h1 className="text-xl font-bold text-gray-900">DBN Assistant</h1>
  <p className="text-sm text-gray-600">Development Bank of Namibia</p>
</div>
```

### 5. **`backend/app.py` - ML Backend Configuration**
**Priority: HIGH** - Configure for your environment

**What to edit:**
- Update file paths to match your document structure
- Configure security settings for your network
- Add authentication integration
- Set up logging for compliance

### 6. **`tailwind.config.js` - Visual Branding**
**Priority: LOW** - Match DBN brand colors

**What to edit:**
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        'dbn-blue': '#your-blue-color',
        'dbn-green': '#your-green-color',
        // Add DBN brand colors
      }
    }
  }
}
```

## 🔧 Step-by-Step Customization Process

### Step 1: Add Your Documents (CRITICAL)
1. Place your actual DBN documents in `training-data/`
2. Organize by category (policies, procedures, products, compliance)
3. Supported formats: PDF, DOCX, TXT, MD

### Step 2: Update System Prompt (CRITICAL)
1. Edit `src/config/systemPrompt.ts`
2. Replace example content with actual DBN information
3. Include specific loan products, rates, and policies

### Step 3: Process Your Documents
```bash
# Run this after adding your documents
python scripts/process_documents.py
```

### Step 4: Test and Refine
1. Start the system: `npm run dev` and `python backend/app.py`
2. Test with actual banking queries
3. Refine responses based on accuracy

### Step 5: Production Deployment
1. Build frontend: `npm run build`
2. Deploy on internal servers
3. Configure security and authentication
4. Set up monitoring and logging

## 🏦 Banking-Specific Customizations

### Loan Products Section
Update with your actual products:
- SME loans (amounts, terms, requirements)
- Agricultural financing options
- Housing finance programs
- Special development programs

### Compliance Information
Add your specific requirements:
- KYC procedures
- AML compliance steps
- Risk assessment criteria
- Regulatory reporting requirements

### Internal Contacts
Include actual department information:
- Credit department contacts
- Risk management team
- Compliance officers
- IT support contacts

## 🔒 Security Customizations

### Authentication Integration
- Connect with your Active Directory
- Set up role-based access control
- Configure session management

### Network Security
- Restrict to internal network only
- Set up firewall rules
- Configure HTTPS certificates
- Enable audit logging

## 📊 Monitoring Setup

### Conversation Logging
- Track all interactions for compliance
- Monitor response accuracy
- Identify knowledge gaps

### Performance Monitoring
- Response times
- System resource usage
- User satisfaction metrics

---

**Remember**: The more specific and accurate your internal documents and configurations, the better the chatbot will serve your DBN staff!