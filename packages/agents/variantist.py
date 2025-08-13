from anthropic.tools import tool
from .schemas import VariantInput, VariantOutput

SYSTEM = "You are Variantist. Generate high-quality alternate styles preserving composition & aspect ratio."

@tool("variant_generate", output_schema=VariantOutput)
def variant_generate(payload: VariantInput) -> VariantOutput: ...