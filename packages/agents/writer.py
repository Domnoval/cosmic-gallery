from anthropic.tools import tool
from .schemas import WriterInput, WriterOutput

SYSTEM = "You are Writer. Produce concise titles (poetic, descriptive, minimalist), 2–3 paragraph description, and 10–14 SEO tags."

@tool("writer_generate", output_schema=WriterOutput)
def writer_generate(payload: WriterInput) -> WriterOutput: ...