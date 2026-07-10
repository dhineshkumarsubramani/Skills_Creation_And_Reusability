@echo off
REM Skills Creation And Reusability - Demo Script (Batch Version)
REM This script provides an interactive menu to demonstrate various project components

setlocal enabledelayedexpansion

:main
cls
echo ================================================================
echo   Skills Creation And Reusability - Demo Script
echo ================================================================
echo.
echo This interactive demo showcases various components:
echo 1. Angular UI - Loan Management Interface
echo 2. Banking App - Full-Stack Banking System
echo 3. Loan Approval System - Prompt Engineering Demo
echo 4. Loan Eligibility Assistant - AI-Powered Assistant
echo 5. Claude Anthropic Examples - LangChain Integration
echo 6. Run All Tests
echo 7. Quick Overview
echo 8. Exit
echo.

set /p choice="Select an option (1-8): "

if "%choice%"=="1" goto angular_demo
if "%choice%"=="2" goto banking_demo
if "%choice%"=="3" goto loan_approval_demo
if "%choice%"=="4" goto loan_eligibility_demo
if "%choice%"=="5" goto claude_demo
if "%choice%"=="6" goto run_tests
if "%choice%"=="7" goto quick_overview
if "%choice%"=="8" goto exit_script

echo Invalid option. Please select 1-8.
pause
goto main

:angular_demo
cls
echo === Angular UI Demo ===
echo.
echo Angular UI - Loan Management Interface
echo.
echo Steps to run Angular UI:
echo 1. cd angular-ui
echo 2. npm install
echo 3. npm start
echo.
echo Access at: http://localhost:4200/
echo.
set /p nav="Do you want to navigate to Angular UI directory? (y/n): "
if /i "%nav%"=="y" (
    cd angular-ui
    echo Navigated to angular-ui directory
    echo Run 'npm install' then 'npm start' to begin
    cd ..
)
pause
goto main

:banking_demo
cls
echo === Banking App Demo ===
echo.
echo Banking App - Full-Stack Banking System
echo.
echo Prerequisites:
echo - PostgreSQL installed and running
echo - Database 'banking_db' created
echo.
echo Server Setup:
echo 1. cd banking-app\server
echo 2. npm install
echo 3. Configure .env file
echo 4. npx prisma migrate dev --name init
echo 5. npx prisma generate
echo 6. npm run db:seed
echo 7. npm run dev
echo.
echo Client Setup (new terminal):
echo 1. cd banking-app\client
echo 2. npm install
echo 3. npm start
echo.
echo Server: http://localhost:4000/graphql
echo Client: http://localhost:3000
echo.
set /p nav="Do you want to navigate to Banking App directory? (y/n): "
if /i "%nav%"=="y" (
    cd banking-app
    echo Navigated to banking-app directory
    echo See server\ and client\ subdirectories
    cd ..
)
pause
goto main

:loan_approval_demo
cls
echo === Loan Approval System Demo ===
echo.
echo Loan Approval System - Prompt Engineering Demo
echo.
echo This demonstrates the impact of prompt engineering on code quality:
echo - Minimal Prompt: 5 words, 11 lines of code
echo - Detailed Prompt: 80 words, 125 lines of code
echo - Contextual Prompt: 200 words, 389 lines of code
echo.
set /p run="Run the comprehensive demo? (y/n): "
if /i "%run%"=="y" (
    cd loan-approval-system
    if exist run_demo.py (
        echo Running loan approval demo...
        python run_demo.py
    ) else (
        echo run_demo.py not found. Showing individual versions...
        echo.
        echo Run individual versions:
        echo 1. cd minimal-prompt ^&^& python loan_approval.py
        echo 2. cd detailed-prompt ^&^& python loan_approval.py
        echo 3. cd contextual-prompt ^&^& python loan_approval.py
    )
    cd ..
) else (
    echo Manual execution:
    echo cd loan-approval-system
    echo python run_demo.py
    echo.
    echo Or run individual versions in minimal-prompt\, detailed-prompt\, contextual-prompt\
)
pause
goto main

