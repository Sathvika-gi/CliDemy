import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Clock, RotateCcw, Star, Trophy, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/clidemyData';
import { EarthExpression, LivingEarth } from './LivingEarth';

type QuizPhase = 'intro' | 'playing' | 'finished';

export const ClimateQuizSection: React.FC = () => {
  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(30);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  // Countdown timer active during question answering
  useEffect(() => {
    if (phase !== 'playing' || selectedOption !== null) return;
    if (secondsLeft <= 0) {
      setPhase('finished');
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, selectedOption, secondsLeft]);

  const startQuiz = () => {
    setPhase('playing');
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setSecondsLeft(30);
  };

  const handleAnswer = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx >= QUIZ_QUESTIONS.length - 1) {
      setPhase('finished');
    } else {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  // Living Earth reacts expressively to quiz state
  let earthExpression: EarthExpression | null = null;
  let earthSpeech: string | null = null;

  if (phase === 'intro') {
    earthExpression = 'happy';
    earthSpeech = 'Ready for a 30-second climate adventure?';
  } else if (phase === 'finished') {
    earthExpression = 'excited';
    earthSpeech =
      score === QUIZ_QUESTIONS.length
        ? 'Perfect score! You are a Planet Superhero!'
        : `Awesome job! You got ${score} out of ${QUIZ_QUESTIONS.length}!`;
  } else if (selectedOption !== null) {
    const isRight = selectedOption === currentQuestion.correctIndex;
    earthExpression = isRight ? 'excited' : 'winking';
    earthSpeech = isRight ? 'Woohoo! You nailed it!' : 'Nice try! Let’s learn why!';
  } else {
    earthExpression = 'curious';
    earthSpeech = 'Hmm… what do you think, Explorer?';
  }

  return (
    <section
      id="quiz"
      className="relative overflow-hidden bg-gradient-to-b from-[#EDF8F1] via-[#E9F7FA] to-[#F6FBF8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-center gap-10 rounded-[2.25rem] border border-sky-900/10 bg-white/92 p-6 shadow-[0_20px_50px_-24px_rgba(14,116,144,0.22)] backdrop-blur-sm sm:p-10 lg:grid-cols-12"
        >
          {/* Left Stage: Living Earth Cheering Companion */}
          <div className="flex flex-col items-center justify-center pt-14 text-center sm:pt-10 lg:col-span-4 lg:pt-8">
            <LivingEarth
              size="lg"
              pose={phase === 'finished' ? 'celebrating' : 'cheering'}
              forcedExpression={earthExpression}
              forcedSpeech={earthSpeech}
              bubblePosition="top"
            />
            <p className="mt-3 text-xs font-semibold text-sky-800">
              Living Earth cheers you on!
            </p>
          </div>

          {/* Right Stage: Interactive 30-Second Challenge Deck */}
          <div className="lg:col-span-8">
            <div className="flex flex-col items-center justify-between gap-3 border-b border-slate-100 pb-4 text-center sm:flex-row sm:text-left">
              <div>
                <p className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-100/80 px-3.5 py-1.5 text-center text-xs font-bold text-emerald-800 sm:justify-start sm:text-left">
                  CliDemy Quick Challenge · 4 Bite-Sized Questions
                </p>
                <h2 className="mt-2.5 font-display text-2xl font-extrabold text-[#0F2419] sm:text-3xl">
                  The 30-Second Climate Quiz
                </h2>
              </div>

              {phase === 'playing' && (
                <div className="flex items-center gap-4 font-mono text-sm font-semibold tabular-nums text-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-sky-800">
                    <Clock className="h-4 w-4" />
                    <span>{secondsLeft}s</span>
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    |
                  </span>
                  <span className="text-emerald-800">
                    {currentIdx + 1}/{QUIZ_QUESTIONS.length}
                  </span>
                </div>
              )}
            </div>

            <AnimatePresence mode="wait">
              {/* INTRO STATE */}
              {phase === 'intro' && (
                <motion.div
                  key="quiz-intro"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="pt-6 text-center sm:text-left"
                >
                  <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-600 sm:mx-0">
                    Test what you discovered across Microbes Forest, Solar City, and EV Street!
                    Beat the 30-second clock and earn your Planet Explorer badge from Living Earth.
                  </p>

                  <div className="mx-auto mt-5 grid max-w-lg grid-cols-3 gap-2.5 text-center sm:mx-0">
                    <div className="rounded-2xl bg-emerald-50/90 px-3 py-2.5 ring-1 ring-emerald-900/8">
                      <p className="font-mono text-base font-bold text-emerald-800">4</p>
                      <p className="text-[11px] font-semibold text-slate-600">Fun Questions</p>
                    </div>
                    <div className="rounded-2xl bg-sky-50/90 px-3 py-2.5 ring-1 ring-sky-900/8">
                      <p className="font-mono text-base font-bold text-sky-800">30s</p>
                      <p className="text-[11px] font-semibold text-slate-600">Quick Clock</p>
                    </div>
                    <div className="rounded-2xl bg-amber-50/90 px-3 py-2.5 ring-1 ring-amber-900/8">
                      <p className="font-mono text-base font-bold text-amber-800">★</p>
                      <p className="text-[11px] font-semibold text-slate-600">Explorer Badge</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
                    <motion.button
                      type="button"
                      onClick={startQuiz}
                      whileHover={{ scale: 1.04, y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3.5 text-base font-bold text-white shadow-[0_10px_22px_-6px_rgba(22,163,74,0.5)] hover:bg-emerald-700 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                    >
                      <span>Start 30-Second Quiz</span>
                      <ArrowRight className="h-4 w-4" />
                    </motion.button>
                    <span className="text-sm font-medium text-slate-500">
                      Instant fun facts after every answer
                    </span>
                  </div>
                </motion.div>
              )}

              {/* PLAYING STATE */}
              {phase === 'playing' && (
                <motion.div
                  key={currentQuestion.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.28 }}
                  className="pt-5"
                >
                  {/* Visual Timer Progress Track */}
                  <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      className={`h-full rounded-full ${
                        secondsLeft <= 8 ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      animate={{ width: `${(secondsLeft / 30) * 100}%` }}
                      transition={{ duration: 0.35 }}
                    />
                  </div>

                  <p className="text-xs font-semibold text-sky-700">{currentQuestion.world}</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0F2419]">
                    {currentQuestion.question}
                  </h3>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {currentQuestion.options.map((option, idx) => {
                      const isAnswered = selectedOption !== null;
                      const isCorrect = idx === currentQuestion.correctIndex;
                      const isChosen = idx === selectedOption;

                      let buttonStyle =
                        'border-slate-200 bg-white text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/40';
                      if (isAnswered) {
                        if (isCorrect) {
                          buttonStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                        } else if (isChosen) {
                          buttonStyle = 'border-amber-600 bg-amber-50 text-amber-950';
                        } else {
                          buttonStyle = 'border-slate-100 bg-slate-50/70 text-slate-400';
                        }
                      }

                      return (
                        <motion.button
                          key={option}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleAnswer(idx)}
                          whileHover={!isAnswered ? { scale: 1.02 } : undefined}
                          whileTap={!isAnswered ? { scale: 0.98 } : undefined}
                          className={`flex min-h-[54px] cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition-colors disabled:cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${buttonStyle}`}
                        >
                          <span>{option}</span>
                          {isAnswered && isCorrect && (
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                          )}
                          {isAnswered && isChosen && !isCorrect && (
                            <XCircle className="h-5 w-5 shrink-0 text-amber-600" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Explanation Feedback + Next Question */}
                  <AnimatePresence>
                    {selectedOption !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl bg-sky-50/90 p-4 sm:flex-row sm:items-center"
                      >
                        <p className="text-sm leading-relaxed text-sky-950">
                          <strong className="font-bold">
                            {selectedOption === currentQuestion.correctIndex
                              ? 'Correct! '
                              : 'Good try! '}
                          </strong>
                          {currentQuestion.explanation}
                        </p>
                        <motion.button
                          type="button"
                          onClick={handleNext}
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0"
                        >
                          <span>
                            {currentIdx >= QUIZ_QUESTIONS.length - 1 ? 'See Result' : 'Next'}
                          </span>
                          <ArrowRight className="h-4 w-4" />
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* FINISHED STATE */}
              {phase === 'finished' && (
                <motion.div
                  key="quiz-finished"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="pt-6"
                >
                  <div className="flex flex-wrap items-center gap-3 text-emerald-800">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 ring-1 ring-amber-300/70">
                      <Trophy className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wide text-amber-700 uppercase">
                        {score === QUIZ_QUESTIONS.length
                          ? 'Gold Planet Explorer'
                          : score >= 2
                            ? 'Silver Climate Explorer'
                            : 'Curious Climate Explorer'}
                      </p>
                      <h3 className="font-display text-2xl font-extrabold text-[#0F2419]">
                        Score:{' '}
                        <span className="font-mono tabular-nums text-emerald-700">
                          {score}/{QUIZ_QUESTIONS.length}
                        </span>{' '}
                        Correct!
                      </h3>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5" aria-label={`Earned ${score} out of ${QUIZ_QUESTIONS.length} stars`}>
                    {QUIZ_QUESTIONS.map((q, idx) => (
                      <motion.div
                        key={q.id}
                        initial={{ scale: 0, rotate: -30 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 16, delay: idx * 0.08 }}
                      >
                        <Star
                          className={`h-5 w-5 ${
                            idx < score ? 'fill-amber-400 text-amber-500' : 'text-slate-200'
                          }`}
                        />
                      </motion.div>
                    ))}
                  </div>

                  <p className="mt-2 max-w-xl text-base leading-relaxed text-slate-600">
                    {score === QUIZ_QUESTIONS.length
                      ? 'Incredible work, Explorer! You mastered Microbes Forest, Solar City, and EV Street with flying colors.'
                      : 'Every question unlocks a new climate superpower. Want another 30-second run with Living Earth?'}
                  </p>

                  <motion.button
                    type="button"
                    onClick={startQuiz}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 whitespace-nowrap"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Play Again</span>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
