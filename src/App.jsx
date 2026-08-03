
// import React, { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Header from "./components/Header";
// import Home from "./Pages/Home";
// import Services from "./Pages/Services";
// import About from "./Pages/About";
// import Contact from "./Pages/Contact";
// import Equipment from "./Pages/Equipment";
// import LoadingScreen from "./components/LoadingScreen";


// import Footer from "./components/Footer";
// import ScrollToTop from "./components/ScrollToTop";

// function App() {
//   // const [showLoader, setShowLoader] = useState(true);

//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     // Simulate initial data fetching or asset loading
//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 5000); // Adjust duration (in ms) as needed

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <Router>
//       <div className="relative w-full min-h-screen">
//              <Header />
//         <LoadingScreen isLoading={isLoading} />
   
//         <ScrollToTop />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/services" element={<Services />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/equipment" element={<Equipment />} />
//         </Routes>

//         <Footer />

      
//       </div>
//     </Router>
//   );
// }

// export default App;



import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./Pages/Home";
import Services from "./Pages/Services";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Equipment from "./Pages/Equipment";
import LoadingScreen from "./components/LoadingScreen";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  const [isLoading, setIsLoading] = useState(() => {
    // إذا كان التطبيق محمل من قبل في هذه الجلسة، ما نظهر اللودينغ
    return !sessionStorage.getItem("appLoaded");
  });

  useEffect(() => {
    if (!isLoading) return;

    const timer = setTimeout(() => {
      setIsLoading(false);
      sessionStorage.setItem("appLoaded", "true");
    }, 5000);

    return () => clearTimeout(timer);
  }, [isLoading]);

  return (
    <Router>
      <div className="relative w-full min-h-screen">
        <Header />
        <LoadingScreen isLoading={isLoading} />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/equipment" element={<Equipment />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;