import React, { useState } from "react";
import Login from "./Login";
import Gallery from "./Gallery";

const App = () => {
    const [token, setToken] = useState(localStorage.getItem("token"));

    return token ? <Gallery token={token} setToken={setToken} /> : <Login setToken={setToken} />;
};

export default App;
