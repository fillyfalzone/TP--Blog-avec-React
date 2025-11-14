import PropTypes from 'prop-types';

/**
 * 
 * @param {object} props
 * @param {string} props.message
 * @param {"success" | "danger" | "info" | "warning"} props.type
 * @returns 
 */
export function Alert({ children, type = 'info' }) {
    return <div className={`alert alert-${type}`} role="alert">
        {children}
    </div>

}

Alert.propTypes = {
    children: PropTypes.node.isRequired,
    type: PropTypes.oneOf(["success", "danger", "info", "warning"])
};