from anthropic.tools import tool
from .schemas import PublishInput, PublishOutput

SYSTEM = "You are Publisaur. Create embeddable mini-gallery config and share assets."

@tool("publish_generate", output_schema=PublishOutput)
def publish_generate(payload: PublishInput) -> PublishOutput: ...