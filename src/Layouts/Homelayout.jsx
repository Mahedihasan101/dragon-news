import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/Header';
import LatestNews from '../Components/LatestNews';
import Navbar from '../Components/Navbar';
import LeftAside from '../Components/Homelayout/LeftAside';
import RightAside from '../Components/Homelayout/RightAside';

const Homelayout = () => {
    return (
        <div>
            <header className='max-w-11/12 mx-auto'>
                <Header></Header>
                <section className='max-w-11/12 mx-auto my-3'>
                    <LatestNews></LatestNews>
                </section>
                <nav className='max-w-11/12 mx-auto my-3'>
                    <Navbar></Navbar>
                </nav>
            </header>
            <main className='max-w-11/12 mx-auto my-3'>
                <aside><LeftAside></LeftAside></aside>                
                <section className="main">
                    <Outlet></Outlet>
                </section>
                <aside><RightAside></RightAside></aside>

            </main>

        </div>
    );
};

export default Homelayout;