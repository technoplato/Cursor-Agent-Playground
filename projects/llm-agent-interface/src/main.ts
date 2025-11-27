import { z } from 'zod';
import './style.css';

// LLM Agent types
const AgentTypeSchema = z.enum(['claude-code', 'cursor-cli', 'gemini-cli', 'openai-codex']);

const MessageSchema = z.object({
  id: z.string(),
  role: z.enum(['user', 'assistant', 'system']),
  content: z.string(),
  timestamp: z.date(),
  agentType: AgentTypeSchema.optional(),
});

type AgentType = z.infer<typeof AgentTypeSchema>;
type Message = z.infer<typeof MessageSchema>;

// Agent interface
interface Agent {
  type: AgentType;
  name: string;
  description: string;
  isAvailable: boolean;
}

// Simulated agent service
class AgentService {
  private agents: Agent[] = [
    {
      type: 'claude-code',
      name: 'Claude Code',
      description: 'Anthropic\'s Claude for code generation and assistance',
      isAvailable: true,
    },
    {
      type: 'cursor-cli',
      name: 'Cursor CLI',
      description: 'Cursor\'s command-line interface for code editing',
      isAvailable: true,
    },
    {
      type: 'gemini-cli',
      name: 'Gemini CLI',
      description: 'Google\'s Gemini for code assistance',
      isAvailable: true,
    },
    {
      type: 'openai-codex',
      name: 'OpenAI Codex',
      description: 'OpenAI\'s code generation model',
      isAvailable: false,
    },
  ];

  private conversations: Map<string, Message[]> = new Map();

  getAgents(): Agent[] {
    return [...this.agents];
  }

  createConversation(agentType: AgentType): string {
    const conversationId = crypto.randomUUID();
    this.conversations.set(conversationId, []);
    return conversationId;
  }

  sendMessage(conversationId: string, content: string, agentType: AgentType): Message {
    const messages = this.conversations.get(conversationId) || [];
    
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    messages.push(userMessage);

    // Simulate agent response
    const assistantMessage: Message = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: this.generateResponse(content, agentType),
      timestamp: new Date(),
      agentType,
    };
    messages.push(assistantMessage);

    this.conversations.set(conversationId, messages);
    return assistantMessage;
  }

  getMessages(conversationId: string): Message[] {
    return this.conversations.get(conversationId) || [];
  }

  private generateResponse(userMessage: string, agentType: AgentType): string {
    // Simulated responses based on agent type
    const responses: Record<AgentType, string> = {
      'claude-code': `I understand you're asking about: "${userMessage}". As Claude Code, I can help you with code generation, refactoring, and debugging. In a real implementation, this would connect to the actual Claude API.`,
      'cursor-cli': `Processing your request: "${userMessage}". As Cursor CLI, I can help edit your codebase, create files, and manage your project. This would connect to your local Cursor instance.`,
      'gemini-cli': `Analyzing: "${userMessage}". As Gemini CLI, I can assist with code understanding and generation. This would connect to Google's Gemini API.`,
      'openai-codex': `I would help with: "${userMessage}". As OpenAI Codex, I can generate code from natural language. This would connect to OpenAI's API.`,
    };
    return responses[agentType] || 'Response not available.';
  }
}

// Demo app
const app = document.querySelector<HTMLDivElement>('#app')!;
const agentService = new AgentService();

app.innerHTML = `
  <div class="container">
    <h1>LLM Agent Interface</h1>
    <p class="subtitle">Interact with multiple AI coding agents</p>

    <div class="agents-section">
      <h2>Available Agents</h2>
      <div id="agents-list" class="agents-grid"></div>
    </div>

    <div class="conversation-section" id="conversation-section" style="display: none;">
      <div class="conversation-header">
        <h2 id="conversation-title">Conversation</h2>
        <button id="close-conversation" class="close-btn">Close</button>
      </div>
      <div id="messages" class="messages"></div>
      <div class="input-area">
        <input type="text" id="message-input" placeholder="Type your message..." />
        <button id="send-btn">Send</button>
      </div>
    </div>
  </div>
`;

const agentsList = document.getElementById('agents-list')!;
const conversationSection = document.getElementById('conversation-section')!;
const conversationTitle = document.getElementById('conversation-title')!;
const messagesContainer = document.getElementById('messages')!;
const messageInput = document.getElementById('message-input') as HTMLInputElement;
const sendBtn = document.getElementById('send-btn')!;
const closeBtn = document.getElementById('close-conversation')!;

let currentConversationId: string | null = null;
let currentAgent: Agent | null = null;

function renderAgents() {
  const agents = agentService.getAgents();
  agentsList.innerHTML = agents.map(agent => `
    <div class="agent-card ${!agent.isAvailable ? 'unavailable' : ''}" data-agent-type="${agent.type}">
      <h3>${agent.name}</h3>
      <p>${agent.description}</p>
      ${!agent.isAvailable ? '<span class="unavailable-badge">Unavailable</span>' : ''}
    </div>
  `).join('');

  document.querySelectorAll('.agent-card').forEach(card => {
    const agentType = (card as HTMLElement).dataset.agentType as AgentType;
    const agent = agents.find(a => a.type === agentType);
    
    if (agent?.isAvailable) {
      card.addEventListener('click', () => {
        startConversation(agent);
      });
    }
  });
}

function startConversation(agent: Agent) {
  currentAgent = agent;
  currentConversationId = agentService.createConversation(agent.type);
  conversationTitle.textContent = `Conversation with ${agent.name}`;
  conversationSection.style.display = 'block';
  updateMessages();
  messageInput.focus();
}

function updateMessages() {
  if (!currentConversationId) return;

  const messages = agentService.getMessages(currentConversationId);
  messagesContainer.innerHTML = messages.map(msg => `
    <div class="message ${msg.role}">
      <div class="message-header">
        <span class="message-role">${msg.role === 'user' ? 'You' : currentAgent?.name || 'Agent'}</span>
        <span class="message-time">${msg.timestamp.toLocaleTimeString()}</span>
      </div>
      <div class="message-content">${msg.content}</div>
    </div>
  `).join('');

  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

sendBtn.addEventListener('click', () => {
  sendMessage();
});

messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

closeBtn.addEventListener('click', () => {
  currentConversationId = null;
  currentAgent = null;
  conversationSection.style.display = 'none';
  messageInput.value = '';
});

function sendMessage() {
  if (!currentConversationId || !currentAgent || !messageInput.value.trim()) return;

  const content = messageInput.value.trim();
  messageInput.value = '';

  try {
    agentService.sendMessage(currentConversationId, content, currentAgent.type);
    updateMessages();
  } catch (error) {
    alert('Failed to send message. Please try again.');
    console.error(error);
  }
}

renderAgents();
