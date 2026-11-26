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
		'es:focus-visible:ring-2 es:focus-visible:ring-accent-500/30',
		'es:focus-visible:text-accent-950 es:focus-visible:inset-ring-accent-500',
		'es:focus:placeholder:text-surface-400',
	],
	{
		variants: {
			size: {
				small: ['es:min-h-8', 'es:px-2.5'],
				medium: ['es:min-h-9', 'es:px-3'],
				default: ['es:min-h-10', 'es:px-3'],
				large: ['es:min-h-12', 'es:px-4'],
			},
			mono: {
				true: 'es:font-mono es:text-12!',
				false: 'es:text-13! es:font-normal es:font-roundness-100 es:placeholder-shown:font-normal es:placeholder-shown:font-roundness-0',
			},
			multiline: {
				false: 'es:py-2',
				true: 'es:rounded-br-sm! es:py-3',
			},
			disabled: {
				false: 'es:selection:bg-surface-100 es:selection:text-accent-800',
				true: 'es:selection:bg-secondary-200 es:selection:text-secondary-600',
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
					'es:bg-white',
					'es:bg-linear-to-b es:from-secondary-100/0 es:from-25% es:to-secondary-100/50',
					'es:hover:from-surface-100/0 es:hover:to-surface-100/50',
					'es:inset-ring-secondary-400/50 es:hover:inset-ring-surface-300 es:focus:inset-ring-surface-400',
					'es:inset-shadow-sm es:inset-shadow-secondary-100/50',
					'es:hover:placeholder:text-surface-400',
					'es:placeholder:text-secondary-400',
					'es:shadow-xs es:shadow-black/5',
				],
			},
			{
				flat: true,
				disabled: false,
				readOnly: false,
				class: [
					'es:inset-ring-secondary-100',
					'es:focus:text-accent-950',
					'es:placeholder:text-secondary-500/80',
					'es:bg-secondary-100 es:focus:bg-surface-50',
					'es:inset-ring-secondary-200/15 es:hover:inset-ring-secondary-200/65 es:focus:inset-ring-surface-200',
					'es:shadow-none',
				],
			},
			{ disabled: true, class: ['es:bg-secondary-50 es:text-secondary-400 es:inset-ring-secondary-200'] },
			{ readOnly: true, flat: false, class: ['es:bg-secondary-50 es:text-secondary-400 es:inset-ring-secondary-300'] },
			{ readOnly: true, flat: true, class: ['es:bg-secondary-50 es:text-secondary-400 es:inset-ring-secondary-300/60'] },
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

type InputFieldProps = CommonInputProps & InputElementProps & TextAreaElementProps & { type?: InputType };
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

/** An input field. Prefer `Input.Text`, `Input.Search`, or `Input.TextArea` for new code. */
export const InputField = ({ type, ...props }: Prettify<InputFieldProps>) => {
	if (type === 'multiline') {
		const { onKeyUp: _onKeyUp, ...textareaProps } = props;

		return (
			<MultilineInput
				{...textareaProps}
				type='multiline'
			/>
		);
	}

	return (
		<SingleLineInput
			{...props}
			type={type}
		/>
	);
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
