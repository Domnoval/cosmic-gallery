from anthropic.tools import ToolRegistry
from .writer import writer_generate
from .vision_tagger import vision_generate
from .graphmind import graph_generate
from .variantist import variant_generate
from .publisaur import publish_generate
from .qa_sentry import qa_validate

GLOBAL_SYSTEM = (
    "You are specialized tools. Return ONLY schema-valid JSON for each call. "
    "Do not explain. If uncertain, fail with {\"error\":\"...\",\"hint\":\"...\"}."
)

def get_registry() -> ToolRegistry:
    registry = ToolRegistry()
    registry.add(vision_generate)
    registry.add(writer_generate)
    registry.add(publish_generate)
    registry.add(graph_generate)
    registry.add(variant_generate)
    registry.add(qa_validate)
    return registry