#!/bin/bash
# Multi-Pass Review Script
# TODO: Complete this script to implement per-file and cross-file review passes

set -euo pipefail

PR_DIR="./sample-pr"
OUTPUT_DIR="./review-output"
mkdir -p "$OUTPUT_DIR"

SCHEMA='{
  "type": "object",
  "properties": {
    "findings": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "severity": {"type": "string", "enum": ["critical", "high", "medium", "low"]},
          "file": {"type": "string"},
          "line": {"type": "integer"},
          "description": {"type": "string"},
          "suggestion": {"type": "string"},
          "confidence": {"type": "string", "enum": ["high", "medium", "low"]}
        },
        "required": ["severity", "file", "description", "confidence"]
      }
    },
    "summary": {"type": "string"}
  },
  "required": ["findings", "summary"]
}'

echo "=== Multi-Pass Code Review ==="
echo ""

# ============================================================
# PASS 1: Per-file reviews (local analysis)
# ============================================================
echo "--- Pass 1: Per-file reviews ---"

ALL_FINDINGS="[]"

for file in "$PR_DIR"/*; do
  filename=$(basename "$file")
  echo "Reviewing: $filename"

  # TODO: Run claude -p on each file individually
  # Use --output-format json and --json-schema "$SCHEMA"
  # Use --allowedTools "Read"
  # Save output to $OUTPUT_DIR/per-file-$filename.json
  #
  # HINT:
  # claude -p "Review this file for bugs, security issues, and error handling problems.
  #
  # REPORT: SQL injection, null dereference, missing error handling, type errors
  # SKIP: Style issues, naming conventions, documentation
  #
  # File: $filename
  # $(cat "$file")" \
  #   --output-format json \
  #   --json-schema "$SCHEMA" \
  #   --allowedTools "Read" \
  #   > "$OUTPUT_DIR/per-file-$filename.json"

  echo "  (skipped - implement the claude -p call above)"
done

echo ""

# ============================================================
# PASS 2: Cross-file integration review
# ============================================================
echo "--- Pass 2: Cross-file integration review ---"

# TODO: Run a cross-file review that receives all per-file findings
# plus the full PR context (all files together)
#
# This pass should focus on:
# - Interface contracts between files (e.g., types defined in one file, used in another)
# - Import/dependency issues
# - Cross-file data flow bugs
#
# HINT: Collect all per-file findings and include them in the cross-file prompt
# so the cross-file pass knows what was already found and can focus on integration issues

echo "  (skipped - implement the cross-file claude -p call above)"
echo ""

# ============================================================
# Merge results
# ============================================================
echo "--- Merging results ---"

# TODO: Combine per-file findings and cross-file findings into a single output
# Use jq to merge the findings arrays

echo ""
echo "Review complete. Check $OUTPUT_DIR/ for results."
