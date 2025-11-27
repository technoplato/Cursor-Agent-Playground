import { Subject, Observable } from 'rxjs';
import './style.css';

// Simple dependency injection system with observable support
interface Dependency<T> {
  getValue(): T;
  asObservable(): Observable<T>;
}

class DependencyValue<T> implements Dependency<T> {
  private subject = new Subject<T>();
  private currentValue: T;

  constructor(initialValue: T) {
    this.currentValue = initialValue;
  }

  getValue(): T {
    return this.currentValue;
  }

  setValue(value: T): void {
    this.currentValue = value;
    this.subject.next(value);
  }

  asObservable(): Observable<T> {
    return this.subject.asObservable();
  }
}

// Example: Network Monitor-like dependency
interface NetworkStatus {
  isOnline: boolean;
  latency: number;
  lastChecked: Date;
}

class NetworkMonitor {
  private status = new DependencyValue<NetworkStatus>({
    isOnline: navigator.onLine,
    latency: 0,
    lastChecked: new Date(),
  });

  getStatus(): Dependency<NetworkStatus> {
    return this.status;
  }

  startMonitoring(): void {
    // Simulate network monitoring
    setInterval(() => {
      const start = performance.now();
      fetch('/')
        .then(() => {
          const latency = performance.now() - start;
          this.status.setValue({
            isOnline: true,
            latency: Math.round(latency),
            lastChecked: new Date(),
          });
        })
        .catch(() => {
          this.status.setValue({
            isOnline: false,
            latency: 0,
            lastChecked: new Date(),
          });
        });
    }, 2000);
  }
}

// Demo app
const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
  <div class="container">
    <h1>Dependency Library Demo</h1>
    <p>Observable-based dependency injection similar to network monitor</p>
    <div id="status" class="status-card">
      <h2>Network Status</h2>
      <div id="status-content">Loading...</div>
    </div>
    <div class="controls">
      <button id="start-btn">Start Monitoring</button>
      <button id="stop-btn" disabled>Stop Monitoring</button>
    </div>
  </div>
`;

const monitor = new NetworkMonitor();
const statusContent = document.getElementById('status-content')!;
const startBtn = document.getElementById('start-btn')!;
const stopBtn = document.getElementById('stop-btn')!;

let monitoring = false;

monitor.getStatus().asObservable().subscribe((status) => {
  statusContent.innerHTML = `
    <div class="status-item">
      <span class="label">Online:</span>
      <span class="value ${status.isOnline ? 'online' : 'offline'}">
        ${status.isOnline ? '✓ Online' : '✗ Offline'}
      </span>
    </div>
    <div class="status-item">
      <span class="label">Latency:</span>
      <span class="value">${status.latency}ms</span>
    </div>
    <div class="status-item">
      <span class="label">Last Checked:</span>
      <span class="value">${status.lastChecked.toLocaleTimeString()}</span>
    </div>
  `;
});

startBtn.addEventListener('click', () => {
  monitor.startMonitoring();
  monitoring = true;
  startBtn.disabled = true;
  stopBtn.disabled = false;
});

stopBtn.addEventListener('click', () => {
  monitoring = false;
  startBtn.disabled = false;
  stopBtn.disabled = true;
});

// Initial status
const initialStatus = monitor.getStatus().getValue();
statusContent.innerHTML = `
  <div class="status-item">
    <span class="label">Online:</span>
    <span class="value ${initialStatus.isOnline ? 'online' : 'offline'}">
      ${initialStatus.isOnline ? '✓ Online' : '✗ Offline'}
    </span>
  </div>
  <div class="status-item">
    <span class="label">Latency:</span>
    <span class="value">${initialStatus.latency}ms</span>
  </div>
  <div class="status-item">
    <span class="label">Last Checked:</span>
    <span class="value">${initialStatus.lastChecked.toLocaleTimeString()}</span>
  </div>
`;
