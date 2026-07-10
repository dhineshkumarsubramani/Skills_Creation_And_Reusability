# Skills Creation And Reusability - Demo Guide

This comprehensive demo guide showcases how to run, execute, and test the various components in the Skills_Creation_And_Reusability project.

## 📋 Project Components

1. **Angular UI** - Loan management interface
2. **Banking App** - Full-stack banking system with GraphQL
3. **Loan Approval System** - Prompt engineering demonstration
4. **Loan Eligibility Assistant** - AI-powered loan assistant
5. **Claude Anthropic Examples** - LangChain integration examples

---

## 🚀 Quick Start Demo

### Option 1: Run Interactive Demo Script
```powershell
# PowerShell
.\demo.ps1

# Or Batch file
demo.bat
```

### Option 2: Manual Step-by-Step Demo
Follow the detailed instructions below for each component.

---

## 1️⃣ Angular UI - Loan Management Interface

### Prerequisites
- Node.js installed
- Angular CLI installed (`npm install -g @angular/cli`)

### Setup and Run
```powershell
# Navigate to Angular UI directory
cd angular-ui

# Install dependencies
npm install

# Run development server
npm start
# OR
ng serve
```

**Access:** http://localhost:4200/

### Testing
```powershell
# Run unit tests
npm test
# OR
ng test

# Run end-to-end tests
ng e2e

# Build for production
ng build
```

### Features Demonstrated
- Loan application form
- Loan review interface
- Loan status tracking
- Angular components and routing
- Reactive forms
- Unit testing with Vitest

---

## 2️⃣ Banking App - Full-Stack Banking System

### Prerequisites
- Node.js installed
- PostgreSQL installed and running
- Database created: `banking_db`

### Setup Database
```powershell
# Create PostgreSQL database
createdb banking_db

# Or using psql
psql -U postgres
CREATE DATABASE banking_db;
\q
```

### Server Setup
```powershell
# Navigate to server directory
cd banking-app\server

# Install dependencies
npm install

# Configure environment
# Copy .env.example to .env and update:
# DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/banking_db?schema=public"
# JWT_SECRET="your-super-secret-jwt-key-change-in-production"
# JWT_EXPIRES_IN="7d"
# PORT=4000

# Run database migrations
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate

# Seed database with sample data
npm run db:seed

# Start server in development mode
npm run dev
```

**Server Access:** http://localhost:4000/graphql

### Client Setup
```powershell
# Open new terminal
# Navigate to client directory
cd banking-app\client

# Install dependencies
npm install

# Start React development server
npm start
```

**Client Access:** http://localhost:3000

### Testing
```powershell
# Client tests
cd banking-app\client
npm test

# Server testing (use GraphQL Playground at http://localhost:4000/graphql)
# Sample mutations and queries available in docs/QUERIES.md
```

### Features Demonstrated
- JWT authentication
- User registration and login
- Multiple bank accounts
- Deposit, withdraw, transfer operations
- Transaction history
- GraphQL API
- Prisma ORM with PostgreSQL
- React with Apollo Client

---

## 3️⃣ Loan Approval System - Prompt Engineering Demo

### Prerequisites
- Python 3.8+ installed

### Quick Demo - All Versions
```powershell
# Navigate to loan approval system
cd loan-approval-system

# Option 1: Python demo script
python run_demo.py

# Option 2: Windows batch file
demo.bat

# Option 3: PowerShell
powershell -ExecutionPolicy Bypass -File demo.ps1
```

### Individual Version Execution
```powershell
# Minimal version (5-word prompt)
cd loan-approval-system\minimal-prompt
python loan_approval.py

# Detailed version (80-word prompt)
cd loan-approval-system\detailed-prompt
python loan_approval.py

# Contextual version (200-word prompt with industry standards)
cd loan-approval-system\contextual-prompt
python loan_approval.py
```

### Testing Comparison
```powershell
# Compare the outputs of all three versions
# Notice the differences in:
# - Code complexity (11 vs 125 vs 389 lines)
# - Feature completeness (2 vs 8 vs 15 features)
# - Production readiness
# - Industry compliance
```

