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


import React from 'react';
import './Loader.css';

const Loader = () => {
  return (
    <div id='loader' className="youtube-loader">
      <div className="progress-bar">
        <div className="progress-bar-value"></div>
      </div>
    </div>
  );
};

export default Loader;
