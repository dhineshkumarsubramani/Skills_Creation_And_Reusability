# How to Run - Unit Test Generation Skill

## Quick Start

### 1. Verify Skill Discovery
```bash
skill search
```
Expected output: `unit-test-generation` skill should appear in the list

### 2. Run the Demo Script
```bash
python demo_unit_test_skill.py
```
This will display:
- Skill invocation methods
- File structure
- Best practices
- Example test code
- Verification steps

### 3. Test Skill Invocation (Manual)
```bash
skill invoke unit-test-generation
```
The skill will activate and prompt for a service class name.

### 4. Test Skill Invocation (Pattern-Based)
Use any of these prompts in Devin:
- "Run the unit-test-generation skill for CustomerService"
- "Generate unit tests for @CustomerService.java using @unit-test-generation"
- "Create comprehensive tests for the customer service following unit-test-generation guidelines"

## Using the Skill with a Real Java Project

### Prerequisites
- Java service class in `src/main/java/...`
- Project has JUnit 5, Mockito, and AssertJ dependencies
- Test directory structure: `src/test/java/...`

### Example Usage
1. Navigate to your Java project directory
2. Invoke the skill with your service class name:
   ```
   Run the unit-test-generation skill for CustomerService
   ```
3. The skill will:
   - Analyze your service class
   - Identify dependencies
   - Generate comprehensive test class
   - Place it in the appropriate test directory

### Expected Output
- Test class file: `[ServiceName]Test.java`
- Located in: `src/test/java/[package]/[ServiceName]Test.java`
- Includes all imports, test methods, and test data factories

## File Structure
```
.devin/skills/unit-test-generation/
└── SKILL.md                 # Skill definition
```

## Skill Features
- Generates JUnit 5 tests with Mockito
- Follows Arrange-Act-Assert pattern
- Creates test data factory methods
- Tests happy paths and exceptions
- Uses descriptive test names

## Troubleshooting

**Skill not found?**
- Ensure `.devin/skills/unit-test-generation/SKILL.md` exists at project root
- Run `skill search` to verify discovery

**Invocation fails?**
- Check that SKILL.md has valid YAML frontmatter
- Verify you're in the correct project directory

**No Java files found?**
- Skill requires actual Java service class to analyze
- Ensure you're in a Java project with source files

## Additional Documentation
- `README.md` - Detailed feature documentation
- `ASSIGNMENT_SUMMARY.md` - Complete assignment deliverables