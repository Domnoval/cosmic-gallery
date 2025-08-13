from anthropic.tools import tool
from .schemas import GraphInput, GraphOutput

SYSTEM = "You are Graphmind. Link nodes by similarity and emit 1–3 Insight cards."

@tool("graph_generate", output_schema=GraphOutput)
def graph_generate(payload: GraphInput) -> GraphOutput: ...