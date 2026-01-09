<script lang="ts">
    import "../app.css";
    import ConnectionStatus from "$lib/components/ConnectionStatus.svelte";
    import { connection } from "$lib/stores/connection";
    import { onMount } from "svelte";

    let { children } = $props();
    let darkMode = $state(false);

    // Load dark mode preference from localStorage
    onMount(() => {
        const savedDarkMode = localStorage.getItem("dark-mode");
        darkMode =
            savedDarkMode === "true" ||
            (!savedDarkMode &&
                window.matchMedia("(prefers-color-scheme: dark)").matches);
        updateDarkMode();
    });

    function toggleDarkMode() {
        darkMode = !darkMode;
        localStorage.setItem("dark-mode", darkMode.toString());
        updateDarkMode();
    }

    function updateDarkMode() {
        if (darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }
</script>

<svelte:head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta
        name="description"
        content="SpecFlow Manager - AI-Powered Spec-Driven Development"
    />
    <title>SpecFlow Manager</title>
</svelte:head>

<div
    class="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-200 font-inter antialiased tracking-tight flex flex-col"
>
    <!-- Header -->
    <header
        class="glass sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800"
    >
        <div class="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <!-- Logo and Title -->
                <div class="flex items-center gap-3">
                    <div class="flex-shrink-0">
                        <div
                            class="w-10 h-10 bg-gradient-to-tr from-slate-800 to-slate-700 dark:from-sky-500 dark:to-sky-600 rounded-lg flex items-center justify-center shadow-lg"
                        >
                            <span
                                class="text-white font-aspekta font-[650] text-xl"
                                >SF</span
                            >
                        </div>
                    </div>
                    <div>
                        <h1
                            class="text-xl font-aspekta font-[650] text-slate-900 dark:text-white leading-tight"
                        >
                            SpecFlow Manager
                        </h1>
                        <p
                            class="text-xs text-slate-500 dark:text-slate-400 leading-tight"
                        >
                            AI-Powered Development
                        </p>
                    </div>
                </div>

                <!-- Right side actions -->
                <div class="flex items-center gap-4">
                    <!-- Dark mode toggle -->
                    <button
                        type="button"
                        class="btn btn-sm btn-secondary"
                        onclick={toggleDarkMode}
                        aria-label="Toggle dark mode"
                    >
                        <span class="sr-only">Toggle dark mode</span>
                        <svg
                            class="w-4 h-4 shrink-0"
                            viewBox="0 0 16 16"
                            xmlns="http://www.w3.org/2000/svg"
                            class:hidden={darkMode}
                        >
                            <path
                                class="fill-slate-500 dark:fill-slate-400"
                                d="M8 13.5a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11Zm0 1.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm0-16A8 8 0 1 1 0 8a8 8 0 0 1 16 0Z"
                            ></path>
                        </svg>
                        <svg
                            class="w-4 h-4 shrink-0 hidden"
                            viewBox="0 0 16 16"
                            xmlns="http://www.w3.org/2000/svg"
                            class:block={darkMode}
                        >
                            <path
                                class="fill-slate-400"
                                d="M8 11.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Zm0 1.5a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-12A7 7 0 0 1 15 8a7 7 0 0 1-7 7V3Z"
                            ></path>
                        </svg>
                    </button>

                    <!-- Connection Status -->
                    <ConnectionStatus />
                </div>
            </div>
        </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 w-full custom-scrollbar overflow-y-auto">
        {@render children()}
    </main>

    <!-- Footer -->
    <footer
        class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-4"
    >
        <div class="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div
                class="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-600 dark:text-slate-400"
            >
                <p>&copy; 2026 SpecFlow Manager. All rights reserved.</p>
                <div class="flex items-center gap-4">
                    <a
                        href="/docs"
                        class="link hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-150 ease-in-out"
                    >
                        Documentation
                    </a>
                    <a
                        href="/support"
                        class="link hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-150 ease-in-out"
                    >
                        Support
                    </a>
                    <a
                        href="https://github.com"
                        class="link hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-150 ease-in-out"
                        aria-label="GitHub"
                    >
                        <svg
                            class="w-4 h-4"
                            viewBox="0 0 16 16"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                class="fill-current"
                                d="M8 0a8 8 0 0 0-8 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8a8 8 0 0 0-8-8Z"
                            ></path>
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    </footer>
</div>

<style>
    /* Ensure smooth transitions for all interactive elements */
    button,
    a,
    input,
    select,
    textarea {
        transition-duration: 150ms;
        transition-timing-function: ease-in-out;
    }

    /* Header backdrop effect */
    header {
        backdrop-filter: blur(8px);
        background-color: rgba(255, 255, 255, 0.95);
    }

    .dark header {
        background-color: rgba(15, 23, 42, 0.95);
    }

    /* Smooth scrolling for main content */
    main {
        scroll-behavior: smooth;
    }

    /* Focus states for accessibility */
    a:focus-visible,
    button:focus-visible {
        outline: 2px solid transparent;
        outline-offset: 2px;
        box-shadow:
            0 0 0 2px white,
            0 0 0 4px rgb(14 165 233);
    }

    .dark a:focus-visible,
    .dark button:focus-visible {
        box-shadow:
            0 0 0 2px rgb(15 23 42),
            0 0 0 4px rgb(14 165 233);
    }
</style>
