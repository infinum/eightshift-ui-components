import { __ } from '@wordpress/i18n';
import { clsx } from 'clsx';
import { useRef, type ReactNode, type RefObject } from 'react';
import {
	Button,
	Calendar,
	CalendarCell,
	CalendarGrid,
	CalendarGridBody,
	CalendarGridHeader,
	CalendarHeaderCell,
	DateField as AriaDateField,
	DateInput,
	DatePicker as AriaDatePicker,
	DateRangePicker as AriaDateRangePicker,
	DateSegment,
	FieldError,
	Group,
	Heading,
	Label,
	RangeCalendar,
	TimeField as AriaTimeField,
	type DateFieldProps as AriaDateFieldProps,
	type DatePickerProps as AriaDatePickerProps,
	type DateRangePickerProps as AriaDateRangePickerProps,
	type DateValue,
	type TimeFieldProps as AriaTimeFieldProps,
	type TimeValue,
	type ValidationResult,
} from 'react-aria-components';
import { calendar, chevronLeft, chevronRight } from '../../icons/ui-icons';
import { BaseControl, type BaseControlProps } from '../base-control/base-control';
import { Popover } from '../popover/popover';
import { fieldSizes } from './styles';

type DateControlLayout = Omit<BaseControlProps, 'children' | 'labelAs' | 'className'> & {
	/** Classes for the segmented field surface. */
	className?: string;
	/** Classes for the field wrapper. */
	wrapperClassName?: string;
	size?: keyof typeof fieldSizes;
	disabled?: boolean;
	readOnly?: boolean;
	errorMessage?: ReactNode | ((validation: ValidationResult) => ReactNode);
};

type DateControlProps<Props> = Omit<Props, 'children' | 'className' | 'isDisabled' | 'isReadOnly'> & DateControlLayout;

export type DateFieldProps<T extends DateValue = DateValue> = DateControlProps<AriaDateFieldProps<T>>;
export type TimeFieldProps<T extends TimeValue = TimeValue> = DateControlProps<AriaTimeFieldProps<T>>;
export type DatePickerProps<T extends DateValue = DateValue> = DateControlProps<AriaDatePickerProps<T>>;
export type DateRangePickerProps<T extends DateValue = DateValue> = DateControlProps<AriaDateRangePickerProps<T>>;

const pickerFieldSizes = {
	small: 'es:min-h-30 es:ps-9',
	medium: 'es:min-h-32 es:ps-11',
	default: 'es:min-h-32 es:ps-11',
	large: 'es:min-h-42 es:ps-15',
};

function splitLayout<Props extends DateControlLayout>(
	{
		label,
		icon,
		subtitle,
		action,
		actions,
		help,
		inline,
		fullWidthLabel,
		noHelpInset,
		labelClassName,
		labelContainerClassName,
		controlContainerClassName,
		wrapperClassName,
		className,
		size = 'default',
		disabled,
		readOnly,
		hidden,
		errorMessage,
		...props
	}: Props,
	picker = false,
) {
	return {
		props,
		hidden,
		layout: {
			label,
			icon,
			subtitle,
			action,
			actions,
			help,
			inline,
			fullWidthLabel,
			noHelpInset,
			labelClassName,
			labelContainerClassName,
			controlContainerClassName,
			className: wrapperClassName,
		},
		surface: clsx(
			'es:field-surface es:flex es:w-fit es:max-w-full es:min-w-0 es:items-center es:text-13 es:tabular-nums',
			picker && 'es:not-has-[>button[data-focus-visible]]:focus-highlight',
			!picker && 'es:focus-highlight',
			'es:has-aria-invalid:[--es-uic-field-invalid-ring:var(--es-uic-status-red-700)] es:data-invalid:[--es-uic-field-invalid-ring:var(--es-uic-status-red-700)]',
			picker ? pickerFieldSizes[size] : fieldSizes[size],
			disabled && 'es:field-disabled',
			className,
		),
		disabled,
		readOnly,
		errorMessage,
	};
}

type ControlLayout = ReturnType<typeof splitLayout<DateControlLayout>>;

function Segments({ slot, className }: { slot?: 'start' | 'end'; className?: string }) {
	return (
		<DateInput
			slot={slot}
			className={clsx('es:flex es:min-w-0 es:scrollbar-none es:items-center es:overflow-x-auto es:whitespace-nowrap', className)}
		>
			{(segment) => (
				<DateSegment
					segment={segment}
					className={clsx(
						'es:rounded-4 es:outline-hidden es:focus:bg-color-1100 es:focus:text-on-accent es:disabled:text-inherit es:data-placeholder:not-focus:text-gray-1000',
						segment.isEditable && 'es:px-2 es:py-1 es:motion-safe:transition-[background-color] es:motion-safe:duration-120 es:motion-safe:ease-out',
					)}
				/>
			)}
		</DateInput>
	);
}

const calendarButtonClass =
	'es:focus-highlight es:grid es:size-26 es:shrink-0 es:place-items-center es:rounded-6 es:text-gray-1200 es:outline-hidden es:hover:bg-gray-300 es:pressed:bg-gray-400 es:disabled:text-gray-600 es:disabled:hover:bg-transparent es:icon:size-16';

