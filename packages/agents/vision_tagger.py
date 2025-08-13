from anthropic.tools import tool
from .schemas import VisionInput, VisionOutput

SYSTEM = "You are Vision-Tagger. Extract subjects, mediums, 1–5 moods, palette, embedding."

@tool("vision_generate", output_schema=VisionOutput)
def vision_generate(payload: VisionInput) -> VisionOutput: ...