import React from "react";
import Services from "./Services";
import Banner from "./Banner";
import Catogory from "./Catogory";


const Home = () => {
    return (

        <div className="bg-gray-50 min-h-screen">

            <Banner />
            <Catogory />
            <Services />



        </div>
    );
};

export default Home;



{/* <Services limit={8} /> */ }