# Skills Creation And Reusability - Interactive Demo Script
# This script provides an interactive menu to demonstrate various project components

# Set error action preference
$ErrorActionPreference = "Stop"

# Function to display banner
function Show-Banner {
    Clear-Host
    Write-Host "================================================" -ForegroundColor Cyan
    Write-Host "  Skills Creation And Reusability - Demo Script" -ForegroundColor Cyan
    Write-Host "================================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "This interactive demo showcases various components:" -ForegroundColor Yellow
    Write-Host "1. Angular UI - Loan Management Interface" -ForegroundColor White
    Write-Host "2. Banking App - Full-Stack Banking System" -ForegroundColor White
    Write-Host "3. Loan Approval System - Prompt Engineering Demo" -ForegroundColor White
    Write-Host "4. Loan Eligibility Assistant - AI-Powered Assistant" -ForegroundColor White
    Write-Host "5. Claude Anthropic Examples - LangChain Integration" -ForegroundColor White
    Write-Host "6. Run All Tests" -ForegroundColor White
    Write-Host "7. Quick Overview" -ForegroundColor White
    Write-Host "8. Exit" -ForegroundColor White
    Write-Host ""
}

# Function to check if a command exists
function Test-CommandExists {
    param($Command)
    try {
        Get-Command $Command -ErrorAction Stop | Out-Null
        return $true
    }
    catch {
        return $false
    }
}

# Function to check prerequisites
function Test-Prerequisites {
    Write-Host "Checking prerequisites..." -ForegroundColor Yellow
    
    $missing = @()
    
    if (-not (Test-CommandExists "node")) {
        $missing += "Node.js"
    }
    
    if (-not (Test-CommandExists "python")) {
        $missing += "Python 3.8+"
    }
    
    if (-not (Test-CommandExists "npm")) {
        $missing += "npm"
    }
    
    if ($missing.Count -gt 0) {
        Write-Host "Missing prerequisites: $($missing -join ', ')" -ForegroundColor Red
        Write-Host "Please install missing prerequisites before continuing." -ForegroundColor Red
        return $false
    }
    
    Write-Host "All prerequisites installed!" -ForegroundColor Green
    return $true
}

# Function to demonstrate Angular UI
function Show-AngularUIDemo {
    Write-Host ""
    Write-Host "=== Angular UI Demo ===" -ForegroundColor Cyan
    Write-Host ""
    
    $angularPath = "angular-ui"
    
    if (-not (Test-Path $angularPath)) {
        Write-Host "Error: Angular UI directory not found!" -ForegroundColor Red
        return
    }
    
    Write-Host "Angular UI - Loan Management Interface" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Steps to run Angular UI:" -ForegroundColor White
    Write-Host "1. cd angular-ui" -ForegroundColor Gray
    Write-Host "2. npm install" -ForegroundColor Gray
    Write-Host "3. npm start" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Access at: http://localhost:4200/" -ForegroundColor Green
    Write-Host ""
    
    $choice = Read-Host "Do you want to navigate to Angular UI directory? (y/n)"
    if ($choice -eq 'y') {
        Set-Location $angularPath
        Write-Host "Navigated to angular-ui directory" -ForegroundColor Green
        Write-Host "Run 'npm install' then 'npm start' to begin" -ForegroundColor Yellow
    }
}

# Function to demonstrate Banking App
function Show-BankingAppDemo {
    Write-Host ""
    Write-Host "=== Banking App Demo ===" -ForegroundColor Cyan
    Write-Host ""
    
    $bankingPath = "banking-app"
    
    if (-not (Test-Path $bankingPath)) {
        Write-Host "Error: Banking App directory not found!" -ForegroundColor Red
        return
    }
    
    Write-Host "Banking App - Full-Stack Banking System" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Prerequisites:" -ForegroundColor White
    Write-Host "- PostgreSQL installed and running" -ForegroundColor Gray
    Write-Host "- Database 'banking_db' created" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Server Setup:" -ForegroundColor White
    Write-Host "1. cd banking-app\server" -ForegroundColor Gray
    Write-Host "2. npm install" -ForegroundColor Gray
    Write-Host "3. Configure .env file" -ForegroundColor Gray
    Write-Host "4. npx prisma migrate dev --name init" -ForegroundColor Gray
    Write-Host "5. npx prisma generate" -ForegroundColor Gray
    Write-Host "6. npm run db:seed" -ForegroundColor Gray
    Write-Host "7. npm run dev" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Client Setup (new terminal):" -ForegroundColor White
    Write-Host "1. cd banking-app\client" -ForegroundColor Gray
    Write-Host "2. npm install" -ForegroundColor Gray
    Write-Host "3. npm start" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Server: http://localhost:4000/graphql" -ForegroundColor Green
    Write-Host "Client: http://localhost:3000" -ForegroundColor Green
    Write-Host ""
    
    $choice = Read-Host "Do you want to navigate to Banking App directory? (y/n)"
    if ($choice -eq 'y') {
        Set-Location $bankingPath
        Write-Host "Navigated to banking-app directory" -ForegroundColor Green
        Write-Host "See server/ and client/ subdirectories" -ForegroundColor Yellow
    }
}

