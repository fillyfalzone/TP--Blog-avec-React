import PropTypes from 'prop-types';
import { useToggle } from './../hooks/useToggle';
import { activeClassIf } from '../utils/className';

export function Header({ page = 'home' }) {

    const [expanded, toggleExpanded] = useToggle(false);

    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">
                    MonSite
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    aria-expanded={expanded}
                    aria-label="Toggle navigation"
                    onClick={toggleExpanded}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className={`collapse navbar-collapse ${expanded ? 'show' : ''}`} id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <a
                                className={activeClassIf(page === 'home', 'nav-link')}
                                aria-current={page === 'home' ? 'page' : undefined}
                                href="#">
                                Home
                            </a>
                        </li>
                        <li className="nav-item">
                            <a
                                className={activeClassIf(page === 'single', 'nav-link')}
                                href="#single">

                                Post
                            </a>
                        </li>
                        <li className="nav-item">
                            <a
                                className={activeClassIf(page === 'contact', 'nav-link')}
                                href="#contact">
                                Contact
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

Header.propTypes = {
    page: PropTypes.string
};