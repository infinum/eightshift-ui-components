import { __ } from '@wordpress/i18n';
import { cva } from 'class-variance-authority';
import { highlightFocusedOption, moveMenuHighlight } from '../menu-highlight';
import clsx from 'clsx';
import { useAsyncList } from 'react-stately';
import { ComboBox, Group, Input, Label, ListBox, ListBoxItem } from 'react-aria-components';
import { useRef, type ReactNode } from 'react';

import { anchor, externalLink, file, formAlt, globe, layoutAlt } from '../../icons/internal';
import { Spinner } from '../../icons/spinner';
import { randomId } from '../../utilities';
import { InputClearButton } from '../input-field/input-clear-button';
import { BaseControl } from '../base-control/base-control';
import { suggestionPopoverWidth } from '../popover/styles';
import { ResizingPopover } from '../popover/resizing-popover';
import { SuggestionEmptyState } from '../popover/suggestion-empty-state';
import { RichLabel } from '../rich-label/rich-label';
import { OptionCheckmark } from '../option-checkmark';
import type { Prettify } from '../../utilities/types';
import { UrlOriginPreview } from '../input-field/url-origin-preview';
import { fieldSizes } from '../input-field/styles';

type InputSize = 'small' | 'medium' | 'default' | 'large';

type LinkInputValue = {
	url?: string;
	isAnchor: boolean;
};

type LinkSuggestionItem = {
	label: string;
	value: string;
	metadata?: {
		subtype?: string | null;
	};
};

type LinkInputProps = {
	/** Dim the current origin when unfocused. Defaults to true. */
	fadeCurrentOrigin?: boolean;
	/** Hide the matching origin until hover or focus. Defaults to the inline layout setting. */
	hideCurrentOrigin?: boolean;
	/** The current URL. Defaults to `''`. */
	url?: string;
	/** Function to run when the URL changes. */
	onChange?: (value: LinkInputValue) => void;
	/** Label to display. Defaults to `__('Link', 'eightshift-ui-components')`. */
	label?: ReactNode;
	/** Subtitle to display. */
	subtitle?: ReactNode;
	/** Help text to display below the input. */
	help?: ReactNode;
	/** Placeholder to show in the input field. Defaults to `__('Type to search or enter URL', 'eightshift-ui-components')`. */
	placeholder?: string;
	/** Actions to display to the right of the label. */
	actions?: ReactNode;
	/** Icon to display in the label. Defaults to `globe`. */
	icon?: ReactNode;
	/** Icon to display in the input's clear button. Defaults to `clear`. */
	removeIcon?: ReactNode;
	/** If `true`, the input is disabled. Defaults to `false`. */
	disabled?: boolean;
	/** A function that fetches suggestions based on the input value. */
	fetchSuggestions?: (searchTerm: string, signal?: AbortSignal) => Promise<LinkSuggestionItem[] | null | undefined> | LinkSuggestionItem[] | null | undefined;
	/** Classes to pass to the input field. */
	className?: string;
	/** The delay in milliseconds before the input value is considered final. */
	inputDebounceDelay?: number;
	/** Allows overriding the default icon for the suggestion type, e.g. when using CPTs. Should be in the format: `(type) => icon or React component`. */
	suggestionTypeIconOverride?: (type: string) => ReactNode;
	/** If `true`, the suggestion list will be shown when down arrow is pressed even the input is empty. */
	showSuggestionsWhenEmpty?: boolean;
	/** If `true`, keyboard shortcuts are shown in the suggestion list. */
	keyboardShortcuts?: boolean;
	/** Sets the size of the input field. Defaults to `'default'`. */
	size?: InputSize;
	/** If `true`, the component is displayed inline - icon/label/subtitle are on the left, the passed content is on the right. **Note:** not compatible with `actions`. */
	inline?: boolean;
	/** If `true`, the component is not rendered. */
	hidden?: boolean;
	/** Animate suggestion dropdown height changes. Defaults to `true`. */
	animateHeight?: boolean;
};

const inputClass = cva(['es:field-surface', 'es:focus-highlight', 'es:m-0 es:w-fill es:py-0 es:text-13! es:font-normal'], {
	variants: {
		size: fieldSizes,
		inline: { true: 'es:min-w-192', false: null },
		disabled: { false: null, true: 'es:field-disabled' },
		hasValue: { false: null, true: 'es:pe-36' },
	},
	defaultVariants: { disabled: false, inline: false, size: 'default', hasValue: false },
});

