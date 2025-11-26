import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useParams } from 'react-router'

export default function SinglePost() {
  // אוביקט עם כל הפרמטרים שהם חובה - מזהים
  const params = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);

  // פונקציה שמאפשרת ניווט בקוד
  // שולחים כתובת או מספר עמודים קדימה/אחורה
  const navigate = useNavigate();

  // שליפת הקוד והמרה
  const id = +params.id;

  useEffect(() => {
    doApi();
  }, [id]); // כל פעם שנשלח קוד חדש לקומפוננטה הזו

  useEffect(() => {
    if (error) {
      // מותר לקרוא רק בתוך יוזאפקט
      // מעבר לניתוב שכתוב בסוגריים
      // בגלל הסלאש מתחיל ניתוב מראש האתר
      // אחרת מבצע שרשור
      navigate('/postnotfound');
    }
  }, [error])// בכל פעם שמשתנה הפוסט

  const doApi = async () => {
    try {
      const url = `https://jsonplaceholder.typicode.com/posts/${id}`;
      const resp = await axios.get(url);
      const one = resp.data;

      if (one.id) {
        setPost(resp.data);
      } else {
        setError('error')
      }
    }
    catch {
      setError('error')
    }
  };

  return (
    <div>
      <h1>
        Single Post with id: {id}
      </h1>
      <div>
        {post && post.body}
      </div>
    </div>
  )
}
