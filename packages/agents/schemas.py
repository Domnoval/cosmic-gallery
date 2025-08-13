from pydantic import BaseModel, Field, HttpUrl, conlist
from typing import List, Literal, Optional

class Palette(BaseModel):
    dominant_hex: str = Field(..., pattern=r"^#([0-9A-Fa-f]{6})$")
    palette_hex: conlist(str, min_length=1, max_length=5)

class Insight(BaseModel):
    title: str
    body: str
    links: List[str] = []

class MockupItem(BaseModel):
    kind: str
    web_url: HttpUrl

class IngestInput(BaseModel):
    filename: str
    upload_url: HttpUrl

class IngestOutput(BaseModel):
    original_url: HttpUrl
    web_url: HttpUrl
    thumb_url: HttpUrl
    width_px: int
    height_px: int

class VisionInput(BaseModel):
    web_url: HttpUrl

class VisionOutput(BaseModel):
    subjects: List[str]
    mediums: List[str]
    moods: conlist(str, min_length=1, max_length=5)
    palette: Palette
    embedding: List[float]

class TitleOptions(BaseModel):
    poetic: str
    descriptive: str
    minimalist: str

class WriterInput(BaseModel):
    subjects: List[str]
    moods: List[str]
    palette: Palette
    mediums: List[str]

class WriterOutput(BaseModel):
    titles: TitleOptions
    description: str
    seo_tags: conlist(str, min_length=8, max_length=16)

class SocialInput(BaseModel):
    title_choice: Literal["poetic","descriptive","minimalist"]
    writer: WriterOutput

class PlatformCaption(BaseModel):
    caption: str
    hashtags: conlist(str, min_length=8, max_length=16)
    reel_hook: str

class SocialOutput(BaseModel):
    instagram: PlatformCaption
    facebook: PlatformCaption
    tiktok: PlatformCaption

class MocksmithInput(BaseModel):
    web_url: HttpUrl

class MocksmithOutput(BaseModel):
    items: conlist(MockupItem, min_length=3, max_length=8)

class GraphInput(BaseModel):
    artwork_id: str
    embedding: List[float]
    tags: List[str]
    palette_hex: List[str]

class GraphOutput(BaseModel):
    neighbors: List[str]
    insights: conlist(Insight, min_length=1, max_length=3)

class VariantInput(BaseModel):
    artwork_id: str
    style: Literal["surreal","glitchcore","holographic","pixel","noir"]
    src_url: HttpUrl

class VariantOutput(BaseModel):
    variant_id: str
    title: Optional[str] = None
    description: Optional[str] = None
    web_url: HttpUrl
    thumb_url: HttpUrl

class GalleryItem(BaseModel):
    artwork_id: str
    label: Optional[str] = None

class PublishInput(BaseModel):
    name: str
    items: conlist(GalleryItem, min_length=3)

class PublishOutput(BaseModel):
    gallery_id: str
    embed_url: HttpUrl
    share_card_url: HttpUrl