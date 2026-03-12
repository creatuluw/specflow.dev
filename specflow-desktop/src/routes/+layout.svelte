<script lang="ts">
    import "../app.css";
</script>

<!-- Header Navigation - Matching Design System -->
<header class="fixed top-0 left-0 right-0 z-50 border-t border-b border-zinc-200" style="background-color: #F3F3F3;">
    <nav class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <!-- Logo -->
        <a href="/" class="flex items-center gap-2">
            <div class="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
                <span class="iconify text-white text-lg" data-icon="mdi:code-tags"></span>
            </div>
            <span class="font-semibold tracking-tight">specflow</span>
        </a>

        <!-- Nav Links -->
        <div class="hidden md:flex items-center gap-8">
            <a
                href="/"
                class="text-sm text-zinc-900 font-medium"
            >
                Dashboard
            </a>
            <a
                href="/create"
                class="text-sm text-zinc-500 hover:text-zinc-900 transition-colors duration-200"
            >
                Specs
            </a>
            <a
                href="/settings"
                class="text-sm text-zinc-500 hover:text-zinc-900 transition-colors duration-200"
            >
                Settings
            </a>
        </div>

        <!-- Mobile Menu -->
        <button class="md:hidden p-2 hover:bg-zinc-50 rounded-lg transition-colors">
            <span class="iconify text-xl" data-icon="mdi:menu"></span>
        </button>
    </nav>
</header>

<!-- Main Content Area -->
<main class="pt-16 min-h-screen bg-zinc-50">
    <slot />
</main>
