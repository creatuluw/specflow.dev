<script lang="ts">
    /**
     * Icon Component
     * Uses Iconify for scalable vector icons
     *
     * Usage:
     * <Icon icon="mdi:plus" />
     * <Icon icon="mdi:check" size="lg" />
     */

    type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

    interface Props {
        icon: string;
        size?: IconSize;
        class?: string;
        color?: string;
        inline?: boolean;
    }

    let {
        icon,
        size = 'md',
        class: className = '',
        color,
        inline = false,
    }: Props = $props();

    const sizeClasses: Record<IconSize, string> = {
        xs: 'text-xs',
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg',
        xl: 'text-xl'
    };

    const sizeValues: Record<IconSize, number> = {
        xs: 12,
        sm: 16,
        md: 20,
        lg: 24,
        xl: 32
    };
</script>

<span
    class="iconify {sizeClasses[size]} {className}"
    data-icon={icon}
    style={color ? `color: ${color};` : ''}
    data-width={sizeValues[size]}
    data-height={sizeValues[size]}
    data-inline={inline ? 'true' : 'false'}
></span>

<style>
    .iconify {
        display: inline-block;
        vertical-align: middle;
        line-height: 1;
    }
</style>