### Features Demonstrated
- Prompt engineering impact on code quality
- Progressive enhancement with detailed prompts
- Industry standards integration
- Business rules implementation
- Validation and error handling
- Audit trail and logging

---

## 4️⃣ Loan Eligibility Assistant - AI-Powered Assistant

### Prerequisites
- Python 3.8+ installed
- ANTHROPIC_API_KEY environment variable set

### Setup
```powershell
# Navigate to loan eligibility assistant
cd loan-eligibility-assistant

# Create virtual environment
python -m venv venv

# Activate virtual environment (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
# Create .env file with:
# ANTHROPIC_API_KEY=your_api_key_here
```

### Quick Demo
```powershell
# Run the comprehensive demo
python demo.py

# This demonstrates:
# - RAG system for policy Q&A
# - Eligibility checking
# - Recommendation system
# - LangChain agent
# - Conversation memory
```

### Run Streamlit App
```powershell
# Activate virtual environment
venv\Scripts\activate

# Run Streamlit app
streamlit run app.py
```

**Access:** http://localhost:8501

### Individual Component Testing
```powershell
# Test RAG System
cd src
python rag_system.py

# Test Eligibility Checker
python eligibility_checker.py

# Test Recommendation System
python recommendation_system.py

# Test Loan Agent
python loan_agent.py

# Test Loan Agent with Memory
python loan_agent_with_memory.py
```

### Comprehensive Testing
```powershell
# Run the test suite
python test_system.py
```

### Features Demonstrated
- Retrieval Augmented Generation (RAG)
- LangChain agents and tools
- Vector databases with FAISS
- Conversation memory
- Business rules engine
- Streamlit web interface
- Policy document Q&A

---

## 5️⃣ Claude Anthropic Examples - LangChain Integration

### Prerequisites
- Python 3.8+ installed
- ANTHROPIC_API_KEY environment variable set
- Virtual environment activated

### Setup
```powershell
# Navigate to Claude Anthropic examples
cd claude-anthropic

# Ensure .env file exists with API key
# ANTHROPIC_API_KEY=your_api_key_here
```

### Run Examples
```powershell
# Initialize chat model
python init_chat_model.py

# Basic prompt template
python prompt_template.py

# Few-shot prompt template
python FewShotPromptTemplate.py

# Claude Anthropic with LangChain
python claude_anthropic_langchain.py

# Chain example
python chainexample.py
```

### Features Demonstrated
- Claude API integration
- LangChain prompt templates
- Few-shot learning
- Chain composition
- Chat model initialization

---

## 🧪 Comprehensive Testing Suite

### Run All Tests
```powershell
# Navigate to project root
cd C:\Users\Administrator\agentic-ai-2026

# Run loan eligibility assistant tests
cd loan-eligibility-assistant
python test_system.py

# Run Angular UI tests
cd ..\angular-ui
npm test

# Run Banking App client tests
cd ..\banking-app\client
npm test
```

### Manual Testing Checklist

#### Angular UI
- [ ] Load application at http://localhost:4200
- [ ] Navigate between loan application, review, and status pages
- [ ] Submit loan application form
- [ ] Validate form inputs
- [ ] Check responsive design

#### Banking App
- [ ] Register new user
- [ ] Login with credentials
- [ ] Create bank account
- [ ] Deposit funds
- [ ] Withdraw funds
- [ ] Transfer between accounts
- [ ] View transaction history
- [ ] Test GraphQL API at http://localhost:4000/graphql

#### Loan Approval System
- [ ] Run minimal prompt version
- [ ] Run detailed prompt version
- [ ] Run contextual prompt version
- [ ] Compare code complexity
- [ ] Compare feature completeness
- [ ] Validate business rules

#### Loan Eligibility Assistant
- [ ] Run demo script
- [ ] Test RAG system with policy questions
- [ ] Check eligibility with various scenarios
- [ ] Get recommendations for improvement
- [ ] Test conversation memory
- [ ] Use Streamlit interface

