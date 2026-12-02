// Mini-Project: Interactive Quiz - click or press 1-4 to answer, 5-minute timer with auto-submit, progress bar, validation before submit, results with review
// Note: the slide suggests a useEffect timer, but useEffect is only taught in week 5 (5.1).
// Here the timer starts from the Start button's click handler with setInterval instead.
import { useState } from 'react'

const questions = [
  {
    id: 1,
    question: 'What is the capital of France?',
    options: ['London', 'Berlin', 'Paris', 'Madrid'],
    correct: 2,
  },
  {
    id: 2,
    question: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    correct: 1,
  },
  {
    id: 3,
    question: 'Which React hook is used to add state to a component?',
    options: ['useState', 'useRoute', 'useProps', 'useClick'],
    correct: 0,
  },
  {
    id: 4,
    question: 'Which event fires when a key is pressed down?',
    options: ['onClick', 'onChange', 'onSubmit', 'onKeyDown'],
    correct: 3,
  },
  {
    id: 5,
    question: 'What is the capital of Malaysia?',
    options: ['Kuala Lumpur', 'Penang', 'Johor Bahru', 'Kota Kinabalu'],
    correct: 0,
  },
]

const QUIZ_SECONDS = 300 // 5 minutes

function QuizApp() {
  const [hasStarted, setHasStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(QUIZ_SECONDS)
  const [timerId, setTimerId] = useState(null)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  const startQuiz = () => {
    const startTime = Date.now()
    const id = setInterval(() => {
      const secondsLeft = QUIZ_SECONDS - Math.floor((Date.now() - startTime) / 1000)
      if (secondsLeft <= 0) {
        clearInterval(id)
        setTimeLeft(0)
        setIsSubmitted(true) // automatic submission when time is up
      } else {
        setTimeLeft(secondsLeft)
      }
    }, 1000)
    setTimerId(id)
    setHasStarted(true)
  }

  const handleAnswerSelect = (optionIndex) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: optionIndex })
    setError('')
  }

  // Keys 1-4 pick an answer, arrow keys move between questions
  const handleKeyDown = (e) => {
    if (isSubmitted) return
    if (['1', '2', '3', '4'].includes(e.key)) {
      handleAnswerSelect(Number(e.key) - 1)
    } else if (e.key === 'ArrowRight' && currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else if (e.key === 'ArrowLeft' && currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    // Validation: every question must be answered before submitting
    const unanswered = questions.length - Object.keys(selectedAnswers).length
    if (unanswered > 0) {
      setError(`Please answer all questions first. ${unanswered} left.`)
      return
    }
    clearInterval(timerId)
    setIsSubmitted(true)
  }

  const restartQuiz = () => {
    clearInterval(timerId)
    setHasStarted(false)
    setCurrentQuestion(0)
    setSelectedAnswers({})
    setTimeLeft(QUIZ_SECONDS)
    setIsSubmitted(false)
    setError('')
  }

  const answeredCount = Object.keys(selectedAnswers).length
  const progress = (answeredCount / questions.length) * 100
  const score = questions.filter((q, index) => selectedAnswers[index] === q.correct).length
  const minutes = Math.floor(timeLeft / 60)
  const seconds = String(timeLeft % 60).padStart(2, '0')

  if (!hasStarted) {
    return (
      <div>
        <h2>Quiz</h2>
        <p>{questions.length} questions, 5 minutes. Use the mouse or keys 1-4 to answer.</p>
        <button onClick={startQuiz}>Start Quiz</button>
      </div>
    )
  }

  // Results screen with score and review
  if (isSubmitted) {
    return (
      <div>
        <h2>Results</h2>
        {timeLeft === 0 && <p>Time is up! Your answers were submitted automatically.</p>}
        <h3>
          Score: {score} / {questions.length}
        </h3>
        <ol>
          {questions.map((q, index) => {
            const chosen = selectedAnswers[index]
            const isCorrect = chosen === q.correct
            return (
              <li key={q.id} style={{ color: isCorrect ? 'green' : 'red' }}>
                {q.question}
                <br />
                Your answer: {chosen !== undefined ? q.options[chosen] : 'No answer'}
                {!isCorrect && <> | Correct answer: {q.options[q.correct]}</>}
              </li>
            )
          })}
        </ol>
        <button onClick={restartQuiz}>Try Again</button>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div tabIndex={0} onKeyDown={handleKeyDown} style={{ outline: 'none', maxWidth: '500px' }}>
      <h2>Quiz</h2>
      <p style={{ color: timeLeft < 60 ? 'red' : 'black' }}>
        Time left: {minutes}:{seconds}
      </p>

      {/* Progress bar */}
      <div style={{ background: '#eee', height: '10px', borderRadius: '5px' }}>
        <div
          style={{
            width: `${progress}%`,
            background: '#28a745',
            height: '100%',
            borderRadius: '5px',
            transition: 'width 0.3s',
          }}
        />
      </div>
      <p>
        Answered {answeredCount} of {questions.length}
      </p>

      <h3>
        Question {currentQuestion + 1}: {question.question}
      </h3>
      {question.options.map((option, index) => (
        <button
          key={option}
          onClick={() => handleAnswerSelect(index)}
          style={{
            display: 'block',
            margin: '6px 0',
            width: '100%',
            textAlign: 'left',
            backgroundColor: selectedAnswers[currentQuestion] === index ? '#007bff' : '#f0f0f0',
            color: selectedAnswers[currentQuestion] === index ? 'white' : 'black',
          }}
        >
          {index + 1}. {option}
        </button>
      ))}

      <div>
        <button
          onClick={() => setCurrentQuestion(currentQuestion - 1)}
          disabled={currentQuestion === 0}
        >
          Previous
        </button>
        <button
          onClick={() => setCurrentQuestion(currentQuestion + 1)}
          disabled={currentQuestion === questions.length - 1}
        >
          Next
        </button>
        <button onClick={handleSubmit}>Submit</button>
      </div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <small>Click the quiz area first to use the keyboard (1-4 answer, ← → move).</small>
    </div>
  )
}

export default QuizApp
