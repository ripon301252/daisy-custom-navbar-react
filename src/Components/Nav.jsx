import React, { useState } from 'react';
import Link from './Link';
import { GiHamburgerMenu } from "react-icons/gi";
import { IoCloseSharp } from "react-icons/io5";

const navData = [
    {
        "id": 1,
        "label": "Home",
        "url": "/",
        "icon": "home",
        "ariaLabel": "Go to home page",
        "active": true
    },
    {
        "id": 2,
        "label": "About",
        "url": "/about",
        "icon": "info",
        "ariaLabel": "Learn about us",
        "active": false
    },
    {
        "id": 3,
        "label": "Services",
        "url": "/services",
        "icon": "services",
        "ariaLabel": "View our services",
        "active": false
    },
    {
        "id": 4,
        "label": "Blog",
        "url": "/blog",
        "icon": "blog",
        "ariaLabel": "Read our blog",
        "active": false
    },
    {
        "id": 5,
        "label": "Contact",
        "url": "/contact",
        "icon": "contact",
        "ariaLabel": "Contact us",
        "active": false
    }
]

const Nav = () => {
    const [open, setOpen] = useState(false)
    const links = navData.map(route => <Link key={route.id} route={route}></Link>)

    return (
        <nav className='bg-white w-full'>
            <div className='flex justify-between items-center py-2 md:px-10 px-1 text-black'>
                <div className='flex items-center'>
                    <span onClick={() => setOpen(!open)} className='flex items-center'>
                        {open === true ? <IoCloseSharp className='w-5 h-5 md:hidden' /> : <GiHamburgerMenu className='h-5 w-5 md:hidden' />}
                        <ul className={`md:hidden absolute duration-1000 bg-white ${open ? 'top-11' : '-top-48'} pl-2 pr-3 -ml-1 `}>
                            {links}
                        </ul>
                    </span>
                    <h3 className='font-semibold ml-2 text-black'>My Navbar</h3>
                </div>


                <ul className='md:flex hidden gap-5'>
                    {links}
                </ul>

                {/* <ul className='flex'>
                {
                    navData.map(route => <li className='mr-10'><a href={route.id}>{route.label}</a></li>)
                }
            </ul> */}

                {/* <ul className='flex'>
               <li className='mr-10'><a href="/">Home</a></li>
               <li className='mr-10'><a href="/about">About</a></li>
               <li className='mr-10'><a href="/blog">Blog</a></li>

            </ul> */}
                <button className='bg-white border-1 border-gray-300  md:text-base text-sm py-1 px-3 rounded-md'>Sign in</button>
            </div>

        </nav>
    );
};

export default Nav;