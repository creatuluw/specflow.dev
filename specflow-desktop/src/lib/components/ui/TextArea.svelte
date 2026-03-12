<script lang="ts">
    interface Props {
        value?: string;
        placeholder?: string;
        label?: string;
        rows?: number;
        disabled?: boolean;
        error?: string;
        id?: string;
        required?: boolean;
        maxlength?: number;
        className?: string;
        oninput?: (e: Event) => void;
        onblur?: (e: FocusEvent) => void;
        onfocus?: (e: FocusEvent) => void;
    }

    let {
        value = '',
        placeholder = '',
        label = '',
        rows = 4,
        disabled = false,
        error = '',
        id,
        required = false,
        maxlength,
        className = '',
        oninput,
        onblur,
        onfocus,
    }: Props = $props();

    function handleInput(e: Event) {
        const target = e.target as HTMLTextAreaElement;
        value = target.value;
        if (oninput) oninput(e);
    }

    function handleBlur(e: FocusEvent) {
        if (onblur) onblur(e);
    }

    function handleFocus(e: FocusEvent) {
        if (onfocus) onfocus(e);
    }
</script>

<div class="textarea-wrapper">
    {#if label}
        <label for={id} class="label">
            {label}
            {#if required}
                <span class="required">*</span>
            {/if}
        </label>
    {/if}

    <textarea
        {id}
        bind:value
        {placeholder}
        {rows}
        {disabled}
        {required}
        {maxlength}
        class="input textarea {className}"
        class:error={!!error}
        class:disabled
        oninput={handleInput}
        onblur={handleBlur}
        onfocus={handleFocus}
        aria-invalid={!!error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
    ></textarea>

    {#if error}
        <p id={`${id}-error`} class="error-message" role="alert">
            {error}
        </p>
    {/if}

    {#if maxlength}
        <div class="character-count">
            {value?.length || 0}/{maxlength}
        </div>
    {/if}
</div>

<style>
    .textarea-wrapper {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 100%;
    }

    .label {
        display: block;
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--text-secondary);
        margin-bottom: 4px;
    }

    .label .required {
        color: var(--error);
        margin-left: 4px;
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
        resize: vertical;
    }

    .input:focus {
        outline: none;
        border-color: var(--primary-400);
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
    }

    .input::placeholder {
        color: var(--text-muted);
    }

    .input.error {
        border-color: var(--error);
    }

    .input.error:focus {
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2);
    }

    .input.disabled {
        opacity: 0.5;
        cursor: not-allowed;
        background: var(--glass-50);
    }

    .error-message {
        font-size: 0.75rem;
        color: var(--error);
        margin-top: 4px;
    }

    .character-count {
        font-size: 0.75rem;
        color: var(--text-muted);
        text-align: right;
        margin-top: 4px;
    }
</style>
