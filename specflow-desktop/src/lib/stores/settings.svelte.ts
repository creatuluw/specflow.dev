/**
 * SpecFlow Desktop - Settings Store
 * Manages LLM provider configuration and application settings
 * Uses Svelte 5 runes for reactive state management
 */

import type { AppSettings, LLMProviderConfig } from '$lib/types/spec';

/**
 * Default settings
 */
const DEFAULT_SETTINGS: AppSettings = {
	activeProvider: 'openai',
	providers: [],
	projectPath: '',
	autoSaveInterval: 5000, // 5 seconds
	autoSaveEnabled: true,
	theme: 'dark',
	language: 'en',
};

/**
 * Reactive settings state
 */
export const settings = $state<AppSettings>({
	...DEFAULT_SETTINGS,
});

/**
 * Initialize settings from localStorage or defaults
 */
export function initializeSettings() {
	try {
		const stored = localStorage.getItem('specflow_settings');
		if (stored) {
			const parsed = JSON.parse(stored) as AppSettings;
			Object.assign(settings, parsed);
		}
	} catch (error) {
		console.warn('Failed to load settings from localStorage:', error);
	}
}

/**
 * Save settings to localStorage
 */
export function saveSettings() {
	try {
		localStorage.setItem('specflow_settings', JSON.stringify(settings));
		return true;
	} catch (error) {
		console.error('Failed to save settings:', error);
		return false;
	}
}

/**
 * Add a new LLM provider configuration
 */
export function addProvider(config: LLMProviderConfig) {
	const existing = settings.providers.findIndex((p) => p.name === config.name);
	if (existing >= 0) {
		settings.providers[existing] = config;
	} else {
		settings.providers.push(config);
	}
	if (config.isActive) {
		settings.activeProvider = config.name;
	}
	saveSettings();
}

/**
 * Remove a provider configuration
 */
export function removeProvider(providerName: string) {
	settings.providers = settings.providers.filter((p) => p.name !== providerName);
	if (settings.activeProvider === providerName && settings.providers.length > 0) {
		settings.activeProvider = settings.providers[0].name;
	}
	saveSettings();
}

/**
 * Update provider configuration
 */
export function updateProvider(providerName: string, updates: Partial<LLMProviderConfig>) {
	const provider = settings.providers.find((p) => p.name === providerName);
	if (provider) {
		Object.assign(provider, updates);
		saveSettings();
	}
}

/**
 * Set active provider
 */
export function setActiveProvider(providerName: string) {
	const provider = settings.providers.find((p) => p.name === providerName);
	if (provider) {
		settings.activeProvider = providerName;
		// Update isActive flags
		settings.providers.forEach((p) => {
			p.isActive = p.name === providerName;
		});
		saveSettings();
	}
}

/**
 * Get active provider configuration
 */
export function getActiveProvider(): LLMProviderConfig | undefined {
	return settings.providers.find((p) => p.name === settings.activeProvider);
}

/**
 * Get provider by name
 */
export function getProvider(name: string): LLMProviderConfig | undefined {
	return settings.providers.find((p) => p.name === name);
}

/**
 * Check if any providers are configured
 */
export function hasProviders(): boolean {
	return settings.providers.length > 0;
}

/**
 * Reset settings to defaults
 */
export function resetSettings() {
	Object.assign(settings, DEFAULT_SETTINGS);
	saveSettings();
}

/**
 * Update project path
 */
export function setProjectPath(path: string) {
	settings.projectPath = path;
	saveSettings();
}

/**
 * Toggle auto-save
 */
export function toggleAutoSave(enabled: boolean) {
	settings.autoSaveEnabled = enabled;
	saveSettings();
}

/**
 * Update auto-save interval
 */
export function setAutoSaveInterval(interval: number) {
	settings.autoSaveInterval = interval;
	saveSettings();
}

/**
 * Set theme preference
 */
export function setTheme(theme: 'dark' | 'light' | 'system') {
	settings.theme = theme;
	if (theme === 'dark') {
		document.documentElement.classList.add('dark');
	} else if (theme === 'light') {
		document.documentElement.classList.remove('dark');
	}
	saveSettings();
}

/**
 * Export settings as JSON
 */
export function exportSettings(): string {
	return JSON.stringify(settings, null, 2);
}

/**
 * Import settings from JSON
 */
export function importSettings(json: string): boolean {
	try {
		const imported = JSON.parse(json) as AppSettings;
		Object.assign(settings, imported);
		saveSettings();
		return true;
	} catch (error) {
		console.error('Failed to import settings:', error);
		return false;
	}
}
