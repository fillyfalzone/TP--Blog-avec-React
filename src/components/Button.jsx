import PropTypes from 'prop-types';

/**
 * @param {"primary" | "secondary" | "danger"} variant
 * @returns {JSX.Element}
 */
export function Button ({variant = 'primary', ...props}) {
    const newProps = {
        ...props,
        className: `btn btn-${variant}`
    }
    if (props.href) {
        return <a {...newProps}/>
    }
    return <button {...newProps}/>
}

Button.propTypes = {
    variant: PropTypes.oneOf(['primary', 'secondary', 'danger']),
    href: PropTypes.string
};