const getSuggestionIcon = (subtype: string) => {
	if (subtype.toLowerCase() === 'url') {
		return externalLink;
	}

	if (subtype.toLowerCase() === 'attachment') {
		return file;
	}

	if (subtype.toLowerCase() === 'category') {
		return layoutAlt;
	}

	if (subtype.toLowerCase() === 'internal') {
		return anchor;
	}

	if (subtype.toLowerCase() === 'eightshift-forms') {
		return formAlt;
	}

	return file;
};

/**
 * Component that allows URL selection, with a suggestionList of suggestions and type-to-search.
 *
 * @component
 * @param {LinkInputProps} props - Component props.
 *
 * @returns {JSX.Element} The LinkInput component.
 *
 * @example
 * <LinkInput
 * 	url={url}
 * 	onChange={setUrl}
 * />
 */
export const LinkInput = (props: Prettify<LinkInputProps>) => {
	const {
		url = '',
		onChange,
		label = __('Link', 'eightshift-ui-components'),
		subtitle,
		help,
		actions,
		inline,
		placeholder = __('Type to search or enter URL', 'eightshift-ui-components'),
		icon = globe,
		removeIcon,
		disabled = false,
		suggestionTypeIconOverride,
		showSuggestionsWhenEmpty,
		fetchSuggestions,
		className,
		keyboardShortcuts,
		size = 'default',
		hidden,
		animateHeight = true,
		fadeCurrentOrigin = true,
		hideCurrentOrigin = inline ?? false,
	} = props;

	const inputRef = useRef<HTMLInputElement>(null);
	const canShowSuggestions = fetchSuggestions !== undefined;

	const canSuggestFor = (query: string) =>
		(showSuggestionsWhenEmpty === true || query.trim().length >= 3) && !['/', '#', ':', 'mailto', 'tel', 'http', 'www'].some((prefix) => query.startsWith(prefix));
	const shouldShowSuggestions = canShowSuggestions && canSuggestFor(url);

	const suggestionList = useAsyncList<LinkSuggestionItem>({
		initialFilterText: url,
		async load({ signal, filterText = '' }) {
			if (disabled || !fetchSuggestions || !canSuggestFor(filterText)) {
				return {
					items: [],
				};
			}

			const items = await fetchSuggestions(filterText, signal);

			return {
				items: items ?? [],
			};
		},
	});

	if (hidden) {
		return null;
	}

	const canClear = !disabled && Boolean(url && onChange);
	const clear = () => {
		onChange?.({ url: undefined, isAnchor: false });
		suggestionList.setFilterText('');
	};
	let clearIcon = removeIcon;
	if (shouldShowSuggestions && suggestionList.isLoading) {
		clearIcon = <Spinner className='es:spinner-3! es:size-16!' />;
	}

	const urlClassName = clsx(inputClass({ disabled, size, inline, hasValue: canClear }), className);
	const noResults = shouldShowSuggestions && !suggestionList.isLoading && suggestionList.items.length === 0;

	return (
		<ComboBox<LinkSuggestionItem>
			items={suggestionList.items}
			inputValue={url}
			onInputChange={(value) => {
				onChange?.({ url: value, isAnchor: value.includes('#') });

				suggestionList.setFilterText(value);
			}}
			allowsCustomValue
			allowsEmptyCollection
			isDisabled={disabled}
			className='es:selection:bg-gray-200 es:selection:text-color-1200'
		>
			<BaseControl
				icon={icon}
				label={label}
				subtitle={subtitle}
				actions={actions}
				labelAs={Label}
				inline={inline}
				help={help}
			>
				<Group className='es:group es:relative'>
					<UrlOriginPreview
						value={url}
						enabled={fadeCurrentOrigin}
						hideOrigin={hideCurrentOrigin}
						className={urlClassName}
					>
						<Input
							ref={inputRef}
							placeholder={placeholder}
							className={urlClassName}
						/>
					</UrlOriginPreview>

					{canClear && (
						<InputClearButton
							inputRef={inputRef}
							onClear={clear}
							icon={clearIcon}
						/>
					)}
				</Group>
			</BaseControl>

			{canShowSuggestions && shouldShowSuggestions ? (
				<ResizingPopover
					animateHeight={animateHeight}
					contentClassName='es:max-h-[inherit] es:overflow-y-auto'
					aria-label={__('URL suggestions', 'eightshift-ui-components')}
					className={({ isEntering, isExiting }) =>
						clsx(
							'es:popover-surface es:font-sans',
							suggestionPopoverWidth,
							'es:w-(--trigger-width)',
							'es:motion-ease-spring-bouncy es:motion-duration-250',
							'es:placement-top:origin-bottom-left es:placement-bottom:origin-top-left',
							isEntering && 'es:motion-opacity-in-0 es:motion-scale-x-in-95 es:motion-scale-y-in-85',
							isEntering && 'es:placement-top:motion-translate-y-in-[0.5rem] es:placement-bottom:motion-translate-y-in-[-0.5rem]',
							isExiting && 'es:motion-opacity-out-0 es:motion-scale-x-out-95 es:motion-scale-y-out-85',
							isExiting && 'es:placement-top:motion-translate-y-out-[0.5rem] es:placement-bottom:motion-translate-y-out-[-0.5rem]',
							(suggestionList.isLoading || !shouldShowSuggestions) && 'es:invisible',
						)
					}
					offset={3}
					maxHeight={0.8 * (window.innerWidth ?? 1000)}
				>
					{noResults && <SuggestionEmptyState />}

					{suggestionList.items.length > 0 && !suggestionList.isLoading ? (
						<>
							<ListBox<LinkSuggestionItem> className='es:menu-track es:p-4 es:outline-hidden'>
								{(item) => {
									const title = item.label;
									const itemUrl = item.value;
									const subtype = item.metadata?.subtype ?? 'page';

									let typeIcon: ReactNode = getSuggestionIcon(subtype);

									if (suggestionTypeIconOverride) {
										const overrideIcon = suggestionTypeIconOverride(subtype);

										if (overrideIcon) {
											typeIcon = overrideIcon;
										}
									}

									return (
										<ListBoxItem
											id={item.value || randomId(8)}
											className={clsx(
												'es:flex es:min-h-32 es:items-center es:gap-6 es:rounded-[calc(var(--es-radius-12)-4px)] es:px-8 es:py-4 es:text-gray-1100',
												'es:inset-ring-0 es:focus-visible:inset-ring es:focus-visible:inset-ring-on-accent/35 es:any-focus:outline-hidden',
												'es:hover:text-on-accent es:focus-visible:text-on-accent',
											)}
											onHoverStart={(event) => moveMenuHighlight(event.target)}
											textValue={itemUrl}
										>
											{({ isSelected, isFocusVisible }) => (
												<>
													{isFocusVisible && (
														<span
															hidden
															ref={highlightFocusedOption}
														/>
													)}
													<RichLabel
														icon={typeIcon}
														label={title}
														subtitle={itemUrl.replace(location.origin, '').replace(/\/$/, '')}
														className='es:select-none'
														labelClassName='es:leading-16'
														subtitleClassName='es:leading-14'
														iconClassName='es:icon:size-18!'
														noColor
													/>
													<OptionCheckmark selected={isSelected} />
												</>
											)}
										</ListBoxItem>
									);
								}}
							</ListBox>

							{keyboardShortcuts ? (
								<div className='es:flex es:flex-wrap es:items-center es:justify-end-safe es:gap-x-16 es:gap-y-2 es:px-10 es:pt-2 es:pb-8'>
									<div className='es:flex es:items-center es:gap-4'>
										<kbd className='es:flex es:size-16 es:items-center es:justify-center es:rounded-4 es:bg-gray-1000/10 es:font-sans es:text-13 es:font-weight-450 es:text-gray-1000 es:text-box-trim'>
											&darr;
										</kbd>
										<kbd className='es:flex es:size-16 es:items-center es:justify-center es:rounded-4 es:bg-gray-1000/10 es:font-sans es:text-13 es:font-weight-450 es:text-gray-1000 es:text-box-trim'>
											&uarr;
										</kbd>
										<span className='es:text-12 es:font-normal es:text-gray-1100 es:text-box-trim'>{__('Navigate', 'eightshift-ui-components')}</span>
									</div>

									<div className='es:flex es:items-center es:gap-4'>
										<kbd className='es:flex es:size-16 es:items-center es:justify-center es:rounded-4 es:bg-gray-1000/10 es:font-sans es:text-13 es:font-weight-450 es:text-gray-1000 es:text-box-trim'>
											&crarr;
										</kbd>
										<span className='es:text-12 es:font-normal es:text-gray-1100 es:text-box-trim'>{__('Select', 'eightshift-ui-components')}</span>
									</div>

									<div className='es:flex es:items-center es:gap-4'>
										<kbd className='es:flex es:h-16 es:items-center es:justify-center es:rounded-4 es:bg-gray-1000/10 es:px-3 es:font-sans es:text-10 es:font-weight-450 es:text-gray-1000 es:text-box-trim'>
											Esc
										</kbd>
										<span className='es:text-12 es:font-normal es:text-gray-1100 es:text-box-trim'>{__('Hide', 'eightshift-ui-components')}</span>
									</div>
								</div>
							) : null}
						</>
					) : null}
				</ResizingPopover>
			) : null}
		</ComboBox>
	);
};
