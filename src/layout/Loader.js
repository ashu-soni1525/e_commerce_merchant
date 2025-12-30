// import React from 'react'
// const Loader = () => {
//   return (
//     <div id='loader' className='flex justify-center items-center h-screen fixed w-full z-[100] hidden'>
//       <svg className='animate-spin h-5 w-5 text-gray-600 relative' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
//         <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
//         <path
//           className='opacity-75'
//           fill='currentColor'
//           d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
//         />
//       </svg>

//       <span className='visually-hidden text-text  ml-2'>Loading...</span>
//     </div>
//   )
// }

// export default Loader




 
import React, { useState, useEffect } from 'react'
import './Loader.css'
 
const Loader = () => {
  const [showTopLoader, setShowTopLoader] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
 
  useEffect(() => {
    // Check if spinner is visible
    const checkLoader = () => {
      const loaderElement = document.getElementById('loader')
      const isSpinnerVisible = loaderElement && !loaderElement.classList.contains('hidden')
 
      if (isSpinnerVisible && !isVisible) {
        setIsVisible(true)
        setShowTopLoader(true)
      } else if (!isSpinnerVisible && isVisible) {
        setIsVisible(false)
        setShowTopLoader(false)
      }
    }
 
    // Check immediately
    checkLoader()
 
    // Check every 50ms
    const interval = setInterval(checkLoader, 50)
 
    return () => clearInterval(interval)
  }, [isVisible])
 
  return (
    <>
      {/* Material Design Style Top Loader */}
      {showTopLoader && (
        <div
          className={`youtube-loader ${isVisible ? 'youtube-loader-fade-in' : 'youtube-loader-fade-out'}`}
        >
          <div className="youtube-loader__progress" />
        </div>
      )}
 
      {/* Your existing spinner - UNCHANGED */}
      <div id='loader' className='flex justify-center items-center h-screen fixed w-full z-[100] hidden'>
        {/* <svg
          className='animate-spin h-5 w-5 text-gray-600 relative'
          xmlns='http://www.w3.org/2000/svg'
          fill='none'
          viewBox='0 0 24 24'
        >
          <circle
            className='opacity-25'
            cx='12'
            cy='12'
            r='10'
            stroke='currentColor'
            strokeWidth='4'
          />
          <path
            className='opacity-75'
            fill='currentColor'
            d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
          />
        </svg> */}
 
        <div className="p-3 lg:ml-[2rem] ">
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-btnBg"></div>        </div>      </div>
      </div>
    </>
  )
}
 
export default Loader
 