# Function to demonstrate Loan Approval System
function Show-LoanApprovalDemo {
    Write-Host ""
    Write-Host "=== Loan Approval System Demo ===" -ForegroundColor Cyan
    Write-Host ""
    
    $loanPath = "loan-approval-system"
    
    if (-not (Test-Path $loanPath)) {
        Write-Host "Error: Loan Approval System directory not found!" -ForegroundColor Red
        return
    }
    
    Write-Host "Loan Approval System - Prompt Engineering Demo" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "This demonstrates the impact of prompt engineering on code quality:" -ForegroundColor White
    Write-Host "- Minimal Prompt: 5 words, 11 lines of code" -ForegroundColor Gray
    Write-Host "- Detailed Prompt: 80 words, 125 lines of code" -ForegroundColor Gray
    Write-Host "- Contextual Prompt: 200 words, 389 lines of code" -ForegroundColor Gray
    Write-Host ""
    
    $choice = Read-Host "Run the comprehensive demo? (y/n)"
    if ($choice -eq 'y') {
        Set-Location $loanPath
        if (Test-Path "run_demo.py") {
            Write-Host "Running loan approval demo..." -ForegroundColor Yellow
            python run_demo.py
        }
        else {
            Write-Host "run_demo.py not found. Showing individual versions..." -ForegroundColor Yellow
            Write-Host ""
            Write-Host "Run individual versions:" -ForegroundColor White
            Write-Host "1. cd minimal-prompt && python loan_approval.py" -ForegroundColor Gray
            Write-Host "2. cd detailed-prompt && python loan_approval.py" -ForegroundColor Gray
            Write-Host "3. cd contextual-prompt && python loan_approval.py" -ForegroundColor Gray
        }
    }
    else {
        Write-Host "Manual execution:" -ForegroundColor White
        Write-Host "cd loan-approval-system" -ForegroundColor Gray
        Write-Host "python run_demo.py" -ForegroundColor Gray
        Write-Host ""
        Write-Host "Or run individual versions in minimal-prompt/, detailed-prompt/, contextual-prompt/" -ForegroundColor Gray
    }
}

# Function to demonstrate Loan Eligibility Assistant
function Show-LoanEligibilityDemo {
    Write-Host ""
    Write-Host "=== Loan Eligibility Assistant Demo ===" -ForegroundColor Cyan
    Write-Host ""
    
    $eligibilityPath = "loan-eligibility-assistant"
    
    if (-not (Test-Path $eligibilityPath)) {
        Write-Host "Error: Loan Eligibility Assistant directory not found!" -ForegroundColor Red
        return
    }
    
    Write-Host "Loan Eligibility Assistant - AI-Powered Assistant" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Features:" -ForegroundColor White
    Write-Host "- RAG system for policy Q&A" -ForegroundColor Gray
    Write-Host "- Eligibility checking with business rules" -ForegroundColor Gray
    Write-Host "- Personalized recommendations" -ForegroundColor Gray
    Write-Host "- LangChain agent with conversation memory" -ForegroundColor Gray
    Write-Host "- Streamlit web interface" -ForegroundColor Gray
    Write-Host ""
    
    Write-Host "Prerequisites:" -ForegroundColor White
    Write-Host "- Python 3.8+" -ForegroundColor Gray
    Write-Host "- ANTHROPIC_API_KEY environment variable" -ForegroundColor Gray
    Write-Host ""
    
    $choice = Read-Host "Run the comprehensive demo? (y/n)"
    if ($choice -eq 'y') {
        Set-Location $eligibilityPath
        if (Test-Path "demo.py") {
            Write-Host "Running loan eligibility demo..." -ForegroundColor Yellow
            python demo.py
        }
        else {
            Write-Host "demo.py not found." -ForegroundColor Red
        }
    }
    
    Write-Host ""
    Write-Host "To run Streamlit app:" -ForegroundColor White
    Write-Host "cd loan-eligibility-assistant" -ForegroundColor Gray
    Write-Host "streamlit run app.py" -ForegroundColor Gray
    Write-Host "Access at: http://localhost:8501" -ForegroundColor Green
}

# Function to demonstrate Claude Anthropic Examples
function Show-ClaudeExamplesDemo {
    Write-Host ""
    Write-Host "=== Claude Anthropic Examples Demo ===" -ForegroundColor Cyan
    Write-Host ""
    
    $claudePath = "claude-anthropic"
    
    if (-not (Test-Path $claudePath)) {
        Write-Host "Error: Claude Anthropic directory not found!" -ForegroundColor Red
        return
    }
    
    Write-Host "Claude Anthropic Examples - LangChain Integration" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Available examples:" -ForegroundColor White
    Write-Host "1. init_chat_model.py - Initialize Claude chat model" -ForegroundColor Gray
    Write-Host "2. prompt_template.py - Basic prompt templates" -ForegroundColor Gray
    Write-Host "3. FewShotPromptTemplate.py - Few-shot learning" -ForegroundColor Gray
    Write-Host "4. claude_anthropic_langchain.py - LangChain integration" -ForegroundColor Gray
    Write-Host "5. chainexample.py - Chain composition" -ForegroundColor Gray
    Write-Host ""
    
    $choice = Read-Host "Navigate to Claude examples directory? (y/n)"
    if ($choice -eq 'y') {
        Set-Location $claudePath
        Write-Host "Navigated to claude-anthropic directory" -ForegroundColor Green
        Write-Host "Run individual examples with: python <filename>.py" -ForegroundColor Yellow
    }
}

