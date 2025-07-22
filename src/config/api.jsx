// const BASE_URL = "http://localhost:5000/api";

// export default BASE_URL;




const BASE_URL =
    import.meta.env.MODE === "development"
        ? "http://localhost:5000/api"
        : " https://blogappbackendcode.onrender.com/api";

export default BASE_URL;