import React, { useState, useEffect } from 'react';
import { questions } from './questions';
import ProgressBar from './components/ProgressBar';
import QuestionCard from './components/QuestionCard';
import { generateRoadmap } from './aiService';
import PostReportChat from './components/PostReportChat';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  const canGoNext = answers[currentQuestion.id] !== undefined && answers[currentQuestion.id] !== '';

  const handleAnswerChange = (value) => {
    setAnswers({ ...answers, [currentQuestion.id]: value });
  };

  const nextStep = async () => {
    if (currentIndex < questions.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
        setIsTransitioning(false);
      }, 300);
    } else {
      handleComplete();
    }
  };

  const handleComplete = async (manualAnswers = null) => {
    const finalAnswers = manualAnswers || answers;
    setIsLoading(true);
    try {
      const roadmap = await generateRoadmap(finalAnswers);
      setResult(roadmap);
    } catch (error) {
      console.error("Detailed Error:", error);
      alert(`Error generating roadmap: ${error.message || 'Unknown error'}. Please check your API key and network connection.`);
    } finally {
      setIsLoading(false);
    }
  };

  const prevStep = () => {
    if (currentIndex > 0) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex(currentIndex - 1);
        setIsTransitioning(false);
      }, 300);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col py-12 px-4 md:px-8">
      <header className="max-w-4xl mx-auto w-full mb-12 text-center relative">
        <h1 className="text-4xl font-extrabold text-navy mb-2 tracking-tight">Retirement Flow Mapper</h1>
        <p className="text-slate-500 text-lg">Discover your "Natural Capacity" and map your second act.</p>
      </header>

      <main className="max-w-2xl mx-auto w-full flex-grow">
        {isLoading ? (
          <div className="m3-card p-12 text-center animate-pulse">
            <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold text-navy">Analyzing your Natural Capacity...</h2>
            <p className="text-slate-500 mt-2">Gemini is synthesizing your 30-question roadmap.</p>
          </div>
        ) : result ? (
          <div className={`m3-card p-12 animate-in fade-in zoom-in duration-700 theme-${result.archetype.toLowerCase().split(' ')[0]}`}>
            <span className="text-gold font-bold uppercase tracking-widest text-sm mb-2 block">Your Archetype</span>
            <h2 className="text-4xl font-bold text-navy mb-6">{result.archetype}</h2>
            
            <div className="prose prose-slate max-w-none">
              <div className="archetype-highlight p-6 rounded-2xl mb-8">
                <h3 className="text-xl font-bold text-navy m-0 mb-4">Summary of Strengths</h3>
                <p className="text-lg leading-relaxed text-slate-700 m-0">{result.summary}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-bold text-navy mb-4">Recommended Paths</h3>
                  <ul className="space-y-3 list-none p-0">
                    {result.paths.map((path, index) => (
                      <li key={index} className="bg-slate-50 p-4 rounded-xl border-l-4 border-gold text-lg font-medium">
                        {path}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy mb-4">Potential Roadblocks</h3>
                  <ul className="space-y-3 list-none p-0">
                    {result.roadblocks.map((block, index) => (
                      <li key={index} className="bg-red-50 p-4 rounded-xl border-l-4 border-red-400 text-lg text-red-800 font-medium">
                        {block}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-navy p-8 rounded-3xl text-white mb-8">
                <h3 className="text-xl font-bold text-gold mb-2 uppercase tracking-wide">The Expert Tip</h3>
                <p className="text-xl italic font-medium leading-relaxed">"{result.coaching_tip}"</p>
              </div>

              <h3 className="text-xl font-bold text-navy mt-12 mb-4">Fitness & Vitality Goal</h3>
              <p className="text-lg leading-relaxed text-slate-700 bg-green-50 p-6 rounded-2xl border-l-4 border-green-500">
                {result.fitness_goal}
              </p>

              <h3 className="text-xl font-bold text-navy mt-12 mb-4">Resources for Mastery</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {result.resources.map((res, i) => (
                  <div key={i} className="border border-slate-100 p-4 rounded-2xl">
                    <h4 className="font-bold text-navy">{res.title}</h4>
                    <p className="text-sm text-slate-500">{res.reason}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-xl font-bold text-navy mt-12 mb-4">30-Day Action Plan</h3>
              <div className="whitespace-pre-wrap bg-navy/5 p-8 rounded-3xl text-slate-700 border border-navy/10 leading-relaxed font-medium">
                {result.action_plan}
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-slate-100 flex gap-4 print:hidden">
              <button 
                onClick={() => window.print()}
                className="m3-button-filled flex-1 text-center"
              >
                Print Full Roadmap
              </button>
              <button 
                onClick={() => setResult(null)}
                className="m3-button-tonal flex-1 text-center"
              >
                Start Over
              </button>
            </div>

            <PostReportChat originalReport={result} userAnswers={answers} />
          </div>
        ) : (
          <>
            <ProgressBar current={currentIndex + 1} total={questions.length} />
            
            <div className={`transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
              <QuestionCard 
                question={currentQuestion} 
                value={answers[currentQuestion.id]} 
                onChange={handleAnswerChange}
              />
            </div>

            <div className="flex justify-between items-center mt-12">
              <button 
                onClick={prevStep}
                disabled={currentIndex === 0}
                className="text-navy font-bold flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed px-6 py-3"
              >
                ← Back
              </button>
              
              <button 
                onClick={nextStep}
                disabled={!canGoNext}
                className="m3-button-filled text-lg px-12 py-4 shadow-xl shadow-navy/10 active:scale-95 transition-transform"
              >
                {isLastQuestion ? 'Complete Assessment →' : 'Continue →'}
              </button>
            </div>
          </>
        )}
      </main>

      <footer className="max-w-4xl mx-auto w-full mt-24 text-center text-slate-400 text-sm print:hidden">
        <p>&copy; 2026 Retirement Flow Prototype. Designed for maximum insight.</p>
      </footer>
    </div>
  );
}

export default App;
