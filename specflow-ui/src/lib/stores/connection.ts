import { writable, derived, get } from "svelte/store";

/**
 * Connection status types
 */
export type ConnectionStatus = "connected" | "disconnected" | "error";

/**
 * Connection state interface
 */
export interface ConnectionState {
  status: ConnectionStatus;
  serverUrl: string;
  lastCheck: Date;
  error?: string;
  version?: string;
  agents?: string[];
}

/**
 * Connection health check response
 */
export interface HealthCheckResponse {
  status: "healthy" | "unhealthy";
  version: string;
  uptime: number;
  agents: string[];
}

/**
 * Create connection store
 */
function createConnectionStore() {
  const { subscribe, update, set } = writable<ConnectionState>({
    status: "disconnected",
    serverUrl: "http://localhost:11434",
    lastCheck: new Date(),
    error: undefined,
  });

  return {
    subscribe,

    /**
     * Get current connection state
     */
    getState: () => get({ subscribe }),

    /**
     * Update connection status
     */
    updateStatus: (status: ConnectionStatus) => {
      update((state) => ({
        ...state,
        status,
        lastCheck: new Date(),
        error: status === "error" ? "Connection error" : undefined,
      }));
    },

    /**
     * Set server URL
     */
    setServerUrl: (url: string) => {
      update((state) => ({
        ...state,
        serverUrl: url,
      }));
    },

    /**
     * Handle successful health check
     */
    handleHealthCheck: (response: HealthCheckResponse) => {
      update((state) => ({
        ...state,
        status: "connected",
        lastCheck: new Date(),
        version: response.version,
        agents: response.agents,
        error: undefined,
      }));
    },

    /**
     * Handle connection error
     */
    handleError: (error: string) => {
      update((state) => ({
        ...state,
        status: "error",
        lastCheck: new Date(),
        error,
      }));
    },

    /**
     * Reset to disconnected state
     */
    reset: () => {
      set({
        status: "disconnected",
        serverUrl: "http://localhost:11434",
        lastCheck: new Date(),
        error: undefined,
      });
    },
  };
}

/**
 * Export connection store instance
 */
export const connection = createConnectionStore();

/**
 * Derived store for connection status
 */
export const connectionStatus = derived(
  [connection],
  ([$connection]) => $connection.status,
);

/**
 * Derived store for connection health (boolean)
 */
export const isConnected = derived(
  [connection],
  ([$connection]) => $connection.status === "connected",
);

/**
 * Derived store for hasError (boolean)
 */
export const hasError = derived(
  [connection],
  ([$connection]) => $connection.status === "error",
);

/**
 * Derived store for last check formatted time
 */
export const lastCheckFormatted = derived(
  [connection],
  ([$connection]) => $connection.lastCheck.toLocaleTimeString(),
);

/**
 * Derived store for connection info summary
 */
export const connectionInfo = derived(
  [connection],
  ([$connection]) => ({
    status: $connection.status,
    serverUrl: $connection.serverUrl,
    lastCheck: $connection.lastCheck,
    version: $connection.version,
    agentCount: $connection.agents?.length || 0,
  }),
);
