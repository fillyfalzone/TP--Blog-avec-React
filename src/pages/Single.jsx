import PropTypes from 'prop-types';
import { Alert } from '../components/Alert';
import { EditPostModal } from '../components/single/EditPostModal';
import { Spinner } from '../components/Spinner';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useToggle } from '../hooks/useToggle';
import { Button } from './../components/Button';
import { useFetch } from './../hooks/useFetch';


export default function Single({ postId }) {

    const { data: post, loading, error, setData } = useFetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}`
    );

    const [isEditing, toggleEditing] = useToggle(false)

    useDocumentTitle(`${post?.title}`);

    const handleSave = (data) => {
       setData({
            ...post,
            ...data
       })
       toggleEditing()
    };

    if (loading) return <Spinner />;
    if (error) return <Alert type="danger">{error.toString()}</Alert>;
    if (!post) return <h1>Article introuvable</h1>;

    return (
        <div>
            <h1 className="mb-3">{post.title}</h1>
            <img src={`https://picsum.photos/id/${post.id}/800/600`} className='img-fluid img-thumbnail my-3' alt="" />
            <p>{post.body}</p>
            {isEditing && <EditPostModal post={post} onClose={toggleEditing} onSave={handleSave} />}
            <Button variant={'secondary'} onClick={toggleEditing}>Editer l&apos;article</Button>
        </div>
    );
}

Single.propTypes = {
    postId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};