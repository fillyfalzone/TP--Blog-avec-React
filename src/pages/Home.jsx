import { useDocumentTitle } from './../hooks/useDocumentTitle';
import { Spinner } from './../components/Spinner.jsx';
import { Alert } from './../components/Alert.jsx';
import { useFetch } from './../hooks/useFetch';
import { Card } from './../components/Card';

export function Home () {

    useDocumentTitle('Accueil - Mon Blog');

    const {data, loading, error} = useFetch('https://jsonplaceholder.typicode.com/posts?limit=10');

    if (loading) {
        return <Spinner />
    }

    if (error) {
        return <Alert type="danger">{error.toString()}</Alert>
    }

    return <>
        <h1 className='mb-3'>Mon Blog</h1>
        {data && data.length > 0 && <div className="row gap-4">
            {data.map((post)=> (<div key={post.id} className='col-12 col-md-4'> 
                <Card 
                    image={`https://picsum.photos/id/${post.id}/280/300`}
                    title={post.title}
                    description={post.body}
                    href={`#single:${post.id}`}
                    buttonLabel="Voir l'article"
                />
            </div>))}
        </div>}
        
    </>
}