function FieldContent({ config, picker, range }: { config: ControlLayout; picker?: boolean; range?: boolean }) {
	const calendarButtonRef = useRef<HTMLButtonElement>(null);

	return (
		<>
			<BaseControl
				{...config.layout}
				labelAs={Label}
			>
				{!picker && <Segments className={config.surface} />}
				{picker && (
					<Group className={clsx(config.surface, 'es:gap-4 es:pe-3')}>
						<Segments slot={range ? 'start' : undefined} />
						{range && <span aria-hidden='true'>–</span>}
						{range && <Segments slot='end' />}
						<Button
							ref={calendarButtonRef}
							className={clsx(calendarButtonClass, 'es:ms-auto')}
							aria-label={__('Open calendar', 'eightshift-ui-components')}
						>
							{calendar}
						</Button>
					</Group>
				)}
			</BaseControl>
			<FieldError className='es:mt-6 es:block es:ps-4 es:text-sm es:text-status-red-700'>{config.errorMessage}</FieldError>
			{picker && (
				<CalendarContent
					range={Boolean(range)}
					triggerRef={calendarButtonRef}
				/>
			)}
		</>
	);
}

function CalendarContent({ range, triggerRef }: { range: boolean; triggerRef: RefObject<HTMLButtonElement> }) {
	const content = (
		<>
			<header className='es:mb-8 es:flex es:items-center es:justify-between es:gap-8'>
				<Button
					slot='previous'
					className={calendarButtonClass}
				>
					<span
						aria-hidden='true'
						className='es:rtl:rotate-180'
					>
						{chevronLeft}
					</span>
				</Button>
				<Heading className='es:m-0 es:text-center es:text-13 es:font-medium' />
				<Button
					slot='next'
					className={calendarButtonClass}
				>
					<span
						aria-hidden='true'
						className='es:rtl:rotate-180'
					>
						{chevronRight}
					</span>
				</Button>
			</header>
			<CalendarGrid className='es:border-separate es:border-spacing-x-0 es:border-spacing-y-2'>
				<CalendarGridHeader>
					{(day) => <CalendarHeaderCell className='es:pb-4 es:text-center es:text-xs es:font-normal es:text-gray-1000'>{day}</CalendarHeaderCell>}
				</CalendarGridHeader>
				<CalendarGridBody>
					{(date) => (
						<CalendarCell
							date={date}
							className={clsx(
								'es:grid es:size-32 es:place-items-center es:rounded-6 es:outline-hidden es:disabled:text-gray-600 es:data-today:font-semibold es:unavailable:text-gray-1000 es:unavailable:line-through es:outside-month:invisible',
								'es:not-selected:not-disabled:hover:bg-gray-300 es:focus-visible:inset-ring-2 es:focus-visible:inset-ring-color-900',
								!range && 'es:selected:bg-color-1100 es:selected:text-on-accent es:selected:focus-visible:inset-ring-on-accent',
								range &&
									'es:selected:rounded-none es:selected:bg-color-300 es:selected:text-color-1500 es:selection-start:rounded-s-6 es:selection-start:bg-color-1100 es:selection-start:text-on-accent es:selection-end:rounded-e-6 es:selection-end:bg-color-1100 es:selection-end:text-on-accent',
							)}
						/>
					)}
				</CalendarGridBody>
			</CalendarGrid>
		</>
	);
	const className = 'es:w-fit es:text-gray-1400';
	return (
		<Popover
			triggerRef={triggerRef}
			offset={9}
			placement='bottom end'
			animateHeight
			showArrow
		>
			{range && <RangeCalendar className={className}>{content}</RangeCalendar>}
			{!range && <Calendar className={className}>{content}</Calendar>}
		</Popover>
	);
}

/** A locale-aware segmented date input without a calendar. */
export function DateField<T extends DateValue>(input: DateFieldProps<T>) {
	const config = splitLayout(input);
	if (config.hidden) return null;
	return (
		<AriaDateField
			shouldForceLeadingZeros
			{...config.props}
			isDisabled={config.disabled}
			isReadOnly={config.readOnly}
			className='es:min-w-0'
		>
			<FieldContent config={config} />
		</AriaDateField>
	);
}

/** A locale-aware segmented time input. */
export function TimeField<T extends TimeValue>(input: TimeFieldProps<T>) {
	const config = splitLayout(input);
	if (config.hidden) return null;
	return (
		<AriaTimeField
			{...config.props}
			isDisabled={config.disabled}
			isReadOnly={config.readOnly}
			className='es:min-w-0'
		>
			<FieldContent config={config} />
		</AriaTimeField>
	);
}

/** A segmented date input with a calendar popover. */
export function DatePicker<T extends DateValue>(input: DatePickerProps<T>) {
	const config = splitLayout(input, true);
	if (config.hidden) return null;
	return (
		<AriaDatePicker
			shouldForceLeadingZeros
			{...config.props}
			isDisabled={config.disabled}
			isReadOnly={config.readOnly}
			className='es:min-w-0'
		>
			<FieldContent
				config={config}
				picker
			/>
		</AriaDatePicker>
	);
}

/** Two segmented date inputs with a shared range calendar. */
export function DateRangePicker<T extends DateValue>(input: DateRangePickerProps<T>) {
	const config = splitLayout(input, true);
	if (config.hidden) return null;
	return (
		<AriaDateRangePicker
			shouldForceLeadingZeros
			{...config.props}
			isDisabled={config.disabled}
			isReadOnly={config.readOnly}
			className='es:min-w-0'
		>
			<FieldContent
				config={config}
				picker
				range
			/>
		</AriaDateRangePicker>
	);
}
