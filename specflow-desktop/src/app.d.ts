/// <reference types="@sveltejs/kit" />

declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			// Add any locals you need here
		}
		interface PageData {
			// Add any page data you need here
		}
		// interface PageState {}
		interface Platform {
			// Add any platform-specific types here
		}
	}
}

export {};
