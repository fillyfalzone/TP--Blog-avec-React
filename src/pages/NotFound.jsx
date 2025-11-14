import PropTypes from 'prop-types';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFound({ page }) {
    useDocumentTitle('Page introuvable - Mon Blog');

    return <>
        <h1>Page introuvable</h1>
        <p>La page demandée &quot;{page}&quot; n&apos;existe pas</p>
    </>
}

NotFound.propTypes = {
    page: PropTypes.string
};

