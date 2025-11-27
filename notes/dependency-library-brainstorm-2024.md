# Dependency Library Brainstorm - Voice Transcription

*Original voice memo transcription from a walk*

## Main Goals

### Dependency Library Improvements
- **Ergonomics**: Clean up the `withDependencies` pattern that's everywhere - it's more for changing dependencies in tests or specific components
- **Runtime Behavior Changes**: At runtime, change behavior for dependencies used in the application
  - Specify exactly what behavior to change (what dependency client/value)
  - Specify what to change it to
  - Specify what endpoints of that dependency (not the whole thing)
  - Type-safe way
- **Observable Support**: Make observables a first-class citizen (similar to network monitor example)
  - Allow passing in a published subject to a custom observable type
  - Observables make bridging to any framework more straightforward than callbacks
- **React Adapter**: Create a React adapter for the library
  - Ensure it works in React Native as well
  - Maybe use a provider pattern (though user hates context providers - too much boilerplate)
- **Co-location**: Ergonomically switch out the type of dependency that's running
  - Co-locate all different types of dependencies
  - Test dependency, preview dependency, live dependency
  - Keep them synchronized and in the same place
- **Environment Configuration**: Handle different API endpoints for different environments (dev, staging, production)
  - Configuration through code (preference over config files)
  - Different build artifacts or flags
  - Crash if you don't have access to the flag in the environment you're attempting to use it

### Runtime Validation
- **0-Trust System**: Never trust data coming into our systems
  - Use something like Zod for runtime validation
  - Need to figure out where this lives in the architecture

### Polyfill Issue
- **Async Task Locals**: GPT-5 Codex attempted to create a polyfill but it's not working
  - Something about how the stack is stored
  - Need to figure out what the problem is and what the consequence is

### LLM Integration
- **Local MCP Server**: Like an MCP server that runs within the context of the application
  - Has access to "hidden APIs" that the UI wouldn't otherwise touch
  - LLM sits between the user and actual mutation
  - Dynamic runtime changes especially as we consider LLM integration

## Content Publishing Platform Ideas

### MIRACLE (Media Induction and Recognition, Absolutely Comprehensive Link Embedding)
- **Media Induction**: Process of taking multimedia inputs (audio streams, screenshots) and integrating them into the system
- **Recognition**: Absolutely comprehensive link embedding
  - Deduce links and URLs associated with recognized content
  - Embed media with identifiable information linking back to its origin
  - From a screenshot of a YouTube video, produce not only the YouTube URL but also links to same content on Spotify, SoundCloud, or other platforms

### Two-Way Sync Pipeline
- **One Way**: Create information, categorize it, publish according to criteria
  - Short form text, short articles, blog posts, videos, audio clips, long audio/video, music, interviews, discussions, musings
  - Mapping from content types to platforms
  - Create RSS feed that publishes to multiple platforms
  - Integrate with APIs: Dev.TO, YouTube, TikTok, Instagram, X (Twitter)
  - Use LLM and knowledge graph (Neo4J) to categorize and chunk content semantically
  - Content forms a web that can engage with other webs of people's personal creations
  - LLMs match people based on things others find interesting

- **Feedback Loop**: People follow you, interact with content, feedback into the system
  - Observe interactions via cron jobs or webhooks
  - Set up webhooks for interactions (though platforms may not support this)

### Voice Transcription & Real-Time System
- **Requirements**:
  - Real-time transcription
  - Voice diarization / speaker identification
  - Word-level timestamps
  - Parakeet is amazing for transcription
  - Apple's new Speech Recognizer API supports word-level timestamps

- **Architecture Ideas**:
  - Use Point-Free's Composable Architecture for voice transcription
  - Expose through Expo module
  - Or get Parakeet working directly
  - Real-time system: process incoming transcription after 2 seconds of no speaking
  - LLM decides if action needs to be taken

### Shazam for Digital Content
- Identify source of content from screenshots or audio clips
- "Shazam for podcasts" / "Shazam for digital content"
- Separate content from platform
- Find original source and timestamp from clips
- Rank sources (e.g., Spotify without ads vs YouTube with ads)

### Content-to-Video Conversion
- Can't upload text to YouTube
- Map every word to timestamp
- Create video from words (like a lyric video)
- Style it (e.g., Star Wars style)
- Publish refined versions mapped in knowledge graph

### QR Code / Identifier System
- Every video has a way to identify where it lives
- Screenshot with changing QR code or identifier
- Useful for government/bureaucracy as AI plays a role

## LLM Agent Integration

### Claude Code / Cursor Agent
- Want to interact with computer without being at computer
- Use InstantDB for state management
- Server that handles websocket connections
- Feed into Claude Code or headless CLI agent
- Want it running on local machine, not on servers
- Supervisor pattern (Erlang-style) for crash handling
- Text processor for real-time streaming
- Only start processing after 2 seconds of no speaking

### Multi-Agent Support
- Multiple versions of the same kind of dependency in a given environment
- Use different agents to execute things and compare them
- AI SDK does this well but need to explore authentication mechanisms

### Tool Integration
- Mapping from tool (Claude Code, Codex, Cursor CLI) to version
- Where tool stores data (disk or database)
- Intercept and work with it so interactions on phone continue on computer
- Maximally control usage of someone else's tool
- Inspect it, save it, make it your own

## Other Ideas

### Otter AI-like App
- Sync pictures and screenshots to audio transcription
- Sync at the time screenshot was taken
- Sync location, other metadata
- Search recordings on a map
- Ecliptic loop - sync all different things together

### Anonymous Identity System
- Completely anonymize content but still know identity
- Bridge gap between conversation with LLM and person
- Identity is relevant to interact with ideas

### Publication Pipeline
- Listen to podcasts/YouTube videos
- Find primary sources
- Transcribe perfectly (Parakeet)
- Create "Shazam for digital content"
- Identify full URL from audio clips
- Rank sources (no ads vs ads, account requirements, etc.)

## Technical Preferences

- Configuration through code (not config files)
- Type-safe everything
- Co-location of related code
- Test-driven development
- Simple, ergonomic APIs
- Dead simple to use - as simple as possible

## Personal Notes

- Walking in neighborhood, thinking about dependency library
- Recording voice memo while walking
- Want to build things that make money so can work less
- Interested in technology enabling deeper connections
- Frustrated with tech jargon and boilerplate
- Want to create platforms/publications around these ideas
- Otherwise thoughts will "dissolve into the ether forever"
