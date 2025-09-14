import React from 'react';
import { shortenAddress } from '../utils/helpers';

const CopyNotification = ({ show, notificationData }) => {
  return (
    <div className={`copy-notification ${show ? 'show' : ''}`}>
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
      <div>
        <div className="font-semibold">{notificationData.title}</div>
        <div className="text-xs opacity-90 mt-1">{shortenAddress(notificationData.address)}</div>
      </div>
    </div>
  );
};

export default CopyNotification;
