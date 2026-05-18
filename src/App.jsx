
// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Header from "./components/Header";
// import Home from "./Pages/Home";
// import Services from "./Pages/Services";
// import About from "./Pages/About";
// import Contact from "./Pages/Contact";
// import Equipment from "./Pages/Equipment";
// import LuxuryLoader from "./components/LuxuryLoader"; // تأكد من مسار الاستيراد الصحيح
// import Footer from "./components/Footer"; // تأكد من مسار الاستيراد الصحيح
// function App() {
//   // حالة للتحكم بظهور الموقع بعد انتهاء شاشة التحميل
//   const [isSiteReady, setIsSiteReady] = useState(false);

//   return (
    
//     <Router>
//       <div className="relative w-full min-h-screen bg-[#f0f0f0]">
//         <LuxuryLoader onLoadingComplete={() => setIsSiteReady(true)} />

//         <div
//           className={`${
//             isSiteReady
//               ? "opacity-100"
//               : "opacity-0 pointer-events-none h-screen overflow-hidden"
//           } transition-opacity duration-1000 ease-in-out`}
//         >
//           {/* الهيدر سيظهر في جميع الصفحات */}
//           <Header />

//           {/* تعريف المسارات */}
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/services" element={<Services />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/equipment" element={<Equipment />} />

//             <Route
//               path="*"
//               element={
//                 <div className="flex h-[70vh] items-center justify-center text-center text-[#DEB479] font-bold text-3xl tracking-widest uppercase">
//                   404 - Page Not Found
//                 </div>
//               }
//             />
//           </Routes>
//         </div>
//       </div>
//        <Footer />
//     </Router>

   
//   );
// }

// export default App;



import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./Pages/Home";
import Services from "./Pages/Services";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Equipment from "./Pages/Equipment";
import StudioLoader from "./components/LuxuryLoader";
import Footer from "./components/Footer";

function App() {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <Router>
      <div className="relative w-full min-h-screen bg-[#f0f0f0]">
        
        {/* الموقع يظهر مباشرة */}
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/equipment" element={<Equipment />} />
        </Routes>

        <Footer />

        {/* اللودر فوق الموقع */}
        {showLoader && (
          <StudioLoader onLoadingComplete={() => setShowLoader(false)} />
        )}
      </div>
    </Router>
  );
}

export default App;