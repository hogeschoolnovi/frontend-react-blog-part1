import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const PROJECT_ID = '06015a48-f627-443c-becd-825d4e763013';

function calculateReadTime(content) {
    const wordCount = content.trim().split(/\s+/).length;
    const minutes = (wordCount * 0.3) / 100;
    return Math.round(minutes);
}

function NieuwePost() {
    const [formData, setFormData] = useState({
        title: '',
        subtitle: '',
        author: '',
        content: ''
    });
    const navigate = useNavigate();

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }
    async function handleSubmit(event) {
        event.preventDefault();

        const newPost = {
            ...formData,
            comments: 0,
            shares: 0,
            readTime: calculateReadTime(formData.content)
        };

        try {
            const response = await axios.post('https://novi-backend-api-wgsgz.ondigitalocean.app/api/posts', newPost, {
                headers: {
                    'novi-education-project-id': PROJECT_ID
                }
            });
            console.log('Post succesvol toegevoegd:', response.data);
            navigate('/alle-posts');
        } catch (err) {
            console.error('Post toevoegen mislukt:', err);
        }
    }
    return (
        <div>
            <h1>Nieuwe post</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    Titel
                    <input type="text" name="title" value={formData.title} onChange={handleChange} required />
                </label>

                <label>
                    Subtitel
                    <input type="text" name="subtitle" value={formData.subtitle} onChange={handleChange} required />
                </label>

                <label>
                    Auteur
                    <input type="text" name="author" value={formData.author} onChange={handleChange} required />
                </label>

                <label>
                    Bericht
                    <textarea name="content" value={formData.content} onChange={handleChange} minLength={300} maxLength={2000} required />
                </label>

                <button type="submit">Verzenden</button>
            </form>
        </div>
    );
}

export default NieuwePost;
