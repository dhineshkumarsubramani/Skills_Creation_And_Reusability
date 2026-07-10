# Quick Reference Guide - Skills Creation And Reusability

## 🚀 Quick Start Commands

### Interactive Demo
```powershell
# PowerShell
.\demo.ps1

# Batch file
demo.bat
```

## 📁 Component Quick Start

### 1. Angular UI
```bash
cd angular-ui
npm install
npm start
# Access: http://localhost:4200/
```

### 2. Banking App
```bash
# Server
cd banking-app/server
npm install
npx prisma migrate dev --name init
npm run db:seed
npm run dev
# Access: http://localhost:4000/graphql

# Client (new terminal)
cd banking-app/client
npm install
npm start
# Access: http://localhost:3000
```

### 3. Loan Approval System
```bash
cd loan-approval-system
python run_demo.py
```

### 4. Loan Eligibility Assistant
```bash
cd loan-eligibility-assistant
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python demo.py
# Streamlit: streamlit run app.py
# Access: http://localhost:8501
```

### 5. Claude Anthropic Examples
```bash
cd claude-anthropic
python claude_anthropic_langchain.py
```

## 🧪 Testing Commands

### Angular UI
```bash
cd angular-ui
npm test
```

### Banking App Client
```bash
cd banking-app/client
npm test
```

### Loan Eligibility Assistant
```bash
cd loan-eligibility-assistant
python test_system.py
```

## 🔧 Troubleshooting

### Kill Ports
```bash
npx kill-port 4200  # Angular
npx kill-port 3000  # React
npx kill-port 4000  # GraphQL
npx kill-port 8501  # Streamlit
```

### Clear Cache
```bash
# npm
npm cache clean --force

# Streamlit
streamlit cache clear

# Python
rm -r venv
python -m venv venv
```

## 📊 Project Statistics

- **Angular UI**: Loan management interface
- **Banking App**: Full-stack GraphQL banking system
- **Loan Approval System**: Prompt engineering demo (3 versions)
- **Loan Eligibility Assistant**: AI-powered with LangChain
- **Claude Examples**: LangChain integration samples

## 🌐 Access URLs

| Component | URL |
|-----------|-----|
| Angular UI | http://localhost:4200/ |
| Banking Client | http://localhost:3000 |
| Banking GraphQL | http://localhost:4000/graphql |
| Streamlit App | http://localhost:8501 |

## 📚 Documentation

- **Full Demo Guide**: `DEMO_GUIDE.md`
- **Angular UI**: `angular-ui/README.md`
- **Banking App**: `banking-app/README.md`
- **Loan Approval**: `loan-approval-system/README.md`
- **Loan Eligibility**: `loan-eligibility-assistant/README.md`

## 🔑 Environment Variables

Create `.env` files where needed:

```env
# For AI components
ANTHROPIC_API_KEY=your_api_key_here

# For Banking App
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/banking_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"
PORT=4000
```

## 🎯 Common Tasks

### Install All Dependencies
```bash
# Angular UI
cd angular-ui && npm install

# Banking App Server
cd banking-app/server && npm install

# Banking App Client
cd banking-app/client && npm install

# Loan Eligibility Assistant
cd loan-eligibility-assistant
pip install -r requirements.txt
```

### Run All Demos
```powershell
.\demo.ps1
```

### Run All Tests
```bash
# Angular UI
cd angular-ui && npm test

# Banking App
cd banking-app/client && npm test

# Loan Eligibility
cd loan-eligibility-assistant && python test_system.py
```

## 💡 Tips

1. **Run components in separate terminals** when they need to run simultaneously
2. **Check prerequisites** before starting (Node.js, Python, PostgreSQL)
3. **Use virtual environments** for Python projects
4. **Configure environment variables** before running AI components
5. **Follow the order** in setup instructions (database before server, server before client)

## 🆘 Getting Help

- Check component-specific README files
- Review `DEMO_GUIDE.md` for detailed instructions
- Ensure all prerequisites are installed
- Verify environment variables are set correctly
- Check port availability if services don't start

---

**Repository**: https://github.com/dhineshkumarsubramani/Skills_Creation_And_Reusability