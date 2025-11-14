import {useId} from "react";
import PropTypes from "prop-types";

export function Input ({type, label, ...props}) {
    const id = useId()
    const InputComponent = type === 'textarea' ? 'textarea' : 'input'
    return <div>
        {label && <label htmlFor={id}>{label}</label>}
        <InputComponent className="form-control" id={id} {...props}/>
    </div>
}

Input.propTypes = {
    type: PropTypes.string,
    label: PropTypes.string
};
