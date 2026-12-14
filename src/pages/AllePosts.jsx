import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const PROJECT_ID = '06015a48-f627-443c-becd-825d4e763013';

function AllePosts() {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState(false);

    useEffect(() => {
        async function fetchPosts() {
            try {
                const response = await axios.get('https://novi-backend-api-wgsgz.ondigitalocean.app/api/posts', {
                    headers: {
                        'novi-education-project-id': PROJECT_ID
                    }
                });
                console.log(response.data);
                setPosts(response.data);
            } catch (err) {
                console.error(err);
                setError(true);
            }
        }

        fetchPosts();
    }, []);

    if (error) {
        return <p>Er ging iets mis bij het ophalen van de posts.</p>;
    }

    return (
        <div>
            <h1>Bekijk alle {posts.length} posts op het platform</h1>
            {posts.map((post) => (
                <div key={post.id}>
                    <Link to={`/posts/${post.id}`}>{post.title} ({post.author})</Link>
                    <p>{post.comments} reacties - {post.shares} keer gedeeld</p>
                </div>
            ))}
        </div>
    );
}

export default AllePosts;