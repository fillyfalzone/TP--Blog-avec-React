import PropTypes from 'prop-types';
import { useState } from 'react';
import { Alert } from '../Alert';
import { Button } from '../Button';
import { Input } from './../Input';
import { Modal } from './../Modal';

export function EditPostModal({ post, onClose, onSave }) {

    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setError(null)
        setLoading(true)
        const data = new FormData(e.target)


        fetch(`https://jsonplaceholder.typicode.com/posts/${post.id}`, {
            method: 'PUT',
            body: data,
        })
            .then((r) => r.json())
            .then(() => {
            onSave(Object.fromEntries(data.entries()))
        })
                .catch((error) => setError(error))
                .finally(() => setLoading(false))
    }

    return <Modal onClose={onClose}>
        <h1>Editer l&apos;article: {post.title}</h1>
        {error && <Alert type="danger">{error.toString()}</Alert>}
        <form action="" onSubmit={handleSubmit} className='vstack gap-3'>
            <Input name="title" label="Title" defaultValue={post.title} />
            <Input name="body" label="Contenu" type="textarea" defaultValue={post.body} />
            <div className="hstack gap-2">
                <Button disabled={loading} type="submit" variant="primary">Sauvegarder</Button>
                <Button disabled={loading} type="button" onClick={onClose} variant="secondary">Annuler</Button>
            </div>
        </form>
    </Modal>
}

EditPostModal.propTypes = {
    post: PropTypes.object.isRequired,
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired
};