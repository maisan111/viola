// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const StudioLoader = ({ onLoadingComplete }) => {
//   const [progress, setProgress] = useState(0);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const duration = 3000;
//     const intervalTime = 30;
//     const steps = duration / intervalTime;
//     let currentStep = 0;

//     const interval = setInterval(() => {
//       currentStep++;
//       const newProgress = Math.min((currentStep / steps) * 100, 100);
//       setProgress(newProgress);

//       if (currentStep >= steps) {
//         clearInterval(interval);
//         setTimeout(() => {
//           setIsLoading(false);
//           setTimeout(onLoadingComplete, 800);
//         }, 200);
//       }
//     }, intervalTime);

//     return () => clearInterval(interval);
//   }, [onLoadingComplete]);

//   const panelTransition = { duration: 1.2, ease: [0.76, 0, 0.24, 1] };

//   const leftPanelVariants = {
//     initial: { x: 0 },
//     exit: { x: "-100%", transition: panelTransition },
//   };

//   const rightPanelVariants = {
//     initial: { x: 0 },
//     exit: { x: "100%", transition: panelTransition },
//   };

//   return (
//     <AnimatePresence>
//       {isLoading && (
//         <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-transparent backdrop-blur-md overflow-hidden font-sans">
//           {/* Left Panel */}
//           <motion.div
//             variants={leftPanelVariants}
//             initial="initial"
//             exit="exit"
//             className="absolute inset-y-0 left-0 w-1/2 z-20 overflow-hidden"
//           >
//             <div
//               className="absolute inset-0 bg-cover bg-center scale-105"
//               style={{ backgroundImage: "url('images/i-1.png')" }}
//             />
//             <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 backdrop-blur-[4px]" />
//           </motion.div>

//           {/* Right Panel */}
//           <motion.div
//             variants={rightPanelVariants}
//             initial="initial"
//             exit="exit"
//             className="absolute inset-y-0 right-0 w-1/2 z-20 overflow-hidden"
//           >
//             <div
//               className="absolute inset-0 bg-cover bg-center scale-105"
//               style={{ backgroundImage: "url('images/i-2.png')" }}
//             />
//             <div className="absolute inset-0 bg-gradient-to-l from-black/70 to-black/50 backdrop-blur-[4px]" />
//           </motion.div>

//           {/* Content */}
//           <motion.div
//             exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
//             transition={{ duration: 0.8 }}
//             className="relative z-30 flex flex-col items-center justify-center w-full max-w-3xl px-6 sm:px-12 h-full"
//           >
//             <div className="relative group flex justify-center items-center">
//               {/* //{" "} */}
//               <motion.div
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 1, ease: "easeOut" }}
//                 className="relative z-10"
//               >
//                 <motion.h1
//                   animate={{ y: [0, -8, 0] }}
//                   transition={{
//                     duration: 4,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   }}
             
//                   className="text-[#ffffff] font-Computerist text-4xl sm:text-5xl md:text-6xl lg:text-[75px] font-extralight tracking-widest uppercase text-center drop-shadow-[0_0_30px_rgba(222,180,121,0.4)]"
//                 >
//                   MARTINI{"."}
//                   <span className="text-2xl sm:text-3xl lg:text-[60px]">
//                     VI<span className="font-sans font-semibold">o</span>LA
//                   </span>
//                 </motion.h1>
//               </motion.div>
              
//             </div>

//             <div className="mt-20 w-[250px]">
//               <div className="text-xs text-[#ffffff] mb-2">
//                 {Math.round(progress)}%
//               </div>

//               <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
//                 <motion.div
//                   className="h-full bg-[#ffffff]"
//                   style={{ width: `${progress}%` }}
//                 />
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default StudioLoader;




import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const StudioLoader = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const duration = 3000;
    const intervalTime = 30;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(interval);
        setTimeout(() => {
          setIsLoading(false);
          setTimeout(onLoadingComplete, 800);
        }, 200);
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  const panelTransition = { duration: 1.2, ease: [0.76, 0, 0.24, 1] };

  const leftPanelVariants = {
    initial: { x: 0 },
    exit: { x: "-100%", transition: panelTransition },
  };

  const rightPanelVariants = {
    initial: { x: 0 },
    exit: { x: "100%", transition: panelTransition },
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-transparent backdrop-blur-md overflow-hidden font-sans">
          
          {/* Left Panel */}
          <motion.div
            variants={leftPanelVariants}
            initial="initial"
            exit="exit"
            className="absolute inset-y-0 left-0 w-1/2 z-20 overflow-hidden"
          >
            {/* الصورة اليسرى المتجاوبة */}
            <img 
              src="images/loading-image-1.png" 
              alt="Studio Left Visual" 
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover object-right md:object-center scale-105 select-none pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 backdrop-blur-[4px]" />
          </motion.div>

          {/* Right Panel */}
          <motion.div
            variants={rightPanelVariants}
            initial="initial"
            exit="exit"
            className="absolute inset-y-0 right-0 w-1/2 z-20 overflow-hidden"
          >
            {/* الصورة اليمنى المتجاوبة */}
            <img 
              src="images/i-2.png" 
              alt="Studio Right Visual" 
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover object-left md:object-center scale-105 select-none pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-black/70 to-black/50 backdrop-blur-[4px]" />
          </motion.div>

          {/* Content */}
          <motion.div
            exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            transition={{ duration: 0.8 }}
            className="relative z-30 flex flex-col items-center justify-center w-full max-w-3xl px-6 sm:px-12 h-full"
          >
            <div className="relative group flex justify-center items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative z-10"
              >
                <motion.h1
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="text-[#ffffff] font-Computerist text-4xl sm:text-5xl md:text-6xl lg:text-[75px] font-extralight tracking-widest uppercase text-center drop-shadow-[0_0_30px_rgba(222,180,121,0.4)]"
                >
                  MARTINI{"."}
                  <span className="text-2xl sm:text-3xl lg:text-[60px]">
                    VI<span className="font-sans font-semibold">o</span>LA
                  </span>
                </motion.h1>
              </motion.div>
            </div>

            <div className="mt-20 w-[250px]">
              <div className="text-xs text-[#ffffff] mb-2">
                {Math.round(progress)}%
              </div>

              <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
                <motion.div
                  className="h-full bg-[#ffffff]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default StudioLoader;