#### Claude Anthropic Examples
- [ ] Initialize chat model successfully
- [ ] Run prompt template examples
- [ ] Test few-shot learning
- [ ] Execute chain examples

---

## 📊 Demo Presentation Script

### Introduction (2 minutes)
```
"Welcome to the Skills Creation And Reusability project demonstration.
This project showcases various AI/ML implementations and prompt engineering techniques.
We'll explore 5 main components demonstrating different aspects of modern software development."
```

### Component 1: Angular UI (3 minutes)
```powershell
cd angular-ui
npm install
npm start
# Demonstrate the loan management interface
# Show routing, forms, and components
```

### Component 2: Banking App (5 minutes)
```powershell
cd banking-app\server
npm install
npx prisma migrate dev --name init
npm run db:seed
npm run dev

# In new terminal
cd banking-app\client
npm install
npm start
# Demonstrate full-stack banking operations
```

### Component 3: Loan Approval System (4 minutes)
```powershell
cd loan-approval-system
python run_demo.py
# Show prompt engineering impact
# Compare all three versions
```

### Component 4: Loan Eligibility Assistant (5 minutes)
```powershell
cd loan-eligibility-assistant
python demo.py
# Then run Streamlit
streamlit run app.py
# Demonstrate AI-powered assistant
```

### Component 5: Claude Examples (3 minutes)
```powershell
cd claude-anthropic
python claude_anthropic_langchain.py
# Show LangChain integration
```

### Conclusion (2 minutes)
```
"This demonstration showcased:
- Modern frontend development with Angular
- Full-stack development with GraphQL
- Prompt engineering techniques
- AI-powered applications with LangChain
- Integration of various AI/ML technologies

Thank you for your attention!"
```

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### Port Already in Use
```powershell
# Kill process on port 4200 (Angular)
npx kill-port 4200

# Kill process on port 3000 (React)
npx kill-port 3000

# Kill process on port 4000 (GraphQL)
npx kill-port 4000

# Kill process on port 8501 (Streamlit)
npx kill-port 8501
```

#### Database Connection Issues
```powershell
# Check PostgreSQL is running
# Windows Services
# Look for postgresql-x64-xx service

# Test connection
psql -U postgres -d banking_db
```

#### Python Virtual Environment Issues
```powershell
# Deactivate virtual environment
deactivate

# Remove and recreate
rm -r venv
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

#### Node Modules Issues
```powershell
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -r node_modules
npm install
```

---

## 📚 Additional Resources

### Documentation Files
- **Angular UI:** `angular-ui/README.md`
- **Banking App:** `banking-app/README.md`, `banking-app/docs/`
- **Loan Approval:** `loan-approval-system/README.md`, `loan-approval-system/docs/`
- **Loan Eligibility:** `loan-eligibility-assistant/README.md`, `loan-eligibility-assistant/QUICK_START.md`

### External Documentation
- [Angular CLI](https://angular.dev/tools/cli)
- [React Documentation](https://react.dev/)
- [GraphQL](https://graphql.org/)
- [LangChain](https://python.langchain.com/)
- [Streamlit](https://docs.streamlit.io/)

---

## 🎯 Learning Outcomes

By following this demo guide, you will learn:

1. **Frontend Development**
   - Angular components and routing
   - React with modern hooks
   - Responsive UI design

2. **Backend Development**
   - GraphQL API design
   - RESTful principles
   - Database design with Prisma

3. **AI/ML Integration**
   - LangChain framework
   - RAG implementation
   - Prompt engineering

4. **Testing**
   - Unit testing with Vitest
   - Integration testing
   - End-to-end testing

5. **DevOps**
   - Environment configuration
   - Database migrations
   - API deployment

---

## 📝 Notes

- Ensure all prerequisites are installed before starting
- Run components in separate terminals when required
- Check logs for error messages if something doesn't work
- Some components require API keys (set in .env files)
- Database setup is required for Banking App only

---

**Last Updated:** 2026-07-10
**Project Version:** 1.0.0
**Repository:** https://github.com/dhineshkumarsubramani/Skills_Creation_And_Reusability