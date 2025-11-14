/* eslint-disable react/prop-types */
import { Button } from './Button';

/**
 * Card component that displays a Bootstrap-styled card with image, title, description and action button
 * 
 * @param {Object} props - The component props
 * @param {string} props.image - The source URL for the card image
 * @param {string} props.title - The title text displayed in the card header
 * @param {string} props.description - The description text displayed in the card body
 * @param {string} props.href - The URL that the action button links to
 * @param {string} props.buttonLabel - The text displayed on the action button
 * 
 * @returns {JSX.Element} A Bootstrap card component with image, title, description and button
 * 
 * @example
 * <Card 
 *   image="/path/to/image.jpg"
 *   title="My Card Title"
 *   description="This is a sample card description"
 *   href="/destination-page"
 *   buttonLabel="Learn More"
 * />
 */
// eslint-disable-next-line no-unused-vars
export function Card({image, title, description, href, buttonLabel}) {

    const showButton = !!(href && buttonLabel);

    return <div className="card">
        { image && <img src={image} className="card-img-top" alt="..." />}
            <div className="card-body">
                {title && <h2 className="card-title">{title}</h2>}
                {description && <p className="card-text">{description}</p>}
                {showButton && <Button variant='primary' href={href}>{buttonLabel}</Button>}
            </div>
    </div>
}