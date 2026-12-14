import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import '../Icon/Icon.js';
import { componentReset } from '../../styles/component-reset.js';
import { focusRing } from '../../styles/focus-ring.js';

type IconButtonVariant = 'filled' | 'tonal' | 'outlined' | 'ghost';
type IconButtonColor = 'accent' | 'gray' | 'danger';
type IconButtonSize = 'lg' | 'md' | 'sm';

@customElement('gv-icon-button')
export class IconButton extends LitElement {
	@property({ type: String }) icon = 'tree';
	@property({ type: String }) variant: IconButtonVariant = 'filled';
	@property({ type: String }) color: IconButtonColor = 'accent';
	@property({ type: String }) size: IconButtonSize = 'lg';
	@property({ type: Boolean, reflect: true }) disabled = false;
	@property({ type: String, attribute: 'aria-label' }) ariaLabel: string | null = null;

	static styles = [
		componentReset,
		focusRing,
		css`
			.icon-btn {
				box-shadow: var(--_drop, 0 0 #0000);
				display: inline-flex;
				align-items: center;
				justify-content: center;
				overflow: hidden;
				border-radius: var(--border-radius-8xl);
				border: none;
				cursor: pointer;
				transition:
					background 300ms ease-in-out,
					color 300ms ease-in-out,
					box-shadow 300ms ease-in-out,
					border-color 300ms ease-in-out;
			}

			.icon-btn--outlined {
				border: var(--border-width-base) solid transparent;
			}

			/* Sizes — font shorthand sets the font-size that drives Icon's 1em SVG sizing */
			.icon-btn--lg {
				padding: var(--soft-grid-12);
				font: var(--typography-single-line-base-base);
				letter-spacing: var(--typography-single-line-base-base-letter-spacing);
			}
			.icon-btn--md {
				padding: var(--soft-grid-8);
				font: var(--typography-single-line-subtle-emphasis);
				letter-spacing: var(--typography-single-line-subtle-emphasis-letter-spacing);
			}
			.icon-btn--sm {
				padding: var(--soft-grid-4);
				font: var(--typography-single-line-label-base);
				letter-spacing: var(--typography-single-line-label-base-letter-spacing);
			}

			/* Icon box: a fixed square per size (Figma 24/20/16) with the 1em glyph centred inside it */
			.icon-btn--lg gv-icon {
				inline-size: var(--soft-grid-24);
				block-size: var(--soft-grid-24);
			}
			.icon-btn--md gv-icon {
				inline-size: var(--soft-grid-20);
				block-size: var(--soft-grid-20);
			}
			.icon-btn--sm gv-icon {
				inline-size: var(--soft-grid-16);
				block-size: var(--soft-grid-16);
			}

			/* Outlined: the border sits inside the Figma box (an inside stroke), so every padding gives
			 * back the border width to keep outlined the same size as the other variants. */
			.icon-btn--outlined.icon-btn--lg {
				padding: calc(var(--soft-grid-12) - var(--border-width-base));
			}
			.icon-btn--outlined.icon-btn--md {
				padding: calc(var(--soft-grid-8) - var(--border-width-base));
			}
			.icon-btn--outlined.icon-btn--sm {
				padding: calc(var(--soft-grid-4) - var(--border-width-base));
			}

			/* ---- Filled: Summit surface with its drop shadow ---- */
			.icon-btn--filled.icon-btn--accent {
				background: var(--semantic-color-surface-accent-summit);
				color: var(--semantic-color-text-on-accent-summit-base);
				--_drop: var(--drop-shadow-under-accent-summit);
			}
			.icon-btn--filled.icon-btn--accent:not(:disabled):hover {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
			}
			.icon-btn--filled.icon-btn--accent:not(:disabled):active {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
				--_drop: 0 0 #0000;
			}

			.icon-btn--filled.icon-btn--gray {
				background: var(--semantic-color-surface-gray-summit);
				color: var(--semantic-color-text-on-gray-summit-base);
				--_drop: var(--drop-shadow-under-gray-summit);
			}
			.icon-btn--filled.icon-btn--gray:not(:disabled):hover {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
			}
			.icon-btn--filled.icon-btn--gray:not(:disabled):active {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
				--_drop: 0 0 #0000;
			}

			.icon-btn--filled.icon-btn--danger {
				background: var(--semantic-color-surface-danger-summit);
				color: var(--semantic-color-text-on-danger-summit-base);
				--_drop: var(--drop-shadow-under-danger-summit);
			}
			.icon-btn--filled.icon-btn--danger:not(:disabled):hover {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
			}
			.icon-btn--filled.icon-btn--danger:not(:disabled):active {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
				--_drop: 0 0 #0000;
			}

			/* ---- Tonal: Terrace surface with its drop shadow ---- */
			.icon-btn--tonal.icon-btn--accent {
				background: var(--semantic-color-surface-accent-terrace);
				color: var(--semantic-color-text-on-accent-terrace-base);
				--_drop: var(--drop-shadow-under-accent-terrace);
			}
			.icon-btn--tonal.icon-btn--accent:not(:disabled):hover {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
			}
			.icon-btn--tonal.icon-btn--accent:not(:disabled):active {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
				--_drop: 0 0 #0000;
			}

			.icon-btn--tonal.icon-btn--gray {
				background: var(--semantic-color-surface-gray-terrace);
				color: var(--semantic-color-text-on-gray-terrace-base);
				--_drop: var(--drop-shadow-under-gray-terrace);
			}
			.icon-btn--tonal.icon-btn--gray:not(:disabled):hover {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
			}
			.icon-btn--tonal.icon-btn--gray:not(:disabled):active {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
				--_drop: 0 0 #0000;
			}

			.icon-btn--tonal.icon-btn--danger {
				background: var(--semantic-color-surface-danger-terrace);
				color: var(--semantic-color-text-on-danger-terrace-base);
				--_drop: var(--drop-shadow-under-danger-terrace);
			}
			.icon-btn--tonal.icon-btn--danger:not(:disabled):hover {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
			}
			.icon-btn--tonal.icon-btn--danger:not(:disabled):active {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
				--_drop: 0 0 #0000;
			}

			/* ---- Outlined: a hidden Terrace, framed by the border-around it ---- */
			.icon-btn--outlined.icon-btn--accent {
				background: transparent;
				border-color: var(--semantic-color-border-around-accent-terrace);
				color: var(--semantic-color-text-on-accent-terrace-base);
			}
			.icon-btn--outlined.icon-btn--accent:not(:disabled):hover {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
				border-color: var(--semantic-color-border-around-accent-aurora);
				--_drop: var(--drop-shadow-under-accent-terrace);
			}
			.icon-btn--outlined.icon-btn--accent:not(:disabled):active {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
				border-color: var(--semantic-color-border-around-accent-aurora);
				--_drop: 0 0 #0000;
			}

			.icon-btn--outlined.icon-btn--gray {
				background: transparent;
				border-color: var(--semantic-color-border-around-gray-terrace);
				color: var(--semantic-color-text-on-gray-terrace-base);
			}
			.icon-btn--outlined.icon-btn--gray:not(:disabled):hover {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
				border-color: var(--semantic-color-border-around-gray-aurora);
				--_drop: var(--drop-shadow-under-gray-terrace);
			}
			.icon-btn--outlined.icon-btn--gray:not(:disabled):active {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
				border-color: var(--semantic-color-border-around-gray-aurora);
				--_drop: 0 0 #0000;
			}

			.icon-btn--outlined.icon-btn--danger {
				background: transparent;
				border-color: var(--semantic-color-border-around-danger-terrace);
				color: var(--semantic-color-text-on-danger-terrace-base);
			}
			.icon-btn--outlined.icon-btn--danger:not(:disabled):hover {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
				border-color: var(--semantic-color-border-around-danger-aurora);
				--_drop: var(--drop-shadow-under-danger-terrace);
			}
			.icon-btn--outlined.icon-btn--danger:not(:disabled):active {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
				border-color: var(--semantic-color-border-around-danger-aurora);
				--_drop: 0 0 #0000;
			}

			/* ---- Ghost: a hidden Terrace, without a border ---- */
			.icon-btn--ghost.icon-btn--accent {
				background: transparent;
				color: var(--semantic-color-text-on-accent-terrace-base);
			}
			.icon-btn--ghost.icon-btn--accent:not(:disabled):hover {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
				--_drop: var(--drop-shadow-under-accent-terrace);
			}
			.icon-btn--ghost.icon-btn--accent:not(:disabled):active {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
				--_drop: 0 0 #0000;
			}

			.icon-btn--ghost.icon-btn--gray {
				background: transparent;
				color: var(--semantic-color-text-on-gray-terrace-base);
			}
			.icon-btn--ghost.icon-btn--gray:not(:disabled):hover {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
				--_drop: var(--drop-shadow-under-gray-terrace);
			}
			.icon-btn--ghost.icon-btn--gray:not(:disabled):active {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
				--_drop: 0 0 #0000;
			}

			.icon-btn--ghost.icon-btn--danger {
				background: transparent;
				color: var(--semantic-color-text-on-danger-terrace-base);
			}
			.icon-btn--ghost.icon-btn--danger:not(:disabled):hover {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
				--_drop: var(--drop-shadow-under-danger-terrace);
			}
			.icon-btn--ghost.icon-btn--danger:not(:disabled):active {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
				--_drop: 0 0 #0000;
			}

			/* ---- Filled icon on hover and press (cross-shadow via inheriting custom properties) ---- */
			.icon-btn:not(:disabled):hover gv-icon,
			.icon-btn:not(:disabled):active gv-icon {
				--gv-icon-regular-display: none;
				--gv-icon-fill-display: inline-flex;
			}

			/* ---- Disabled: the resting look at half opacity, without a drop shadow ---- */
			.icon-btn:disabled {
				opacity: 0.5;
				--_drop: 0 0 #0000;
			}
			/* gv-icon fills itself on its own :hover; from this outer scope the regular weight wins. */
			.icon-btn:disabled gv-icon {
				--gv-icon-regular-display: inline-flex;
				--gv-icon-fill-display: none;
			}
			.icon-btn:disabled:hover {
				cursor: not-allowed;
			}
		`
	];

	render() {
		return html`
			<button
				class=${classMap({
					'icon-btn': true,
					'gv-focusable': true,
					[`icon-btn--${this.variant}`]: true,
					[`icon-btn--${this.color}`]: true,
					[`icon-btn--${this.size}`]: true
				})}
				?disabled=${this.disabled}
				aria-disabled=${this.disabled}
				aria-label=${this.ariaLabel ?? nothing}
			>
				<gv-icon name=${this.icon} fill-in-hover></gv-icon>
			</button>
		`;
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'gv-icon-button': IconButton;
	}
}
