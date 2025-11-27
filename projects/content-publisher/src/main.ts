import { z } from 'zod';
import './style.css';

// Content types and platform mappings
const ContentTypeSchema = z.enum([
  'short-text',
  'short-article',
  'blog-post',
  'video',
  'audio-clip',
  'long-audio',
  'long-video',
  'music',
  'interview',
  'discussion',
  'musing',
]);

const PlatformSchema = z.enum([
  'dev-to',
  'youtube',
  'tiktok',
  'instagram',
  'twitter',
  'spotify',
  'soundcloud',
  'medium',
]);

type ContentType = z.infer<typeof ContentTypeSchema>;
type Platform = z.infer<typeof PlatformSchema>;

// Platform compatibility mapping
const platformCompatibility: Record<ContentType, Platform[]> = {
  'short-text': ['twitter', 'dev-to', 'medium'],
  'short-article': ['dev-to', 'medium'],
  'blog-post': ['dev-to', 'medium'],
  'video': ['youtube', 'tiktok', 'instagram'],
  'audio-clip': ['spotify', 'soundcloud', 'youtube'],
  'long-audio': ['spotify', 'soundcloud', 'youtube'],
  'long-video': ['youtube'],
  'music': ['spotify', 'soundcloud', 'youtube'],
  'interview': ['youtube', 'spotify', 'soundcloud'],
  'discussion': ['youtube', 'spotify', 'soundcloud'],
  'musing': ['twitter', 'dev-to', 'medium'],
};

// Content schema
const ContentSchema = z.object({
  id: z.string(),
  type: ContentTypeSchema,
  title: z.string(),
  content: z.string(),
  createdAt: z.date(),
  publishedPlatforms: z.array(PlatformSchema).default([]),
});

type Content = z.infer<typeof ContentSchema>;

// Content publisher service
class ContentPublisher {
  private content: Content[] = [];

  createContent(data: Omit<Content, 'id' | 'createdAt' | 'publishedPlatforms'>): Content {
    const content: Content = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      publishedPlatforms: [],
    };
    
    const validated = ContentSchema.parse(content);
    this.content.push(validated);
    return validated;
  }

  getAvailablePlatforms(contentType: ContentType): Platform[] {
    return platformCompatibility[contentType] || [];
  }

  publishToPlatform(contentId: string, platform: Platform): void {
    const content = this.content.find(c => c.id === contentId);
    if (!content) throw new Error('Content not found');
    
    const availablePlatforms = this.getAvailablePlatforms(content.type);
    if (!availablePlatforms.includes(platform)) {
      throw new Error(`Platform ${platform} not compatible with content type ${content.type}`);
    }

    if (!content.publishedPlatforms.includes(platform)) {
      content.publishedPlatforms.push(platform);
    }
  }

  getAllContent(): Content[] {
    return [...this.content];
  }
}

// Demo app
const app = document.querySelector<HTMLDivElement>('#app')!;
const publisher = new ContentPublisher();

app.innerHTML = `
  <div class="container">
    <h1>Content Publisher</h1>
    <p class="subtitle">Publish your content across multiple platforms</p>

    <div class="create-section">
      <h2>Create Content</h2>
      <form id="content-form">
        <div class="form-group">
          <label for="content-type">Content Type</label>
          <select id="content-type" required>
            <option value="">Select type...</option>
            <option value="short-text">Short Text</option>
            <option value="short-article">Short Article</option>
            <option value="blog-post">Blog Post</option>
            <option value="video">Video</option>
            <option value="audio-clip">Audio Clip</option>
            <option value="long-audio">Long Audio</option>
            <option value="long-video">Long Video</option>
            <option value="music">Music</option>
            <option value="interview">Interview</option>
            <option value="discussion">Discussion</option>
            <option value="musing">Musing</option>
          </select>
        </div>
        <div class="form-group">
          <label for="title">Title</label>
          <input type="text" id="title" required />
        </div>
        <div class="form-group">
          <label for="content">Content</label>
          <textarea id="content" rows="6" required></textarea>
        </div>
        <button type="submit">Create Content</button>
      </form>
    </div>

    <div class="content-list">
      <h2>Your Content</h2>
      <div id="content-items">No content created yet</div>
    </div>
  </div>
`;

const form = document.getElementById('content-form') as HTMLFormElement;
const contentItems = document.getElementById('content-items')!;

function renderContent(content: Content) {
  const availablePlatforms = publisher.getAvailablePlatforms(content.type);
  const publishedPlatforms = content.publishedPlatforms;

  return `
    <div class="content-item">
      <div class="content-header">
        <div>
          <h3>${content.title}</h3>
          <span class="content-type">${content.type.replace('-', ' ')}</span>
        </div>
        <span class="date">${content.createdAt.toLocaleDateString()}</span>
      </div>
      <div class="content-body">
        <p>${content.content.substring(0, 200)}${content.content.length > 200 ? '...' : ''}</p>
      </div>
      <div class="platforms">
        <h4>Available Platforms:</h4>
        <div class="platform-buttons">
          ${availablePlatforms.map(platform => {
            const isPublished = publishedPlatforms.includes(platform);
            return `
              <button 
                class="platform-btn ${isPublished ? 'published' : ''}" 
                data-content-id="${content.id}"
                data-platform="${platform}"
                ${isPublished ? 'disabled' : ''}
              >
                ${platform} ${isPublished ? '✓' : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function updateContentList() {
  const allContent = publisher.getAllContent();
  if (allContent.length === 0) {
    contentItems.innerHTML = '<p class="empty">No content created yet</p>';
    return;
  }
  contentItems.innerHTML = allContent.map(renderContent).join('');

  // Attach event listeners to platform buttons
  document.querySelectorAll('.platform-btn:not(:disabled)').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const button = e.target as HTMLButtonElement;
      const contentId = button.dataset.contentId!;
      const platform = button.dataset.platform! as Platform;
      
      try {
        publisher.publishToPlatform(contentId, platform);
        updateContentList();
      } catch (error) {
        alert(error instanceof Error ? error.message : 'Failed to publish');
      }
    });
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = new FormData(form);
  const type = (document.getElementById('content-type') as HTMLSelectElement).value as ContentType;
  const title = (document.getElementById('title') as HTMLInputElement).value;
  const contentText = (document.getElementById('content') as HTMLTextAreaElement).value;

  try {
    publisher.createContent({
      type,
      title,
      content: contentText,
    });
    
    form.reset();
    updateContentList();
  } catch (error) {
    alert('Failed to create content. Please check your input.');
    console.error(error);
  }
});

updateContentList();
