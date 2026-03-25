# Review Criteria

## Per-File Pass (Local Analysis)

### REPORT
- SQL injection and other injection vulnerabilities
- Null/undefined dereference without safety checks
- Missing input validation at function boundaries
- Hardcoded secrets or credentials
- Uncaught exceptions that crash the process
- Type mismatches within a single file

### SKIP
- Code style and formatting issues
- Missing documentation or comments
- TODO markers
- Naming convention preferences
- Performance optimizations (unless critical)

## Cross-File Pass (Integration Analysis)

### REPORT
- Interface contract violations (type defined in one file, misused in another)
- Missing fields in objects that cross module boundaries
- Import path errors
- Inconsistent error handling patterns between modules
- Data flow bugs where output of one module does not match input of the next

### SKIP
- Issues already found in per-file passes (check prior findings)
- Single-file bugs (already covered)
- Style consistency between files
- Documentation completeness
