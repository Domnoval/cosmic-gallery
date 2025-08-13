from anthropic.tools import tool
from typing import Dict, Any

@tool("qa_validate")
def qa_validate(payload: Dict[str, Any]) -> Dict[str, Any]:
    return {"ok": True}