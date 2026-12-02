import { __ } from '@wordpress/i18n';
import { searchEmpty } from '../../icons/internal';
import { EmptyState } from '../empty-state/empty-state';

export const SuggestionEmptyState = () => (
	<EmptyState
		compact
		variant='primary'
		role='status'
		icon={searchEmpty}
		label={__('No results', 'eightshift-ui-components')}
		subtitle={__('Try a different search term', 'eightshift-ui-components')}
	/>
);