:loan_eligibility_demo
cls
echo === Loan Eligibility Assistant Demo ===
echo.
echo Loan Eligibility Assistant - AI-Powered Assistant
echo.
echo Features:
echo - RAG system for policy Q^&A
echo - Eligibility checking with business rules
echo - Personalized recommendations
echo - LangChain agent with conversation memory
echo - Streamlit web interface
echo.
echo Prerequisites:
echo - Python 3.8+
echo - ANTHROPIC_API_KEY environment variable
echo.
set /p run="Run the comprehensive demo? (y/n): "
if /i "%run%"=="y" (
    cd loan-eligibility-assistant
    if exist demo.py (
        echo Running loan eligibility demo...
        python demo.py
    ) else (
        echo demo.py not found.
    )
    cd ..
)
echo.
echo To run Streamlit app:
echo cd loan-eligibility-assistant
echo streamlit run app.py
echo Access at: http://localhost:8501
pause
goto main

:claude_demo
cls
echo === Claude Anthropic Examples Demo ===
echo.
echo Claude Anthropic Examples - LangChain Integration
echo.
echo Available examples:
echo 1. init_chat_model.py - Initialize Claude chat model
echo 2. prompt_template.py - Basic prompt templates
echo 3. FewShotPromptTemplate.py - Few-shot learning
echo 4. claude_anthropic_langchain.py - LangChain integration
echo 5. chainexample.py - Chain composition
echo.
set /p nav="Navigate to Claude examples directory? (y/n): "
if /i "%nav%"=="y" (
    cd claude-anthropic
    echo Navigated to claude-anthropic directory
    echo Run individual examples with: python ^<filename^>.py
    cd ..
)
pause
goto main

:run_tests
cls
echo === Run All Tests ===
echo.
echo Testing different components...
echo.

if exist loan-eligibility-assistant\test_system.py (
    echo Running Loan Eligibility Assistant tests...
    cd loan-eligibility-assistant
    python test_system.py
    cd ..
) else (
    echo Loan Eligibility Assistant tests not found
)

echo.
echo Angular UI tests:
echo cd angular-ui
echo npm test
echo ^(Run manually to avoid interactive mode^)
echo.

echo Banking App Client tests:
echo cd banking-app\client
echo npm test
echo ^(Run manually to avoid interactive mode^)
echo.

echo Test instructions displayed. Run tests manually as indicated.
pause
goto main

:quick_overview
cls
echo === Quick Overview ===
echo.
echo Project Structure:
echo.

if exist angular-ui (
    echo angular-ui/
    dir /b angular-ui | find /c /v "" > temp_count.txt
    set /p angular_files=<temp_count.txt
    echo   Files: !angular_files!
    del temp_count.txt
)

if exist banking-app (
    echo banking-app/
    dir /b banking-app | find /c /v "" > temp_count.txt
    set /p banking_files=<temp_count.txt
    echo   Files: !banking_files!
    del temp_count.txt
)

if exist loan-approval-system (
    echo loan-approval-system/
    dir /b loan-approval-system | find /c /v "" > temp_count.txt
    set /p loan_files=<temp_count.txt
    echo   Files: !loan_files!
    del temp_count.txt
)

if exist loan-eligibility-assistant (
    echo loan-eligibility-assistant/
    dir /b loan-eligibility-assistant | find /c /v "" > temp_count.txt
    set /p eligibility_files=<temp_count.txt
    echo   Files: !eligibility_files!
    del temp_count.txt
)

if exist claude-anthropic (
    echo claude-anthropic/
    dir /b claude-anthropic | find /c /v "" > temp_count.txt
    set /p claude_files=<temp_count.txt
    echo   Files: !claude_files!
    del temp_count.txt
)

echo.
echo For detailed demo instructions, see DEMO_GUIDE.md
pause
goto main

:exit_script
cls
echo.
echo Thank you for using the demo script!
echo Repository: https://github.com/dhineshkumarsubramani/Skills_Creation_And_Reusability
echo.
pause
exit /b 0