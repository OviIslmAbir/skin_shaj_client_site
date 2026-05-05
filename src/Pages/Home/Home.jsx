import React from 'react';
import Banner from '../../Components/Banner/Banner';
import Trust from '../../Components/Trust/Trust';
import HomeProducts from '../../Components/HomeProduct/HomeProduct';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <HomeProducts></HomeProducts>
            <Trust></Trust>
        </div>
    );
};

export default Home;