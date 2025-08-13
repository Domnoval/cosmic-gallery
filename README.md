# Cosmic Gallery

> AI-powered 3D art gallery with agent-driven metadata enrichment and Three.js visualization

Cosmic Gallery is an innovative art curation platform that combines cutting-edge 3D visualization with AI-powered metadata enrichment. The system uses a sophisticated agent workflow to analyze, enrich, and present artworks in an immersive 3D environment.

## Features

- **3D Gallery Visualization**: Interactive Three.js-based 3D art gallery with floating artwork displays
- **AI Agent Workflow**: Multi-stage agent pipeline for intelligent artwork analysis and metadata enrichment
- **Parallel Realities**: Dynamic artwork variants based on contextual analysis
- **Real-time Processing**: Live artwork ingestion and processing pipeline
- **Responsive Design**: Modern React frontend with TypeScript
- **GraphQL-ready Backend**: Express.js API with Prisma ORM for flexible data querying

## Architecture

### Frontend (React + Three.js)
- **Location**: `apps/web/`
- **Tech Stack**: React, TypeScript, Three.js, @react-three/fiber, Vite
- **Features**: 3D gallery visualization, interactive artwork exploration, parallel reality toggling

### Backend API (Node.js + Express)
- **Location**: `apps/api/`
- **Tech Stack**: Node.js, Express, TypeScript, Prisma ORM
- **Database**: PostgreSQL (via Docker)
- **Features**: RESTful API, artwork management, job processing

### AI Agent System (Python)
- **Location**: `packages/agents/`
- **Agent Flow**: Ingestor → VisionTagger → Writer → Socializer → Mocksmith → Graphmind
- **On-demand Agents**: Variantist (Parallel Reality), Publisaur (Embeds), QA Sentry (guardrails)

## Agent Workflow

```mermaid
graph LR
    A[Ingestor] --> B[VisionTagger]
    B --> C[Writer]
    C --> D[Socializer]
    D --> E[Mocksmith]
    E --> F[Graphmind]
    
    G[Variantist] -.->|On-demand| B
    H[Publisaur] -.->|On-demand| D
    I[QA Sentry] -.->|Guardrails| F
```

### Agent Responsibilities

- **VisionTagger**: Computer vision analysis of artworks (colors, composition, style)
- **Writer**: Generates descriptive metadata and contextual information
- **Socializer**: Creates social media content and engagement strategies
- **Mocksmith**: Generates presentation mockups and display contexts
- **Graphmind**: Builds knowledge graphs and artwork relationships
- **Variantist**: Creates parallel reality versions of artworks
- **Publisaur**: Generates embeddable content and widgets
- **QA Sentry**: Quality assurance and content moderation

## Installation & Setup

### Prerequisites

- Node.js 18+ and pnpm
- Docker and Docker Compose
- Python 3.9+ (for AI agents)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cosmic-gallery
   ```

2. **Start infrastructure services**
   ```bash
   cd infra
   docker compose up -d
   ```

3. **Install dependencies**
   ```bash
   pnpm install
   ```

4. **Set up database**
   ```bash
   cd infra
   npx prisma migrate dev
   npx prisma db seed
   ```

5. **Start development servers**
   ```bash
   # Terminal 1: API Server
   pnpm dev --workspace=cosmic-gallery-api

   # Terminal 2: Web Frontend  
   pnpm dev --workspace=cosmic-gallery-web
   ```

6. **Open the application**
   - Frontend: http://localhost:5173
   - API: http://localhost:5179

### Environment Configuration

Create a `.env` file in the `infra/` directory:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/cosmic_gallery"
OPENAI_API_KEY="your-openai-api-key"
ANTHROPIC_API_KEY="your-anthropic-api-key"
```

## API Endpoints

### Artworks
- `GET /api/artworks` - List artworks with pagination
- `GET /api/artworks/:id` - Get specific artwork
- `POST /api/artworks` - Create new artwork
- `PUT /api/artworks/:id` - Update artwork
- `DELETE /api/artworks/:id` - Delete artwork

### Jobs & Processing
- `GET /api/jobs` - List processing jobs
- `POST /api/jobs` - Create new processing job
- `GET /api/jobs/:id` - Get job status

### Graph & Relationships
- `GET /api/graph` - Get artwork relationship graph
- `GET /api/graph/nodes/:id` - Get node relationships

## Development

### Project Structure

```
cosmic-gallery/
├── apps/
│   ├── api/           # Backend API server
│   └── web/           # React frontend
├── packages/
│   ├── agents/        # Python AI agents
│   ├── tools/         # Shared utilities
│   └── utils/         # TypeScript utilities
├── infra/
│   ├── prisma/        # Database schema & migrations  
│   └── docker-compose.yml
└── PROMPTS/           # AI agent prompts
```

### Running Tests

```bash
# Frontend tests
pnpm test --workspace=cosmic-gallery-web

# API tests  
pnpm test --workspace=cosmic-gallery-api

# Agent tests
cd packages/agents && python -m pytest
```

### Database Management

```bash
# Generate Prisma client
cd infra && npx prisma generate

# Create new migration
cd infra && npx prisma migrate dev --name your-migration-name

# Reset database
cd infra && npx prisma migrate reset

# View database in Prisma Studio
cd infra && npx prisma studio
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with React Three Fiber for 3D visualization
- Powered by OpenAI and Anthropic AI models
- Uses Prisma ORM for type-safe database operations