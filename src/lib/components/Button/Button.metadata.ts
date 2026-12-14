import type { ComponentMetadata } from '../metadata.js';

export const ButtonMetadata = {
	component: {
		name: 'Button',
		category: 'atoms',
		description:
			'Primary interactive element for triggering actions. Supports visual hierarchy through style and color variants, optional leading icon, and three sizes.',
		type: 'interactive',
		path: 'src/lib/components/Button/Button.ts',
		version: '1.3.0',
		created: '2026/03/08',
		modified: '2026/12/13'
	},
	phosphor: {
		prop: 'icon',
		default: null,
		fixed: []
	},

	usage: {
		useCases: [
			'primary-call-to-action',
			'secondary-action',
			'cancel-or-dismiss',
			'form-submission',
			'inline-action-in-card-or-modal',
			'toolbar-text-action'
		],

		requiredProps: ['text'],

		commonPatterns: [
			{
				name: 'slotted-text',
				description:
					'Pass the text as content; it names the button and is in the server HTML. The text prop is the fallback when the slot is empty.',
				composition: '<gv-button variant="filled">Save changes</gv-button>'
			},
			{
				name: 'page-level-cta',
				description: 'Primary action on a landing section or hero — highest visual prominence',
				composition: `<gv-button text="Get Started" variant="filled" color="accent" size="lg"></gv-button>`
			},
			{
				name: 'form-submit',
				description: 'Confirm or submit action in a form, matched to input height with md size',
				composition: `<gv-button text="Save changes" variant="filled" color="accent" size="md"></gv-button>`
			},
			{
				name: 'primary-action',
				description: 'Alternative action paired alongside a primary filled button',
				composition: `<gv-button text="Learn more" variant="tonal" color="accent" size="md"></gv-button>`
			},
			{
				name: 'secondary-button',
				description: 'Low-prominence dismiss or cancel action — should not compete visually',
				composition: `<gv-button text="Cancel" variant="outlined" color="gray" size="md"></gv-button>`
			},
			{
				name: 'tertiary-action',
				description: 'Tertiary or contextual action with minimal visual weight',
				composition: `<gv-button text="View details" variant="ghost" color="gray" size="sm"></gv-button>`
			},
			{
				name: 'destructive-action',
				description:
					'Confirms a destructive or irreversible action (delete, remove, revoke), usually beside a gray cancel button',
				composition: `<gv-button text="Delete project" variant="filled" color="danger" size="md"></gv-button>`
			}
		],

		antiPatterns: [
			{
				scenario: 'Multiple filled buttons competing in the same section',
				reason: 'Filled is the highest-prominence style — having two creates hierarchy confusion',
				alternative: 'Use one filled for the primary action; use tonal or outlined for others'
			},
			{
				scenario: 'Using Button for page navigation',
				reason: 'Buttons trigger actions; links navigate to new pages or routes',
				alternative: 'Use an anchor tag or a Link component styled as a button'
			},
			{
				scenario: 'Long or multi-clause text labels',
				reason: 'Buttons should be concise and scannable',
				alternative: 'Use short action verbs — ideally 1–4 words (e.g. "Save", "Get started")'
			},
			{
				scenario: 'Using ghost style for a primary action',
				reason: 'Ghost buttons have minimal affordance and can be missed by users',
				alternative:
					'Reserve ghost for tertiary or in-context utility actions; use filled or tonal for primary'
			},
			{
				scenario: 'Using the danger color for emphasis on a non-destructive action',
				reason:
					'Danger signals an irreversible consequence; using it for emphasis dilutes the warning',
				alternative: 'Use accent for emphasis; reserve danger for delete, remove or revoke actions'
			}
		]
	},

	composition: {
		slots: [
			{
				name: '',
				description: 'The button text. Text and phrasing content only, never a form control.',
				fallback: 'text'
			}
		],
		nestedComponents: [{ name: 'Icon', source: '../Icon/Icon.js' }],
		commonPartners: ['IconButton', 'Input', 'Modal', 'Card', 'Form'],
		parentConstraints: null
	},

	behavior: {
		states: ['DEFAULT', 'hover', 'active', 'disabled'],

		interactions: {
			click: 'Triggers onclick handler',
			hover:
				'Background transitions to the aurora surface and the icon switches to its filled variant. Filled keeps its summit drop shadow and tonal its terrace one; outlined and ghost gain the terrace drop shadow, and outlined takes the aurora border',
			active: 'Background stays at the aurora surface with the filled icon; drop shadow removed',
			focus:
				"Grove focus ring on :focus-visible: the surrounding surface's --gv-focus-ring, else the Ground ring; a system-colour outline under forced colours",
			disabled:
				'Resting appearance at 50% opacity without a drop shadow; cursor changes to not-allowed; pointer events blocked'
		}
	},

	variants: {
		style: {
			options: ['filled', 'tonal', 'outlined', 'ghost'],
			default: 'filled',
			purpose: {
				filled: 'Highest visual prominence with elevation shadow. Main CTA in a section.',
				tonal:
					'Medium prominence on a terrace surface. Secondary action that still needs visual weight.',
				outlined:
					'Low prominence: a hidden Terrace with its border-around. Alternative or cancel actions.',
				ghost:
					'Minimal visual weight: a hidden Terrace, no border or fill until hovered. Tertiary or in-context actions.'
			}
		},
		color: {
			options: ['accent', 'gray', 'danger'],
			default: 'accent',
			purpose: {
				accent:
					'Primary brand emphasis. Default when the action is the main thing a user should do.',
				gray: 'Neutral emphasis. Use when the action is utility or should not compete with an accent action nearby.',
				danger:
					'Destructive or irreversible actions (delete, remove, revoke). Pair with a gray cancel action; never use for emphasis alone.'
			}
		},
		size: {
			options: ['lg', 'md', 'sm'],
			default: 'md',
			purpose: {
				lg: 'Standalone or page-level primary actions with generous tap target.',
				md: 'Default for most contexts: forms, cards, modals, and grouped action rows.',
				sm: 'Compact UI such as table rows or inline controls where space is constrained.'
			}
		}
	},

	accessibility: {
		role: 'button',
		keyboardSupport: 'Native browser support — Space/Enter to activate',
		screenReader: 'Announces button role with visible text content as the accessible name',
		focusManagement:
			'Focus is native to the internal element, which draws the Grove focus ring on :focus-visible (the focusRing fragment). The ring comes from the surrounding surface (a .gv-surface-* class or --gv-focus-ring), else --ring-on-ground; under forced colours a system-colour outline shows instead. Do not suppress it.',
		wcag: 'AA',
		notes: [
			'The host app must register the glyph it renders: see the phosphor field for the default and fixed glyphs, plus any it names through the icon attribute.',
			'text prop is the accessible name — keep it descriptive and action-oriented',
			'Disabled state uses the HTML disabled attribute; pointer events are blocked natively',
			'Honours prefers-reduced-motion: reduce — every state change lands instantly with the same end state (componentReset).'
		]
	},

	aiHints: {
		priority: 'high',
		keywords: [
			'button',
			'cta',
			'submit',
			'action',
			'click',
			'trigger',
			'call-to-action',
			'destructive',
			'delete'
		],
		context:
			'Use for any user-initiated action. Choose style and color based on visual hierarchy: filled accent for primary, tonal for secondary, outlined/ghost for tertiary, danger only for destructive actions. Add icon for reinforcement, never as the sole label.'
	}
} satisfies ComponentMetadata;
