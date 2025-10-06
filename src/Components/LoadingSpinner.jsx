import React from 'react';
import { RingLoader } from 'react-spinners';

const LoadingSpinner = () => {
    return (
        <div className='flex justify-center items-center min-h-[calc(100vh-285px)]'>
            <RingLoader></RingLoader>
        </div>
    );
};

export default LoadingSpinner;