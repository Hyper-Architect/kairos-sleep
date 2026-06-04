import type { SensorReading } from "@/types/sleep";

/** Exact mmWave radar JSON payload schema — do not rename fields */
export interface SensorPayload {
  heart_rate: number;
  respiration: number;
  movement_index: number;
}

function parseSensorPayload(payload: SensorPayload): SensorReading {
  return {
    heartRate: payload.heart_rate,
    respiration: payload.respiration,
    movementIndex: payload.movement_index,
    timestamp: Date.now(),
  };
}

class SensorService {
  private pollingInterval = 2000;
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private subscribers: Set<(reading: SensorReading) => void> = new Set();
  private _isConnected = false;
  private _connectionMode: "mock" | "hardware" = "mock";

  // Stateful drift variables for realistic physiological simulation
  private _hr = 65;
  private _resp = 15;
  private _mov = 0.05;

  get isConnected(): boolean {
    return this._isConnected;
  }

  get connectionMode(): "mock" | "hardware" {
    return this._connectionMode;
  }

  private generateMockReading(): SensorReading {
    // Random walk for heart rate (55–85 bpm)
    this._hr = Math.min(85, Math.max(55, this._hr + (Math.random() - 0.5) * 2));
    // Slower drift for respiration (12–20 breaths/min)
    this._resp = Math.min(
      20,
      Math.max(12, this._resp + (Math.random() - 0.5) * 0.5),
    );
    // Occasional spike for movement during light sleep simulation
    const spike = Math.random() < 0.05 ? Math.random() * 0.6 : 0;
    this._mov = Math.min(
      1.0,
      Math.max(0, this._mov + (Math.random() - 0.52) * 0.04 + spike),
    );

    return {
      heartRate: Math.round(this._hr),
      respiration: Math.round(this._resp * 10) / 10,
      movementIndex: Math.round(this._mov * 1000) / 1000,
      timestamp: Date.now(),
    };
  }

  startPolling(onReading?: (r: SensorReading) => void): void {
    if (onReading) this.subscribers.add(onReading);
    if (this._isConnected) return;
    this._isConnected = true;
    this._connectionMode = "mock";
    this.intervalId = setInterval(() => {
      const reading = this.generateMockReading();
      for (const sub of this.subscribers) sub(reading);
    }, this.pollingInterval);
  }

  stopPolling(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this._isConnected = false;
    this.subscribers.clear();
  }

  /** STUB: Replace with real fetch/WebSocket for mmWave radar endpoint.
   *  Expects endpoint to return JSON matching SensorPayload schema. */
  async connectRealHardware(endpoint: string): Promise<void> {
    this.stopPolling();
    this._connectionMode = "hardware";
    this._isConnected = true;
    // Stub implementation — polling real endpoint at 2-second intervals
    this.intervalId = setInterval(async () => {
      try {
        const res = await fetch(endpoint);
        const payload = (await res.json()) as SensorPayload;
        const reading = parseSensorPayload(payload);
        for (const sub of this.subscribers) sub(reading);
      } catch {
        // Silently drop failed reads; UI should handle null state
      }
    }, this.pollingInterval);
  }
}

export const sensorService = new SensorService();
