import React, { useState } from 'react';
import { GiHamburgerMenu } from "react-icons/gi";
import { IoCloseSharp } from "react-icons/io5";

const Navbar = () => {

    const [open, setOpen] = useState(false)

    return (
        <div className='text-black '>
            <div class="navbar bg-base-100 shadow-sm">
                <div class="navbar-start">
                    <div onClick={() => setOpen(!open)} class="dropdown">
                        <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
                            {open ? <IoCloseSharp className='w-5 h-5'/> : <GiHamburgerMenu className='h-4 w-4' />}
                        </div>
                        <ul
                            tabindex="0"
                            class="menu menu-sm dropdown-content -ml-2 bg-base-100  z-1 mt-3 w-52 p-2 shadow">
                            <li><a>Item 1</a></li>
                            <li>
                                <a>Parent</a>
                                <ul class="p-2">
                                    <li><a>Submenu 1</a></li>
                                    <li><a>Submenu 2</a></li>
                                </ul>
                            </li>
                            <li><a>Item 3</a></li>
                        </ul>
                    </div>
                    <a class="btn btn-ghost text-xl">daisyUI</a>
                </div>
                <div class="navbar-center hidden lg:flex">
                    <ul class="menu menu-horizontal px-1 ">
                        <li><a>Item 1</a></li>
                        <li>
                            <details className=''>
                                <summary>Parent</summary>
                                <ul class="p-2 w-32">
                                    <li>
                                        <details className='w-28'>
                                            <summary>Submenu 1</summary>
                                            <ul class="p-2 w-32">
                                                <li><a>Submenu 1</a></li>
                                                <li><a>Submenu 2</a></li>
                                            </ul>
                                        </details>
                                    </li>

                                    <li>
                                        <details className='w-28'>
                                            <summary>Parent</summary>
                                            <ul class="p-2 w-32">
                                                <li><a>Submenu 1</a></li>
                                                <li><a>Submenu 2</a></li>
                                            </ul>
                                        </details>
                                    </li>
                                </ul>
                            </details>
                        </li>
                        <li><a>Item 3</a></li>
                        <li>
                            <details className='w-28'>
                                <summary>Parent</summary>
                                <ul class="p-2 w-32">
                                    <li><a>Submenu 1</a></li>
                                    <li><a>Submenu 2</a></li>
                                </ul>
                            </details>
                        </li>
                    </ul>
                </div>
                <div class="navbar-end">
                    <a class="btn">Button</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;