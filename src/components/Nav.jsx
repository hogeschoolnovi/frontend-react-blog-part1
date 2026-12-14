import { NavLink } from 'react-router-dom'

function Nav() {
    return (
        <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/alle-posts">Alle posts</NavLink>
            <NavLink to="/nieuwe-post">Nieuwe post</NavLink>
        </nav>
    );
}

export default Nav;