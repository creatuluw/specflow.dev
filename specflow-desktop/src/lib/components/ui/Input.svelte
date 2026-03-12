<script lang="ts">
	interface Props {
		value?: string;
		placeholder?: string;
		type?: 'text' | 'email' | 'password' | 'number' | 'search';
		disabled?: boolean;
		required?: boolean;
		label?: string;
		error?: string;
		hint?: string;
		className?: string;
		id?: string;
		name?: string;
		autofocus?: boolean;
		oninput?: (e: Event) => void;
		onblur?: (e: Event) => void;
		onfocus?: (e: Event) => void;
	}

	let {
		value = '',
		placeholder = '',
		type = 'text',
		disabled = false,
		required = false,
		label,
		error,
		hint,
		className = '',
		id,
		name,
		autofocus = false,
		oninput,
		onblur,
		onfocus,
	}: Props = $props();

	function handleInput(e: Event) {
		const target = e.target as HTMLInputElement;
		value = target.value;
		if (oninput) oninput(e);
	}

	function handleBlur(e: Event) {
		if (onblur) onblur(e);
	}

	function handleFocus(e: Event) {
		if (onfocus) onfocus(e);
	}
</script>

<div class="input-wrapper">
    {#if label}
        <label for={id || name} class="label">
            {label}
            {#if required}
                <span class="required">*</span>
            {/if}
        </label>
    {/if}

    <input
        bind:value
        {type}
        {placeholder}
        {disabled}
        {required}
        {id}
        {name}
        {autofocus}
        class="input {error ? 'input-error' : ''} {className}"
        oninput={handleInput}
        onblur={handleBlur}
        onfocus={handleFocus}
    />

    {#if hint && !error}
        <p class="hint">{hint}</p>
    {/if}

    {#if error}
        <p class="error-message">{error}</p>
    {/if}
</div>

<style>
    .input-wrapper {
        display: flex;
        flex-direction: column;
        gap: 6px;
        width: 100%;
    }

    .label {
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--text-secondary);
        display: flex;
        align-items: center;
        gap: 4px;
    }

    .label .required {
        color: var(--error);
    }

    .input {
        width: 100%;
        padding: 12px 16px;
        background: var(--glass-100);
        border: 1px solid var(--border-glass);
        border-radius: 8px;
        color: var(--text-primary);
        font-family: var(--font-sans);
        font-size: 0.875rem;
        transition: all 0.2s ease;
    }

    .input:focus {
        outline: none;
        border-color: var(--primary-400);
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
    }

    .input::placeholder {
        color: var(--text-muted);
    }

    .input:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        background: var(--glass-50);
    }

    .input-error {
        border-color: var(--error);
    }

    .input-error:focus {
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2);
    }

    .hint {
        font-size: 0.75rem;
        color: var(--text-muted);
        margin-top: 4px;
    }

    .error-message {
        font-size: 0.75rem;
        color: var(--error);
        margin-top: 4px;
    }
</style>