# Function to run all tests
function Show-AllTests {
    Write-Host ""
    Write-Host "=== Run All Tests ===" -ForegroundColor Cyan
    Write-Host ""
    
    Write-Host "Testing different components..." -ForegroundColor Yellow
    Write-Host ""
    
    # Test Loan Eligibility Assistant
    if (Test-Path "loan-eligibility-assistant\test_system.py") {
        Write-Host "Running Loan Eligibility Assistant tests..." -ForegroundColor White
        Set-Location "loan-eligibility-assistant"
        python test_system.py
        Set-Location ".."
    }
    else {
        Write-Host "Loan Eligibility Assistant tests not found" -ForegroundColor Yellow
    }
    
    Write-Host ""
    
    # Test Angular UI
    if (Test-Path "angular-ui\package.json") {
        Write-Host "Angular UI tests:" -ForegroundColor White
        Write-Host "cd angular-ui" -ForegroundColor Gray
        Write-Host "npm test" -ForegroundColor Gray
        Write-Host "(Run manually to avoid interactive mode)" -ForegroundColor Yellow
    }
    
    Write-Host ""
    
    # Test Banking App Client
    if (Test-Path "banking-app\client\package.json") {
        Write-Host "Banking App Client tests:" -ForegroundColor White
        Write-Host "cd banking-app\client" -ForegroundColor Gray
        Write-Host "npm test" -ForegroundColor Gray
        Write-Host "(Run manually to avoid interactive mode)" -ForegroundColor Yellow
    }
    
    Write-Host ""
    Write-Host "Test instructions displayed. Run tests manually as indicated." -ForegroundColor Green
}

# Function to show quick overview
function Show-QuickOverview {
    Write-Host ""
    Write-Host "=== Quick Overview ===" -ForegroundColor Cyan
    Write-Host ""
    
    Write-Host "Project Structure:" -ForegroundColor Yellow
    Write-Host ""
    
    $directories = @(
        "angular-ui",
        "banking-app",
        "loan-approval-system",
        "loan-eligibility-assistant",
        "claude-anthropic"
    )
    
    foreach ($dir in $directories) {
        if (Test-Path $dir) {
            $files = Get-ChildItem -Path $dir -File
            $subdirs = Get-ChildItem -Path $dir -Directory
            Write-Host "$dir/" -ForegroundColor Green
            Write-Host "  Files: $($files.Count)" -ForegroundColor Gray
            Write-Host "  Directories: $($subdirs.Count)" -ForegroundColor Gray
            Write-Host ""
        }
    }
    
    Write-Host "Total Project Statistics:" -ForegroundColor Yellow
    $totalFiles = Get-ChildItem -Recurse -File | Measure-Object | Select-Object -ExpandProperty Count
    $totalDirs = Get-ChildItem -Recurse -Directory | Measure-Object | Select-Object -ExpandProperty Count
    Write-Host "Total Files: $totalFiles" -ForegroundColor White
    Write-Host "Total Directories: $totalDirs" -ForegroundColor White
    Write-Host ""
    
    Write-Host "For detailed demo instructions, see DEMO_GUIDE.md" -ForegroundColor Cyan
}

# Main script execution
function Main {
    # Check prerequisites
    if (-not (Test-Prerequisites)) {
        Write-Host ""
        $continue = Read-Host "Continue anyway? (y/n)"
        if ($continue -ne 'y') {
            exit
        }
    }
    
    # Main menu loop
    do {
        Show-Banner
        $choice = Read-Host "Select an option (1-8)"
        
        switch ($choice) {
            '1' { Show-AngularUIDemo }
            '2' { Show-BankingAppDemo }
            '3' { Show-LoanApprovalDemo }
            '4' { Show-LoanEligibilityDemo }
            '5' { Show-ClaudeExamplesDemo }
            '6' { Show-AllTests }
            '7' { Show-QuickOverview }
            '8' { 
                Write-Host ""
                Write-Host "Thank you for using the demo script!" -ForegroundColor Green
                Write-Host "Repository: https://github.com/dhineshkumarsubramani/Skills_Creation_And_Reusability" -ForegroundColor Cyan
                exit
            }
            default {
                Write-Host "Invalid option. Please select 1-8." -ForegroundColor Red
            }
        }
        
        if ($choice -ne '8') {
            Write-Host ""
            $continue = Read-Host "Press Enter to continue or 'q' to quit"
            if ($continue -eq 'q') {
                break
            }
        }
    } while ($choice -ne '8')
}

# Run main function
Main