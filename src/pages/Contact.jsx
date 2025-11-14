import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function Contact() {
    useDocumentTitle('Contact - Mon Blog');

    return <div>
        <h1>Contact</h1>
        <p>Page de contact...</p>
    </div>;
}