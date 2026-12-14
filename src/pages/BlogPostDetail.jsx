import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

const PROJECT_ID = '06015a48-f627-443c-becd-825d4e763013';

function formatDate(isoString) {
    const date = new Date(isoString);
    return date.toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
}

function BlogPostDetail() {
    const { id } = useParams();
    const [post, setPost] = useState({});
    const [error, setError] = useState(false);

    useEffect(() => {
        async function fetchPost() {
            try {
                const response = await axios.get(`https://novi-backend-api-wgsgz.ondigitalocean.app/api/posts/${id}`, {
                    headers: {
                        'novi-education-project-id': PROJECT_ID
                    }
                });
                console.log(response.data);
                setPost(response.data);
            } catch (err) {
                console.error(err);
                setError(true);
            }
        }

        fetchPost();
    }, [id]);

    if (error) {
        return <p>Er ging iets mis bij het ophalen van deze post.</p>;
    }

    if (Object.keys(post).length === 0) {
        return <p>Bezig met laden...</p>;
    }

    return (
        <div>
            <h1>{post.title}</h1>
            <h2>{post.subtitle}</h2>
            <p>Geschreven door {post.author} op {formatDate(post.created)}</p>
            <p>{post.readTime} minuten lezen</p>
            <p>{post.content}</p>
            <p>{post.comments} reacties - {post.shares} keer gedeeld</p>
            <Link to="/alle-posts">Terug naar de overzichtspagina</Link>
        </div>
    );
}

export default BlogPostDetail;