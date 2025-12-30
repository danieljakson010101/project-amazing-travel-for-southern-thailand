import React from 'react';
import './Common.css';

export default function Footer() {
  return (
    <div className='custom-footer'>
      <div className='container'>
        <div className='row'>
          <div className='col-md-6'>
            <p>&copy; 2024 Amazing Travel Southern Thailand. All rights reserved.</p>
          </div>
          <div className='col-md-6 text-end'>
            <p>Explore the beauty of Southern Thailand 🌴</p>
          </div>
        </div>
      </div>
    </div>
  );
}