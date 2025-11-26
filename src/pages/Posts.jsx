import { useState, useEffect } from 'react'
import { Link } from 'react-router';

export default function Posts() {
    const [postsList, setPostsList] = useState([]);

    // פעם אחת כשהקומפוננטה עולה רוצים להביא את כל הפוסטים מהשרת
    useEffect(() => {
        doApi()
    }, []);

    const doApi = async () => {
        try {
            const url = 'https://jsonplaceholder.typicode.com/posts';
            const resp = await fetch(url);
            const arr = await resp.json();
            setPostsList(arr);
        }
        catch {
        }
    };

    return (
        <div className='active'>
            <h1>Posts</h1>

            {/* to - משרשר לניתוב שאני בתוכו */}
            {/* אא"כ מתחילים את הניתוב בסלאש ואז אין שרשור */}
            {/* <Link to="abc">http://localhost:5173/all-posts/abc</Link>
            <Link to="/abc">http://localhost:5173/abc</Link> */}
            <ul>
                {postsList.map(post => <li key={post.id}>
                    {/* toString - חייבים לשלוח מחרוזת בתוך הטו */}
                    <Link to={post.id.toString()}>
                        {post.title}
                    </Link>
                </li>)}
            </ul>
        </div>
    )
}
