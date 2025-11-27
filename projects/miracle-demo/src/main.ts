import { z } from 'zod';
import './style.css';

// MIRACLE: Media Induction and Recognition, Absolutely Comprehensive Link Embedding

// Schema for media content recognition
const MediaContentSchema = z.object({
  type: z.enum(['youtube', 'spotify', 'soundcloud', 'podcast', 'screenshot', 'audio']),
  url: z.string().url(),
  title: z.string().optional(),
  timestamp: z.number().optional(),
  platform: z.string(),
  relatedLinks: z.array(z.object({
    platform: z.string(),
    url: z.string().url(),
  })).default([]),
});

type MediaContent = z.infer<typeof MediaContentSchema>;

// Simulated media recognition service
class MediaRecognitionService {
  private recognizedContent: MediaContent[] = [];

  // Simulate recognizing content from a screenshot or audio clip
  async recognizeMedia(input: string | File): Promise<MediaContent> {
    // In a real implementation, this would use ML/AI to recognize content
    // For demo, we'll simulate recognition
    
    const mockContent: MediaContent = {
      type: 'youtube',
      url: 'https://youtube.com/watch?v=example123',
      title: 'Example Podcast Episode',
      timestamp: 120,
      platform: 'YouTube',
      relatedLinks: [
        { platform: 'Spotify', url: 'https://open.spotify.com/episode/example' },
        { platform: 'SoundCloud', url: 'https://soundcloud.com/example' },
        { platform: 'Apple Podcasts', url: 'https://podcasts.apple.com/example' },
      ],
    };

    // Validate with Zod (0-trust system)
    const validated = MediaContentSchema.parse(mockContent);
    this.recognizedContent.push(validated);
    return validated;
  }

  getRecognizedContent(): MediaContent[] {
    return this.recognizedContent;
  }
}

// Demo app
const app = document.querySelector<HTMLDivElement>('#app')!;
const service = new MediaRecognitionService();

app.innerHTML = `
  <div class="container">
    <h1>MIRACLE Demo</h1>
    <p class="subtitle">Media Induction and Recognition, Absolutely Comprehensive Link Embedding</p>
    
    <div class="upload-section">
      <h2>Recognize Media Content</h2>
      <p>Upload a screenshot or provide a URL to recognize content and find related links across platforms</p>
      <div class="input-group">
        <input type="text" id="url-input" placeholder="Enter YouTube URL, Spotify link, or upload screenshot..." />
        <button id="recognize-btn">Recognize</button>
      </div>
      <input type="file" id="file-input" accept="image/*" style="display: none;" />
      <button id="upload-btn" class="secondary">Upload Screenshot</button>
    </div>

    <div id="results" class="results-section" style="display: none;">
      <h2>Recognized Content</h2>
      <div id="results-content"></div>
    </div>

    <div id="history" class="history-section">
      <h2>Recognition History</h2>
      <div id="history-content">No content recognized yet</div>
    </div>
  </div>
`;

const urlInput = document.getElementById('url-input') as HTMLInputElement;
const recognizeBtn = document.getElementById('recognize-btn')!;
const uploadBtn = document.getElementById('upload-btn')!;
const fileInput = document.getElementById('file-input') as HTMLInputElement;
const resultsSection = document.getElementById('results')!;
const resultsContent = document.getElementById('results-content')!;
const historyContent = document.getElementById('history-content')!;

function renderContent(content: MediaContent) {
  return `
    <div class="content-card">
      <div class="content-header">
        <span class="platform-badge ${content.type}">${content.platform}</span>
        <h3>${content.title || 'Untitled'}</h3>
      </div>
      <div class="content-url">
        <a href="${content.url}" target="_blank">${content.url}</a>
      </div>
      ${content.timestamp ? `<div class="timestamp">Timestamp: ${content.timestamp}s</div>` : ''}
      ${content.relatedLinks.length > 0 ? `
        <div class="related-links">
          <h4>Available on:</h4>
          <div class="links-grid">
            ${content.relatedLinks.map(link => `
              <a href="${link.url}" target="_blank" class="link-item">
                ${link.platform}
              </a>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function updateHistory() {
  const history = service.getRecognizedContent();
  if (history.length === 0) {
    historyContent.innerHTML = '<p class="empty">No content recognized yet</p>';
    return;
  }
  historyContent.innerHTML = history.map(content => renderContent(content)).join('');
}

recognizeBtn.addEventListener('click', async () => {
  const url = urlInput.value.trim();
  if (!url) return;

  try {
    const content = await service.recognizeMedia(url);
    resultsContent.innerHTML = renderContent(content);
    resultsSection.style.display = 'block';
    updateHistory();
    urlInput.value = '';
  } catch (error) {
    alert('Failed to recognize content. Please try again.');
    console.error(error);
  }
});

uploadBtn.addEventListener('click', () => {
  fileInput.click();
});

fileInput.addEventListener('change', async (e) => {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;

  try {
    const content = await service.recognizeMedia(file);
    resultsContent.innerHTML = renderContent(content);
    resultsSection.style.display = 'block';
    updateHistory();
  } catch (error) {
    alert('Failed to recognize content from image. Please try again.');
    console.error(error);
  }
});

urlInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    recognizeBtn.click();
  }
});
