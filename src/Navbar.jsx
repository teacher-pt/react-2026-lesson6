import './Navbar.css'
import React from 'react'
import { NavLink } from 'react-router'
import { Link } from 'react-router'

export default function Navbar() {
    return (
        <nav className='navbar'>
            <ul>
                {/* a with href - מרענן את העמוד */}
                {/* <li><a href="/">Homepage</a></li>
                <li><a href="about">About Me</a></li>
                <li><a href="all-posts">All Posts</a></li> */}

                {/* Link with to - מרענן רק חלק מהדף לתוך המיקום של ראוטס */}
                {/* <li><Link to="/">Homepage</Link></li>
                <li><Link to="about">About Me</Link></li>
                <li><Link to="all-posts">All Posts</Link></li> */}

                <li><NavLink to="/">Homepage</NavLink></li>
                <li><NavLink to="about">About Me</NavLink></li>
                <li><NavLink to="all-posts">All Posts</NavLink></li>
            </ul>
        </nav>
    )
}
