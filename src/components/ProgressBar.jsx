import React from 'react';

const ProgressBar = ({ current, total }) => {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="flex justify-between items-end mb-2">
        <span className="text-navy font-bold text-lg">Question {current} of {total}</span>
        <span className="text-navy/60 font-medium">{percentage}% Complete</span>
      </div>
      <div className="h-4 w-full bg-slate-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gold progress-bar-fill rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
