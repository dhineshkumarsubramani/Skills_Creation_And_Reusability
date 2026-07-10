---
name: unit-test-generation
description: Generate comprehensive unit tests for Java service classes using JUnit 5, Mockito, and AssertJ
argument-hint: "[ServiceClassName]"
model: sonnet
subagent: true
allowed-tools:
  - read
  - grep
  - glob
  - write
  - edit
triggers:
  - user
  - model
---

# Unit Test Generation Skill

Generate comprehensive unit tests for the Java service class: $1

## Requirements

Follow these best practices and standards:

### Test Structure
- Use JUnit 5 with `@ExtendWith(MockitoExtension.class)`
- Use `@Mock` for all dependencies (repositories, mappers, external services)
- Use `@InjectMocks` for the service being tested
- Follow Arrange-Act-Assert (AAA) pattern in every test
- Use descriptive test names: `should<ExpectedBehavior>When<StateUnderTest>`

### Test Coverage
For each public method in the service, create tests for:
- Happy path (successful execution)
- Validation failures (null checks, invalid data)
- Business rule violations
- Not found scenarios where applicable
- Exception handling

### Testing Practices
- Use AssertJ assertions (`assertThat`, `assertThatThrownBy`)
- Create test data factory methods (`createTestEntity`, `createTestRequest`, etc.)
- Ensure each test is independent and can run in isolation
- Mock external dependencies appropriately
- Use `any()`, `anyString()`, etc. for argument matchers when appropriate

### Example Template
```java
@ExtendWith(MockitoExtension.class)
class ServiceNameTest {
    
    @Mock
    private DependencyRepository dependencyRepository;
    
    @Mock
    private OtherDependency otherDependency;
    
    @InjectMocks
    private ServiceName serviceName;
    
    @Test
    void shouldDoSomethingWhenConditionIsMet() {
        // Arrange
        // Set up test data and mock behaviors
        
        // Act
        // Call the method being tested
        
        // Assert
        // Verify the result using AssertJ
    }
    
    private TestEntity createTestEntity() {
        // Factory method for creating test objects
    }
}
```

## Steps
1. Read and analyze the service class file
2. Identify all dependencies and public methods
3. Create the test class file in the corresponding test directory
4. Generate comprehensive test methods for each public method
5. Include test data factory methods
6. Ensure all tests follow the AAA pattern and best practices

## Output
Generate a complete test file that:
- Is placed in the appropriate test directory (src/test/java/...)
- Follows the naming convention: [ServiceName]Test.java
- Contains all necessary imports
- Includes comprehensive test coverage
- Can be compiled and executed immediately