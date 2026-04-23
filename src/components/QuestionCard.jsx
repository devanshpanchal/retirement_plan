import React from 'react';

const QuestionCard = ({ question, value, onChange }) => {
  const renderInput = () => {
    switch (question.type) {
      case 'text':
        return (
          <input
            type="text"
            className="w-full mt-4"
            placeholder={question.placeholder}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
          />
        );
      case 'textarea':
        return (
          <textarea
            className="w-full mt-4 min-h-[120px]"
            placeholder={question.placeholder}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
          />
        );
      case 'radio':
        return (
          <div className="flex flex-col gap-3 mt-4">
            {question.options.map((option) => (
              <label 
                key={option} 
                className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  value === option ? 'border-gold bg-gold/5' : 'border-slate-100'
                }`}
              >
                <input
                  type="radio"
                  name={`q-${question.id}`}
                  value={option}
                  checked={value === option}
                  onChange={() => onChange(option)}
                  className="w-6 h-6 accent-gold"
                />
                <span className="text-lg">{option}</span>
              </label>
            ))}
          </div>
        );
      case 'scale':
        return (
          <div className="mt-8">
            <div className="flex justify-between mb-4 text-sm text-slate-500 font-medium">
              <span>{question.labels[0]}</span>
              <span>{question.labels[1]}</span>
            </div>
            <div className="flex justify-between gap-2">
              {Array.from({ length: question.max - question.min + 1 }, (_, i) => i + question.min).map((num) => (
                <button
                  key={num}
                  onClick={() => onChange(num)}
                  className={`flex-1 h-16 rounded-xl border-2 text-xl font-bold transition-all ${
                    value === num ? 'border-gold bg-gold text-navy' : 'border-slate-100 hover:border-slate-300'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="m3-card p-8 md:p-12 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <span className="text-gold font-bold uppercase tracking-widest text-sm mb-2 block">
        {question.module}
      </span>
      <h2 className="text-2xl md:text-3xl font-bold text-navy leading-tight">
        {question.text}
      </h2>
      {renderInput()}
    </div>
  );
};

export default QuestionCard;
