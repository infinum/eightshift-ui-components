import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { useRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Input as ReactAriaInput, Label, TextArea, TextField } from 'react-aria-components';
import { search } from '../../icons/internal';
import { BaseControl, type BaseControlProps } from '../base-control/base-control';
import type { Prettify } from '../../utilities/types';

import { InputClearButton } from './input-clear-button';
import { UrlOriginPreview } from './url-origin-preview';
import { fieldSizes } from './styles';

const inputClass = cva(['es:field-surface', 'es:focus-highlight', 'es:m-0 es:w-fill'], {
	variants: {
		size: fieldSizes,
		mono: {
			true: 'es:font-mono es:text-12!',
			false: 'es:text-13! es:font-normal',
		},
		multiline: {
			false: 'es:py-0',
			true: 'es:min-h-66! es:py-8',
		},
		disabled: { false: null, true: 'es:field-disabled' },
	},
	defaultVariants: { disabled: false, mono: false, size: 'default', multiline: false },
});

type InputType = 'text' | 'search' | 'url' | 'tel' | 'email' | 'password' | 'multiline';
type InputSize = NonNullable<VariantProps<typeof inputClass>['size']>;

type SharedFieldProps = Omit<ComponentPropsWithoutRef<typeof TextField>, 'children' | 'className' | 'value' | 'defaultValue' | 'onChange' | 'isDisabled' | 'isReadOnly'>;
type InputElementProps = Omit<ComponentPropsWithoutRef<typeof ReactAriaInput>, 'children' | 'className' | 'value' | 'defaultValue' | 'onChange' | 'type' | 'disabled' | 'readOnly'>;
type TextAreaElementProps = Omit<ComponentPropsWithoutRef<typeof TextArea>, 'children' | 'className' | 'value' | 'defaultValue' | 'onChange' | 'disabled' | 'readOnly'>;

type CommonInputProps = SharedFieldProps &
	BaseControlProps & {
		/** The current value of the input. */
		value?: string;
		/** Function to run when the input value changes. */
		onChange?: (value: string) => void;
		/** If `true`, the input is disabled. */
		disabled?: boolean;
		/** If `true`, the input is read-only. */
		readOnly?: boolean;
		/** Classes to pass to the input field. */
		className?: string;
		/** Classes to pass to the input field wrapping element. */
		wrapperClassName?: string;
		/** If `true`, the input uses a monospace font. Useful for things like IDs to make them easier to read. */
		monospaceFont?: boolean;
		/** Sets the size of the input field. */
		size?: InputSize;
		/** If `true`, the component is not rendered. */
		hidden?: boolean;
		children?: ReactNode;
	};

type TextInputProps = {
	/** Dim the current origin when a URL field is unfocused. Defaults to true. */
	fadeCurrentOrigin?: boolean;
	/** Hide the matching origin until hover or focus. Defaults to the inline layout setting. */
	hideCurrentOrigin?: boolean;
} & CommonInputProps &
	Omit<InputElementProps, 'size'> & { type?: Exclude<InputType, 'multiline' | 'search'> };
type SearchInputProps = Omit<TextInputProps, 'type'>;
type TextAreaInputProps = CommonInputProps & TextAreaElementProps;

type SingleLineProps = SearchInputProps & { type?: Exclude<InputType, 'multiline'> };
type MultilineProps = TextAreaInputProps & { type: 'multiline' };

