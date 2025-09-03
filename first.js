import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import Home from "./src/Home";
import Contact from "./src/Contact";
import Service from "./src/Service";
import Last from "./src/Last";
import Details from "./src/Details";
import Zero from "./src/Zero";
import Hello from "./src/Hello";
import Hii from "./src/Hii";
import Github from "./src/Github";

function App(){
    return(
        // Yaha se routes start hoga
        <BrowserRouter>
            {/* This will show in all the pages this is button for route */}
            <nav>
            <Link to="/">Home</Link>
            <Link to="/Contact">Contact</Link>
            <Link to="/Service">Service</Link>
            <Link to="/Last">Last</Link>
            <Link to="/Details">Details</Link>
            <Link to="/Github/bittu">Github</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home></Home>}></Route> {/*sabse pahele yhi page khulega jab koi website visit karega*/}
                <Route path="/Contact" element={<Contact></Contact>}></Route>
                <Route path="/Service" element={<Service/>}></Route>
                <Route path="/Last" element={<Last></Last>}></Route>
                <Route path="/Details" element={<Details></Details>}>
                    {/* Nested Route */}
                <Route index element={<Zero></Zero>}></Route> {/*sabse pahele yhi display hoga nested page me */}
                <Route path="Hello" element={<Hello></Hello>}></Route>
                <Route path="Hii" element={<Hii></Hii>}></Route>
                </Route>

                <Route path="/Github/:name" element={<Github></Github>}></Route>
            </Routes>
        </BrowserRouter>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App></App>)