import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import '../Icon/Icon.js';
import { componentReset } from '../../styles/component-reset.js';
import { focusRing } from '../../styles/focus-ring.js';
import { SlotContent } from '../../utils/slot-content.js';

type ButtonVariant = 'filled' | 'tonal' | 'outlined' | 'ghost';
type ButtonColor = 'accent' | 'gray' | 'danger';
type ButtonSize = 'lg' | 'md' | 'sm';
type ButtonType = 'button' | 'submit' | 'reset';

/**
 * @slot - The button text. Falls back to `text` when empty.
 */
@customElement('gv-button')
export class Button extends LitElement {
	private readonly _slots = new SlotContent(this, ['']);

	@property({ type: String }) text = '';
	@property({ type: String }) variant: ButtonVariant = 'filled';
	@property({ type: String }) color: ButtonColor = 'accent';
	@property({ type: String }) size: ButtonSize = 'md';
	@property({ type: String }) icon?: string;
	@property({ type: String }) type: ButtonType = 'button';
	@property({ type: Boolean, reflect: true }) disabled = false;
	@property({ type: String, attribute: 'aria-label' }) ariaLabel: string | null = null;

	static styles = [
		componentReset,
		focusRing,
		css`
			.btn {
				box-shadow: var(--_drop, 0 0 #0000);
				display: inline-flex;
				align-items: center;
				justify-content: center;
				overflow: hidden;
				border-radius: var(--border-radius-8xl);
				border: none;
				cursor: pointer;
				white-space: nowrap;
				letter-spacing: var(--letter-spacing-base);
				text-decoration: none;
				transition:
					background 300ms ease-in-out,
					color 300ms ease-in-out,
					box-shadow 300ms ease-in-out,
					border-color 300ms ease-in-out;
			}

			.btn--outlined {
				border: var(--border-width-base) solid transparent;
			}

			/* Sizes */
			.btn--lg {
				gap: var(--soft-grid-8);
				padding: var(--soft-grid-12) var(--soft-grid-20);
				font: var(--typography-single-line-base-base);
				letter-spacing: var(--typography-single-line-base-base-letter-spacing);
			}
			.btn--lg.btn--has-icon {
				padding-inline-start: var(--soft-grid-16);
			}

			.btn--md {
				gap: var(--soft-grid-6);
				padding: var(--soft-grid-8) var(--soft-grid-16);
				font: var(--typography-single-line-subtle-emphasis);
				letter-spacing: var(--typography-single-line-subtle-emphasis-letter-spacing);
			}
			.btn--md.btn--has-icon {
				padding-inline-start: var(--soft-grid-12);
			}

			.btn--sm {
				gap: var(--soft-grid-4);
				padding: var(--soft-grid-4) var(--soft-grid-12);
				font: var(--typography-single-line-label-base);
				letter-spacing: var(--typography-single-line-label-base-letter-spacing);
			}
			.btn--sm.btn--has-icon {
				padding-inline-start: var(--soft-grid-8);
			}

			/* Icon box: a fixed square per size (Figma 24/20/16) with the 1em glyph centred inside it */
			.btn--lg gv-icon {
				inline-size: var(--soft-grid-24);
				block-size: var(--soft-grid-24);
			}
			.btn--md gv-icon {
				inline-size: var(--soft-grid-20);
				block-size: var(--soft-grid-20);
			}
			.btn--sm gv-icon {
				inline-size: var(--soft-grid-16);
				block-size: var(--soft-grid-16);
			}

			/* Outlined: the border sits inside the Figma box (an inside stroke), so every padding gives
			 * back the border width to keep outlined the same size as the other variants. */
			.btn--outlined.btn--lg {
				padding: calc(var(--soft-grid-12) - var(--border-width-base))
					calc(var(--soft-grid-20) - var(--border-width-base));
			}
			.btn--outlined.btn--lg.btn--has-icon {
				padding-inline-start: calc(var(--soft-grid-16) - var(--border-width-base));
			}
			.btn--outlined.btn--md {
				padding: calc(var(--soft-grid-8) - var(--border-width-base))
					calc(var(--soft-grid-16) - var(--border-width-base));
			}
			.btn--outlined.btn--md.btn--has-icon {
				padding-inline-start: calc(var(--soft-grid-12) - var(--border-width-base));
			}
			.btn--outlined.btn--sm {
				padding: calc(var(--soft-grid-4) - var(--border-width-base))
					calc(var(--soft-grid-12) - var(--border-width-base));
			}
			.btn--outlined.btn--sm.btn--has-icon {
				padding-inline-start: calc(var(--soft-grid-8) - var(--border-width-base));
			}

			/*
			 * Colors. Outlined and ghost are a hidden Terrace: their text and border come from that
			 * surface (border-around terrace = the Terrace text colour). Hover and active turn every
			 * variant into Aurora; outlined then takes the Aurora border. Filled keeps its summit drop
			 * shadow on hover; the others show the terrace drop shadow on hover. Active drops it.
			 */

			/* ---- accent ---- */
			.btn--filled.btn--accent {
				background: var(--semantic-color-surface-accent-summit);
				color: var(--semantic-color-text-on-accent-summit-base);
				--_drop: var(--drop-shadow-under-accent-summit);
			}
			.btn--filled.btn--accent:not(:disabled):hover {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
			}
			.btn--filled.btn--accent:not(:disabled):active {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
				--_drop: 0 0 #0000;
			}

			.btn--tonal.btn--accent {
				background: var(--semantic-color-surface-accent-terrace);
				color: var(--semantic-color-text-on-accent-terrace-base);
				--_drop: var(--drop-shadow-under-accent-terrace);
			}
			.btn--tonal.btn--accent:not(:disabled):hover {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
			}
			.btn--tonal.btn--accent:not(:disabled):active {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
				--_drop: 0 0 #0000;
			}

			.btn--outlined.btn--accent {
				background: transparent;
				border-color: var(--semantic-color-border-around-accent-terrace);
				color: var(--semantic-color-text-on-accent-terrace-base);
			}
			.btn--outlined.btn--accent:not(:disabled):hover {
				background: var(--semantic-color-surface-accent-aurora);
				border-color: var(--semantic-color-border-around-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
				--_drop: var(--drop-shadow-under-accent-terrace);
			}
			.btn--outlined.btn--accent:not(:disabled):active {
				background: var(--semantic-color-surface-accent-aurora);
				border-color: var(--semantic-color-border-around-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
				--_drop: 0 0 #0000;
			}

			.btn--ghost.btn--accent {
				background: transparent;
				color: var(--semantic-color-text-on-accent-terrace-base);
			}
			.btn--ghost.btn--accent:not(:disabled):hover {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
				--_drop: var(--drop-shadow-under-accent-terrace);
			}
			.btn--ghost.btn--accent:not(:disabled):active {
				background: var(--semantic-color-surface-accent-aurora);
				color: var(--semantic-color-text-on-accent-aurora-base);
				--_drop: 0 0 #0000;
			}

			/* ---- gray ---- */
			.btn--filled.btn--gray {
				background: var(--semantic-color-surface-gray-summit);
				color: var(--semantic-color-text-on-gray-summit-base);
				--_drop: var(--drop-shadow-under-gray-summit);
			}
			.btn--filled.btn--gray:not(:disabled):hover {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
			}
			.btn--filled.btn--gray:not(:disabled):active {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
				--_drop: 0 0 #0000;
			}

			.btn--tonal.btn--gray {
				background: var(--semantic-color-surface-gray-terrace);
				color: var(--semantic-color-text-on-gray-terrace-base);
				--_drop: var(--drop-shadow-under-gray-terrace);
			}
			.btn--tonal.btn--gray:not(:disabled):hover {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
			}
			.btn--tonal.btn--gray:not(:disabled):active {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
				--_drop: 0 0 #0000;
			}

			.btn--outlined.btn--gray {
				background: transparent;
				border-color: var(--semantic-color-border-around-gray-terrace);
				color: var(--semantic-color-text-on-gray-terrace-base);
			}
			.btn--outlined.btn--gray:not(:disabled):hover {
				background: var(--semantic-color-surface-gray-aurora);
				border-color: var(--semantic-color-border-around-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
				--_drop: var(--drop-shadow-under-gray-terrace);
			}
			.btn--outlined.btn--gray:not(:disabled):active {
				background: var(--semantic-color-surface-gray-aurora);
				border-color: var(--semantic-color-border-around-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
				--_drop: 0 0 #0000;
			}

			.btn--ghost.btn--gray {
				background: transparent;
				color: var(--semantic-color-text-on-gray-terrace-base);
			}
			.btn--ghost.btn--gray:not(:disabled):hover {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
				--_drop: var(--drop-shadow-under-gray-terrace);
			}
			.btn--ghost.btn--gray:not(:disabled):active {
				background: var(--semantic-color-surface-gray-aurora);
				color: var(--semantic-color-text-on-gray-aurora-base);
				--_drop: 0 0 #0000;
			}

			/* ---- danger ---- */
			.btn--filled.btn--danger {
				background: var(--semantic-color-surface-danger-summit);
				color: var(--semantic-color-text-on-danger-summit-base);
				--_drop: var(--drop-shadow-under-danger-summit);
			}
			.btn--filled.btn--danger:not(:disabled):hover {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
			}
			.btn--filled.btn--danger:not(:disabled):active {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
				--_drop: 0 0 #0000;
			}

			.btn--tonal.btn--danger {
				background: var(--semantic-color-surface-danger-terrace);
				color: var(--semantic-color-text-on-danger-terrace-base);
				--_drop: var(--drop-shadow-under-danger-terrace);
			}
			.btn--tonal.btn--danger:not(:disabled):hover {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
			}
			.btn--tonal.btn--danger:not(:disabled):active {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
				--_drop: 0 0 #0000;
			}

			.btn--outlined.btn--danger {
				background: transparent;
				border-color: var(--semantic-color-border-around-danger-terrace);
				color: var(--semantic-color-text-on-danger-terrace-base);
			}
			.btn--outlined.btn--danger:not(:disabled):hover {
				background: var(--semantic-color-surface-danger-aurora);
				border-color: var(--semantic-color-border-around-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
				--_drop: var(--drop-shadow-under-danger-terrace);
			}
			.btn--outlined.btn--danger:not(:disabled):active {
				background: var(--semantic-color-surface-danger-aurora);
				border-color: var(--semantic-color-border-around-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
				--_drop: 0 0 #0000;
			}

			.btn--ghost.btn--danger {
				background: transparent;
				color: var(--semantic-color-text-on-danger-terrace-base);
			}
			.btn--ghost.btn--danger:not(:disabled):hover {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
				--_drop: var(--drop-shadow-under-danger-terrace);
			}
			.btn--ghost.btn--danger:not(:disabled):active {
				background: var(--semantic-color-surface-danger-aurora);
				color: var(--semantic-color-text-on-danger-aurora-base);
				--_drop: 0 0 #0000;
			}

			/* ---- Filled icon on hover and press (cross-shadow via inheriting custom properties) ---- */
			.btn:not(:disabled):hover gv-icon,
			.btn:not(:disabled):active gv-icon {
				--gv-icon-regular-display: none;
				--gv-icon-fill-display: inline-flex;
			}

			/* ---- Disabled: the resting look at half opacity, without a drop shadow ---- */
			.btn:disabled {
				opacity: 0.5;
				--_drop: 0 0 #0000;
			}
			/* gv-icon fills itself on its own :hover; from this outer scope the regular weight wins. */
			.btn:disabled gv-icon {
				--gv-icon-regular-display: inline-flex;
				--gv-icon-fill-display: none;
			}
			.btn:disabled:hover {
				cursor: not-allowed;
			}
		`
	];

	render() {
		const hasIcon = Boolean(this.icon);
		return html`
			<button
				class=${classMap({
					btn: true,
					'gv-focusable': true,
					[`btn--${this.variant}`]: true,
					[`btn--${this.color}`]: true,
					[`btn--${this.size}`]: true,
					'btn--has-icon': hasIcon
				})}
				type=${this.type}
				?disabled=${this.disabled}
				aria-label=${this.ariaLabel ?? nothing}
			>
				${hasIcon ? html`<gv-icon name=${ifDefined(this.icon)} fill-in-hover></gv-icon>` : nothing}
				<slot></slot>${this._slots.has() ? nothing : this.text}
			</button>
		`;
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'gv-button': Button;
	}
}
