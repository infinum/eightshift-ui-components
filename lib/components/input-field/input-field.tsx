import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Input as ReactAriaInput, Label, TextArea, TextField } from 'react-aria-components';
import { BaseControl, type BaseControlProps } from '../base-control/base-control';
import type { Prettify } from '../../utilities/types';

const inputClass = cva(
	[
		'es:leading-none',
		'es:border-none!',
		'es:w-fill',
		'es:rounded-lg! es:focus:rounded-xl!',
		'es:transition-plus',
		'es:any-focus:outline-hidden',
		'es:inset-ring',
		'es:focus-visible:ring-2 es:focus-visible:ring-color-900/30',
		'es:focus-visible:text-color-1600 es:focus-visible:inset-ring-color-900',
		'es:focus:placeholder:text-gray-500',
	],
	{
		variants: {
			size: {
				small: ['es:min-h-32', 'es:px-10'],
				medium: ['es:min-h-36', 'es:px-12'],
				default: ['es:min-h-40', 'es:px-12'],
				large: ['es:min-h-48', 'es:px-16'],
			},
			mono: {
				true: 'es:font-mono es:text-12!',
				false: 'es:text-13! es:font-normal es:font-roundness-100 es:placeholder-shown:font-normal es:placeholder-shown:font-roundness-0',
			},
			multiline: {
				false: 'es:py-8',
				true: 'es:rounded-br-sm! es:py-12',
			},
			disabled: {
				false: 'es:selection:bg-gray-200 es:selection:text-color-1200',
				true: 'es:selection:bg-gray-300 es:selection:text-gray-1000',
			},
			flat: {
				false: null,
				true: null,
			},
			readOnly: {
				false: null,
				true: null,
			},
		},
		compoundVariants: [
			{
				flat: false,
				disabled: false,
				readOnly: false,
				class: [
					'es:bg-canvas',
					'es:bg-linear-to-b es:from-gray-200/0 es:from-25% es:to-gray-200/50',
					'es:hover:from-gray-200/0 es:hover:to-gray-200/50',
					'es:inset-ring-gray-500/50 es:hover:inset-ring-gray-400 es:focus:inset-ring-gray-500',
					'es:inset-shadow-sm es:inset-shadow-gray-200/50',
					'es:hover:placeholder:text-gray-500',
					'es:placeholder:text-gray-500',
					'es:shadow-xs es:shadow-black/5',
				],
			},
			{
				flat: true,
				disabled: false,
				readOnly: false,
				class: [
					'es:inset-ring-gray-200',
					'es:focus:text-color-1600',
					'es:placeholder:text-gray-900/80',
					'es:bg-gray-200 es:focus:bg-gray-100',
					'es:inset-ring-gray-300/15 es:hover:inset-ring-gray-300/65 es:focus:inset-ring-gray-300',
					'es:shadow-none',
				],
			},
			{ disabled: true, class: ['es:bg-gray-100 es:text-gray-500 es:inset-ring-gray-300'] },
			{ readOnly: true, flat: false, class: ['es:bg-gray-100 es:text-gray-500 es:inset-ring-gray-400'] },
			{ readOnly: true, flat: true, class: ['es:bg-gray-100 es:text-gray-500 es:inset-ring-gray-400/60'] },
		],
		defaultVariants: { disabled: false, flat: false, mono: false, size: 'default', multiline: false, readOnly: false },
	},
);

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
		/** If `true`, component will look more flat. Useful for nested layer of controls. */
		flat?: boolean;
		/** Sets the size of the input field. */
		size?: InputSize;
		/** If `true`, the component is not rendered. */
		hidden?: boolean;
		children?: ReactNode;
	};

type TextInputProps = CommonInputProps & Omit<InputElementProps, 'size'> & { type?: Exclude<InputType, 'multiline' | 'search'> };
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
			| 'className'
			| 'flat'
			| 'size'
			| 'wrapperClassName'
			| 'hidden'
			| 'monospaceFont'
			| 'children'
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
		className,
		flat,
		size,
		wrapperClassName,
		hidden,
		monospaceFont,
		children: _children,
		...other
	} = props;

	if (hidden) {
		return null;
	}

	const controlClassName = clsx(inputClass({ disabled, flat, size, readOnly, mono: monospaceFont || type === 'password', multiline: type === 'multiline' }), className);

	return (
		<TextField
			value={value ?? ''}
			onChange={onChange}
			isDisabled={disabled}
			isReadOnly={readOnly}
			className={wrapperClassName}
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
	const { type = 'text', onKeyUp, ...rest } = props;

	return renderInputField({ ...rest, type }, (elementProps, className) => (
		<ReactAriaInput
			{...elementProps}
			type={type}
			className={className}
			onKeyUp={(event) => {
				if (type === 'search' && event.key === 'Escape') {
					props.onChange?.('');
				}

				onKeyUp?.(event);
			}}
		/>
	));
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