const renderInputField = <Props extends CommonInputProps & { type?: InputType }>(
	props: Props,
	renderControl: (
		elementProps: Omit<
			Props,
			| 'icon'
			| 'label'
			| 'subtitle'
			| 'help'
			| 'action'
			| 'actions'
			| 'inline'
			| 'value'
			| 'onChange'
			| 'type'
			| 'disabled'
			| 'readOnly'
			| 'isRequired'
			| 'className'
			| 'size'
			| 'wrapperClassName'
			| 'hidden'
			| 'monospaceFont'
			| 'children'
			| 'id'
			| 'onFocus'
			| 'onBlur'
			| 'onKeyDown'
		>,
		className: string,
	) => ReactNode,
) => {
	const {
		icon,
		label,
		subtitle,
		help,
		action,
		actions,
		inline,
		value,
		onChange,
		type,
		disabled,
		readOnly,
		isRequired,
		className,
		size,
		wrapperClassName,
		hidden,
		monospaceFont,
		children: _children,
		id,
		onFocus,
		onBlur,
		onKeyDown,
		...other
	} = props;

	if (hidden) {
		return null;
	}

	const controlClassName = clsx(inputClass({ disabled, size, mono: monospaceFont || type === 'password', multiline: type === 'multiline' }), className);

	return (
		<TextField
			value={value ?? ''}
			onChange={onChange}
			isDisabled={disabled}
			isReadOnly={readOnly}
			isRequired={isRequired}
			className={wrapperClassName}
			id={id}
			onFocus={onFocus}
			onBlur={onBlur}
			onKeyDown={onKeyDown}
			{...other}
		>
			<BaseControl
				icon={icon}
				label={label}
				subtitle={subtitle}
				action={action}
				actions={actions}
				inline={inline}
				labelAs={Label}
				help={help}
			>
				{renderControl(other, controlClassName)}
			</BaseControl>
		</TextField>
	);
};

const SingleLineInput = (props: SingleLineProps) => {
	const { type = 'text', onKeyUp, fadeCurrentOrigin = true, hideCurrentOrigin = props.inline ?? false, ...rest } = props;
	const inputRef = useRef<HTMLInputElement>(null);
	const canClear = type === 'search' && !props.disabled && !props.readOnly && Boolean(props.value && props.onChange);
	const clear = () => props.onChange?.('');

	return renderInputField({ ...rest, type }, (elementProps, className) => {
		const hasSearchPlaceholder = type === 'search' && Boolean(elementProps.placeholder);
		const input = (
			<ReactAriaInput
				{...elementProps}
				type={type}
				ref={inputRef}
				className={clsx(className, hasSearchPlaceholder && 'es:peer es:placeholder-shown:ps-31', canClear && 'es:pe-36 es:native-search-cancel:hidden')}
				onKeyUp={(event) => {
					if (canClear && event.key === 'Escape') {
						clear();
					}

					onKeyUp?.(event);
				}}
			/>
		);

		if (type === 'url' && fadeCurrentOrigin) {
			return (
				<UrlOriginPreview
					value={props.value ?? ''}
					enabled
					hideOrigin={hideCurrentOrigin}
					className={className}
				>
					{input}
				</UrlOriginPreview>
			);
		}

		if (type !== 'search') {
			return input;
		}

		return (
			<div className='es:relative es:w-full'>
				{input}
				{hasSearchPlaceholder && (
					<span
						aria-hidden='true'
						className='es:pointer-events-none es:absolute es:inset-y-0 es:inset-s-9 es:hidden es:items-center es:text-gray-1000 es:peer-placeholder-shown:flex es:peer-disabled:text-gray-700 es:icon:size-16'
					>
						{search}
					</span>
				)}
				{canClear && (
					<InputClearButton
						inputRef={inputRef}
						onClear={clear}
					/>
				)}
			</div>
		);
	});
};

const MultilineInput = (props: MultilineProps) => {
	const { onKeyUp, ...rest } = props;

	return renderInputField(rest, (elementProps, className) => (
		<TextArea
			{...elementProps}
			className={className}
			onKeyUp={onKeyUp}
		/>
	));
};

/** A single-line text field, including native email, telephone, password, and URL types. */
export const TextInput = (props: Prettify<TextInputProps>) => <SingleLineInput {...props} />;

/** A search field that clears when Escape is pressed. */
export const SearchInput = (props: Prettify<SearchInputProps>) => (
	<SingleLineInput
		{...props}
		type='search'
	/>
);

/** A multiline text field. */
export const TextAreaInput = (props: Prettify<TextAreaInputProps>) => (
	<MultilineInput
		{...props}
		type='multiline'
	/>
);
