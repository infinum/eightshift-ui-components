import { useState, type ReactNode } from 'react';
import { clsx } from 'clsx';
import { Tab, TabList, TabPanel, Tabs } from '../lib';

type DemoExample = {
	id: string;
	title: string;
	icon: ReactNode;
	content: ReactNode;
	wide?: boolean;
	previewClassName?: string;
};

export type DemoGroup = {
	id: string;
	title: string;
	description: string;
	examples: [DemoExample, ...DemoExample[]];
};

export const DemoGallery = ({ groups, settings }: { groups: [DemoGroup, ...DemoGroup[]]; settings: ReactNode }) => {
	const [exampleId, setExampleId] = useState(() => new URLSearchParams(window.location.search).get('tab'));
	const activeGroup = groups.find(({ examples }) => examples.some(({ id }) => id === exampleId)) ?? groups[0];
	const activeExample = activeGroup.examples.find(({ id }) => id === exampleId) ?? activeGroup.examples[0];

	const selectExample = (id: string) => {
		setExampleId(id);
		const url = new URL(window.location.href);
		url.searchParams.set('tab', id);
		window.history.replaceState(window.history.state, '', url);
	};

	return (
		<main className='es:mx-auto es:w-full es:max-w-6xl es:space-y-6 es:p-4 es:sm:p-8'>
			<header className='es:flex es:items-start es:justify-between es:gap-4'>
				<div className='es:space-y-1'>
					<h1 className='es:text-3xl es:font-medium es:text-secondary-950'>Eightshift UI Components</h1>
					<p className='es:text-sm es:text-secondary-700'>Interactive examples for testing components and their states.</p>
				</div>
				{settings}
			</header>
			<Tabs
				type='pill'
				selectedKey={activeGroup.id}
				onSelectionChange={(key) => {
					const group = groups.find(({ id }) => id === key);
					if (group) {
						selectExample(group.examples[0].id);
					}
				}}
			>
				<TabList aria-label='Component families'>
					{groups.map(({ id, title }) => (
						<Tab
							key={id}
							id={id}
							label={title}
						/>
					))}
				</TabList>
				{groups.map(({ id, title, description, examples }) => (
					<TabPanel
						key={id}
						className='es:min-w-0 es:space-y-4 es:pt-4'
					>
						<div className='es:space-y-1'>
							<h2 className='es:text-xl es:font-medium es:text-secondary-950'>{title}</h2>
							<p className='es:text-sm es:text-secondary-700'>{description}</p>
						</div>
						<Tabs
							type='underlineSecondary'
							selectedKey={id === activeGroup.id ? activeExample.id : examples[0].id}
							onSelectionChange={(key) => selectExample(String(key))}
						>
							<TabList aria-label={`${title} examples`}>
								{examples.map((example) => (
									<Tab
										key={example.id}
										id={example.id}
										label={example.title}
										icon={example.icon}
									/>
								))}
							</TabList>
							{examples.map((example) => (
								<TabPanel
									key={example.id}
									className='es:min-w-0 es:pt-4'
								>
									<section className='es:space-y-4 es:rounded-2xl es:border es:border-secondary-200 es:bg-white es:p-4 es:sm:p-6'>
										<h3 className='es:text-lg es:font-medium es:text-secondary-950'>{example.title}</h3>
										<div className={clsx('es:w-full es:min-w-0 es:space-y-4', !example.wide && 'es:max-w-xl', example.previewClassName)}>{example.content}</div>
									</section>
								</TabPanel>
							))}
						</Tabs>
					</TabPanel>
				))}
			</Tabs>
		</main>
	);
};
