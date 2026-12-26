---
title: 'Deterministic Verifiers'
description: 'Preferring AST checks, unit tests, and JSON schema validators over subjective rubrics whenever possible.'
section: 'ML & AI'
order: 2
updatedDate: 2026-12-02
status: 'evergreen'
---

## Hierarchy of Graders

Whenever a task has a verifiable outcome, prefer deterministic checks over model-based judging:

1. **Executable assertions** (unit tests, SQL state checks, compiler exit codes)
2. **Structural validators** (JSON Schema / Pydantic / AST equivalence)
3. **Reference string/number extraction** with strict normalization
4. **LLM-as-a-judge** strictly for properties that cannot be verified programmatically (clarity, tone, explanation quality)

```python
def verify_tool_call(call: dict, schema: dict) -> tuple[bool, str]:
    missing = [k for k in schema["required"] if k not in call.get("args", {})]
    if missing:
        return False, f"Missing required args: {missing}"
    return True, "ok"
```
