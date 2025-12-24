import { useState, useEffect } from 'react';
import { QuizWelcome } from './InvestmentQuiz/QuizWelcome';
import { QuizQuestion } from './InvestmentQuiz/QuizQuestion';
import { QuizResults } from './InvestmentQuiz/QuizResults';

export interface Question {
  id: number;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface UserAnswer {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
  timeTaken: number;
}

const questions: Question[] = [
  {
    id: 1,
    category: 'Stock Market Basics',
    difficulty: 'Easy',
    question: 'What does IPO stand for?',
    options: [
      'Initial Public Offering',
      'International Price Offer',
      'Internal Profit Organization',
      'Investment Portfolio Option'
    ],
    correctAnswer: 0,
    explanation: 'IPO stands for Initial Public Offering - when a private company offers its shares to the public for the first time to raise capital.'
  },
  {
    id: 2,
    category: 'Risk Management',
    difficulty: 'Easy',
    question: 'What is diversification in investing?',
    options: [
      'Investing all money in one stock',
      'Spreading investments across different assets',
      'Only buying government bonds',
      'Trading stocks daily'
    ],
    correctAnswer: 1,
    explanation: 'Diversification means spreading your investments across different types of assets (stocks, bonds, real estate) to reduce risk. Never put all eggs in one basket!'
  },
  {
    id: 3,
    category: 'Mutual Funds',
    difficulty: 'Medium',
    question: 'What is SIP in mutual funds?',
    options: [
      'Single Investment Plan',
      'Systematic Investment Plan',
      'Stock Investment Portfolio',
      'Savings Interest Program'
    ],
    correctAnswer: 1,
    explanation: 'SIP (Systematic Investment Plan) allows you to invest a fixed amount regularly in mutual funds. It promotes disciplined investing and rupee cost averaging.'
  },
  {
    id: 4,
    category: 'Financial Ratios',
    difficulty: 'Medium',
    question: 'What does P/E ratio measure?',
    options: [
      'Profit to Equity ratio',
      'Price to Earnings ratio',
      'Performance to Expectation ratio',
      'Portfolio to Expense ratio'
    ],
    correctAnswer: 1,
    explanation: 'P/E (Price-to-Earnings) ratio shows how much investors are willing to pay for each rupee of earnings. Lower P/E may indicate undervalued stock.'
  },
  {
    id: 5,
    category: 'Bonds',
    difficulty: 'Easy',
    question: 'What is a government bond?',
    options: [
      'A loan from government to citizens',
      'A loan from citizens to government',
      'A type of stock',
      'A savings account'
    ],
    correctAnswer: 1,
    explanation: 'Government bonds are debt securities where you lend money to the government and receive fixed interest payments. They are considered low-risk investments.'
  },
  {
    id: 6,
    category: 'Tax Planning',
    difficulty: 'Medium',
    question: 'Under Section 80C, what is the maximum tax deduction limit?',
    options: [
      '₹50,000',
      '₹1,00,000',
      '₹1,50,000',
      '₹2,00,000'
    ],
    correctAnswer: 2,
    explanation: 'Section 80C allows tax deduction up to ₹1,50,000 for investments in PPF, ELSS, life insurance premiums, and other specified instruments.'
  },
  {
    id: 7,
    category: 'Stock Market Basics',
    difficulty: 'Hard',
    question: 'What is a bull market?',
    options: [
      'When stock prices are falling',
      'When stock prices are rising',
      'When trading volume is low',
      'When interest rates increase'
    ],
    correctAnswer: 1,
    explanation: 'A bull market is when stock prices rise consistently over time, indicating investor optimism. The term comes from how a bull attacks - thrusting horns upward.'
  },
  {
    id: 8,
    category: 'Financial Ratios',
    difficulty: 'Hard',
    question: 'What is ROE (Return on Equity)?',
    options: [
      'Revenue over Expenses',
      'Net Income divided by Shareholder Equity',
      'Returns on Export',
      'Rate of Exchange'
    ],
    correctAnswer: 1,
    explanation: 'ROE measures how efficiently a company generates profit from shareholders\' equity. Higher ROE indicates better financial performance and management efficiency.'
  },
  {
    id: 9,
    category: 'Mutual Funds',
    difficulty: 'Hard',
    question: 'What is NAV in mutual funds?',
    options: [
      'Net Annual Value',
      'Net Asset Value',
      'New Account Verification',
      'National Average Value'
    ],
    correctAnswer: 1,
    explanation: 'NAV (Net Asset Value) is the per-unit market value of a mutual fund. It\'s calculated by dividing total assets minus liabilities by the number of outstanding units.'
  },
  {
    id: 10,
    category: 'Risk Management',
    difficulty: 'Medium',
    question: 'What is a stop-loss order?',
    options: [
      'An order to buy stocks',
      'An order to automatically sell if price drops to a certain level',
      'An order to hold stocks forever',
      'An order to cancel all trades'
    ],
    correctAnswer: 1,
    explanation: 'A stop-loss order automatically sells your stock when it reaches a predetermined price, limiting your potential losses. It\'s a key risk management tool.'
  },
  {
    id: 11,
    category: 'Tax Planning',
    difficulty: 'Easy',
    question: 'What is ELSS?',
    options: [
      'Equity Linked Savings Scheme',
      'Extra Long Savings System',
      'Electronic Loan Service',
      'Emergency Liquidity Support'
    ],
    correctAnswer: 0,
    explanation: 'ELSS (Equity Linked Savings Scheme) is a mutual fund that invests in equities and qualifies for tax deduction under Section 80C with a 3-year lock-in period.'
  }
];

export function InvestmentQuiz() {
  const [quizState, setQuizState] = useState<'welcome' | 'quiz' | 'results'>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [totalTimeElapsed, setTotalTimeElapsed] = useState(0);

  const startQuiz = () => {
    setQuizState('quiz');
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setQuestionStartTime(Date.now());
    setTotalTimeElapsed(0);
  };

  const handleAnswer = (selectedAnswer: number) => {
    const currentQuestion = questions[currentQuestionIndex];
    const timeTaken = Math.floor((Date.now() - questionStartTime) / 1000);
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect,
      timeTaken
    };

    const updatedAnswers = [...userAnswers, newAnswer];
    setUserAnswers(updatedAnswers);
    setTotalTimeElapsed(prev => prev + timeTaken);

    // Auto-advance after 2 seconds to show explanation
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setQuestionStartTime(Date.now());
      } else {
        setQuizState('results');
      }
    }, 2000);
  };

  const retakeQuiz = () => {
    setQuizState('welcome');
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setQuestionStartTime(Date.now());
    setTotalTimeElapsed(0);
  };

  if (quizState === 'welcome') {
    return <QuizWelcome onStart={startQuiz} totalQuestions={questions.length} />;
  }

  if (quizState === 'quiz') {
    return (
      <QuizQuestion
        question={questions[currentQuestionIndex]}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={questions.length}
        onAnswer={handleAnswer}
        userAnswer={userAnswers[currentQuestionIndex]}
      />
    );
  }

  return (
    <QuizResults
      questions={questions}
      userAnswers={userAnswers}
      totalTime={totalTimeElapsed}
      onRetake={retakeQuiz}
    />
  );
}
