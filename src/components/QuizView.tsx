import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, X, XCircle } from 'lucide-react';
import { RulerLesson } from '../types';
import { useScript } from '../context/ScriptContext';

interface QuizViewProps {
  lesson: RulerLesson;
  onBackToStory: () => void;
  onExit: () => void;
  onCompleteQuiz: (score: number) => void;
}

export function QuizView({
  lesson,
  onBackToStory,
  onExit,
  onCompleteQuiz,
}: QuizViewProps) {
  const { t } = useScript();
  const questions = lesson.quiz;
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<(number | null)[]>(() =>
    questions.map(() => null)
  );

  const currentQuestion = questions[questionIndex];
  const selectedOption = selectedOptions[questionIndex] ?? null;
  const hasAnswered = selectedOption !== null;
  const isCorrect = hasAnswered && selectedOption === currentQuestion.correctIndex;
  const isLastQuestion = questionIndex === questions.length - 1;

  const score = selectedOptions.reduce<number>(
    (total, opt, idx) => (opt === questions[idx]?.correctIndex ? total + 1 : total),
    0
  );

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOptions((prev) => prev.map((val, qIdx) => (qIdx === questionIndex ? idx : val)));
  };

  const handleBack = () => {
    if (questionIndex > 0) {
      setQuestionIndex((prev) => prev - 1);
    } else {
      onBackToStory();
    }
  };

  const handleNext = () => {
    if (!hasAnswered) return;
    if (isLastQuestion) {
      onCompleteQuiz(score);
    } else {
      setQuestionIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="flex flex-1 flex-col justify-between bg-[#121033] px-4 pb-6 pt-4">
      <div>
        {/* Quiz Header */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToStory}
            aria-label={t('కథకు వెనుకకు వెళ్ళండి')}
            className="flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-[#FFFBEB]/20 bg-[#1E1B4B] px-3 py-1.5 text-xs font-semibold text-[#FDE68A] hover:border-[#F59E0B]/60 hover:text-[#FFFBEB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t('కథకు')}</span>
          </button>

          <div className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-[#FDE68A]">
            <HelpCircle className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
            <span className="truncate">
              {t(lesson.name)} ·{' '}
              <span className="tabular-nums">
                {questionIndex + 1}/{questions.length}
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={onExit}
            aria-label={t('క్విజ్ మూసివేయండి')}
            className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl border border-[#FFFBEB]/20 bg-[#1E1B4B] text-[#FFFBEB] hover:border-[#F59E0B]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Question Progress Bar */}
        <div className="mt-3 flex gap-2">
          {questions.map((q, idx) => (
            <div key={q.id} className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#FFFBEB]/15">
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  idx < questionIndex || (idx === questionIndex && hasAnswered)
                    ? 'w-full bg-[#F59E0B]'
                    : idx === questionIndex
                      ? 'w-1/2 bg-[#F59E0B]/70'
                      : 'w-0'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Question Card */}
        <section className="parchment-surface mt-5 rounded-2xl border border-[#F59E0B]/50 p-4 text-[#1E1B4B] shadow-md">
          <p className="text-xs font-semibold text-[#B45309]">{t('జ్ఞాన అరయిక')}</p>
          <h2 className="font-display-te mt-1 text-lg font-bold leading-snug text-[#1E1B4B]">
            {t(currentQuestion.question)}
          </h2>
        </section>

        {/* Options List */}
        <div className="mt-4 space-y-2.5">
          {currentQuestion.options.map((option, idx) => {
            const isThisSelected = selectedOption === idx;
            const isThisCorrect = idx === currentQuestion.correctIndex;

            let optionClasses =
              'border-[#FFFBEB]/20 bg-[#1E1B4B] text-[#FFFBEB] hover:border-[#F59E0B]/70';
            if (hasAnswered) {
              if (isThisCorrect) {
                optionClasses =
                  'border-emerald-400 bg-emerald-950/90 text-emerald-100';
              } else if (isThisSelected) {
                optionClasses = 'border-rose-400 bg-rose-950/90 text-rose-100';
              } else {
                optionClasses =
                  'border-[#FFFBEB]/10 bg-[#1E1B4B]/50 text-[#FFFBEB]/50';
              }
            }

            return (
              <button
                key={option}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${optionClasses}`}
              >
                <span className="leading-snug">{t(option)}</span>
                {hasAnswered && isThisCorrect && (
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-emerald-400"
                    aria-label={t('సరైన సమాధానం')}
                  />
                )}
                {hasAnswered && isThisSelected && !isThisCorrect && (
                  <XCircle
                    className="h-5 w-5 shrink-0 text-rose-400"
                    aria-label={t('తప్పు సమాధానం')}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Feedback & Explanation */}
        {hasAnswered && (
          <div
            role="status"
            className={`mt-4 rounded-2xl border p-4 ${
              isCorrect
                ? 'border-emerald-500/50 bg-emerald-950/70 text-emerald-50'
                : 'border-rose-500/50 bg-rose-950/70 text-rose-50'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-bold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>{t('సరైన సమాధానం! శభాష్!')}</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-rose-400 shrink-0" aria-hidden="true" />
                  <span>{t('తప్పు సమాధానం — సరైనది పచ్చ రంగులో ఉంది')}</span>
                </>
              )}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#FFFBEB]/90">
              {t(currentQuestion.explanation)}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleBack}
          className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-[#FFFBEB]/25 bg-[#1E1B4B] px-4 py-3 text-sm font-semibold text-[#FFFBEB] transition-colors hover:border-[#F59E0B]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t('వెనుకకు')}</span>
        </button>

        <button
          type="button"
          disabled={!hasAnswered}
          onClick={handleNext}
          className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-3 text-sm font-bold text-[#1E1B4B] shadow-lg transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFBEB]"
        >
          <span>{t(isLastQuestion ? 'వీర కార్డును పొందండి' : 'తదుపరి ప్రశ్న')}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
