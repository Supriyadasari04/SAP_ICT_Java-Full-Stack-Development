const quizData = [
            {
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "High Tech Modern Language",
                    "Hyper Transfer Markup Language",
                    "Home Tool Markup Language"
                ],
                answer: 0
            },
            {
                question: "Which programming language is known as the 'language of the web'?",
                options: [
                    "Python",
                    "Java",
                    "JavaScript",
                    "C++"
                ],
                answer: 2
            },
            {
                question: "What does CSS stand for?",
                options: [
                    "Computer Style Sheets",
                    "Creative Style System",
                    "Cascading Style Sheets",
                    "Colorful Style Sheets"
                ],
                answer: 2
            },
            {
                question: "Which of these is NOT a JavaScript framework?",
                options: [
                    "React",
                    "Angular",
                    "Vue",
                    "Django"
                ],
                answer: 3
            },
            {
                question: "What is the purpose of the 'git' version control system?",
                options: [
                    "To design websites",
                    "To track changes in source code during development",
                    "To manage databases",
                    "To write documentation"
                ],
                answer: 1
            }
        ];

        let currentQuestion = 0;
        let score = 0;
        let userAnswers = new Array(quizData.length).fill(null);
        let quizCompleted = false;
        let startTime = new Date();
        let timerInterval;

        const questionNumberElement = document.getElementById('question-number');
        const questionTextElement = document.getElementById('question-text');
        const optionsContainerElement = document.getElementById('options-container');
        const prevBtnElement = document.getElementById('prev-btn');
        const nextBtnElement = document.getElementById('next-btn');
        const submitBtnElement = document.getElementById('submit-btn');
        const quizContentElement = document.getElementById('quiz-content');
        const resultContainerElement = document.getElementById('result-container');
        const finalScoreElement = document.getElementById('final-score');
        const scorePercentageElement = document.getElementById('score-percentage');
        const resultMessageElement = document.getElementById('result-message');
        const feedbackContainerElement = document.getElementById('feedback-container');
        const restartBtnElement = document.getElementById('restart-btn');
        const totalQuestionsElement = document.getElementById('total-questions');
        const currentScoreElement = document.getElementById('current-score');
        const maxScoreElement = document.getElementById('max-score');
        const timerElement = document.getElementById('timer');
        const quizProgressElement = document.getElementById('quiz-progress');
        const scoreCircleElement = document.getElementById('score-circle');

        function initQuiz() {
            totalQuestionsElement.textContent = quizData.length;
            maxScoreElement.textContent = quizData.length;
            updateTimer();
            startTimer();
            loadQuestion();
            updateProgressBar();
        }

        function startTimer() {
            timerInterval = setInterval(updateTimer, 1000);
        }

        function updateTimer() {
            const currentTime = new Date();
            const timeDiff = Math.floor((currentTime - startTime) / 1000);
            const minutes = Math.floor(timeDiff / 60);
            const seconds = timeDiff % 60;
            timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }

        function updateProgressBar() {
            const progress = ((currentQuestion + 1) / quizData.length) * 100;
            quizProgressElement.style.width = `${progress}%`;
        }

        function loadQuestion() {
            const question = quizData[currentQuestion];
            
            questionNumberElement.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
            questionTextElement.textContent = question.question;
            
            optionsContainerElement.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionElement = document.createElement('div');
                optionElement.classList.add('option');
                
                if (userAnswers[currentQuestion] === index) {
                    optionElement.classList.add('selected');
                }
                
                if (quizCompleted) {
                    if (index === question.answer) {
                        optionElement.classList.add('correct');
                    } else if (userAnswers[currentQuestion] === index && index !== question.answer) {
                        optionElement.classList.add('incorrect');
                    }
                }
                
                optionElement.innerHTML = `
                    <div class="option-letter">${String.fromCharCode(65 + index)}</div>
                    <div class="option-text">${option}</div>
                `;
                
                optionElement.addEventListener('click', () => selectOption(index));
                optionsContainerElement.appendChild(optionElement);
            });
            
            prevBtnElement.style.display = currentQuestion === 0 ? 'none' : 'flex';
            
            if (currentQuestion === quizData.length - 1) {
                nextBtnElement.style.display = 'none';
                submitBtnElement.style.display = 'flex';
            } else {
                nextBtnElement.style.display = 'flex';
                submitBtnElement.style.display = 'none';
            }
            
            currentScoreElement.textContent = score;
            
            updateProgressBar();
        }

        function selectOption(optionIndex) {
            if (quizCompleted) return;
            
            userAnswers[currentQuestion] = optionIndex;
            
            const question = quizData[currentQuestion];
            const wasPreviouslyCorrect = userAnswers[currentQuestion] !== null && 
                                         userAnswers[currentQuestion] === question.answer;
            
            if (optionIndex === question.answer && !wasPreviouslyCorrect) {
                score++;
            } else if (optionIndex !== question.answer && wasPreviouslyCorrect) {
                score--;
            }
            
            loadQuestion();
        }

        prevBtnElement.addEventListener('click', () => {
            if (currentQuestion > 0) {
                currentQuestion--;
                loadQuestion();
            }
        });

        nextBtnElement.addEventListener('click', () => {
            if (currentQuestion < quizData.length - 1) {
                currentQuestion++;
                loadQuestion();
            }
        });

        submitBtnElement.addEventListener('click', () => {
            submitQuiz();
        });

        function submitQuiz() {
            quizCompleted = true;
            clearInterval(timerInterval);
            
            let finalScore = 0;
            userAnswers.forEach((answer, index) => {
                if (answer === quizData[index].answer) {
                    finalScore++;
                }
            });
            
            quizContentElement.style.display = 'none';
            resultContainerElement.style.display = 'block';
            
            const percentage = Math.round((finalScore / quizData.length) * 100);
            
            finalScoreElement.textContent = `${finalScore}/${quizData.length}`;
            scorePercentageElement.textContent = `${percentage}%`;
            
            scoreCircleElement.style.setProperty('--percentage', `${percentage}%`);
            
            let message = "";
            if (percentage >= 90) {
                message = "Outstanding! You're a true expert!";
            } else if (percentage >= 70) {
                message = "Great job! You have good knowledge!";
            } else if (percentage >= 50) {
                message = "Good effort! Keep learning!";
            } else {
                message = "You can do better! Try again.";
            }
            
            resultMessageElement.textContent = message;
            
            generateFeedback(finalScore);
        }

        function generateFeedback(finalScore) {
            feedbackContainerElement.innerHTML = '<h3>Quiz Review</h3>';
            
            quizData.forEach((question, index) => {
                const feedbackItem = document.createElement('div');
                feedbackItem.classList.add('feedback-item');
                
                const userAnswerIndex = userAnswers[index];
                const isCorrect = userAnswerIndex === question.answer;
                
                let answerStatus = '';
                let userAnswerText = 'Not answered';
                let correctAnswerText = question.options[question.answer];
                
                if (userAnswerIndex !== null) {
                    userAnswerText = question.options[userAnswerIndex];
                    answerStatus = isCorrect ? 
                        `<span style="color: #4caf50;"><i class="fas fa-check-circle"></i> Correct</span>` : 
                        `<span style="color: #f44336;"><i class="fas fa-times-circle"></i> Incorrect</span>`;
                } else {
                    answerStatus = `<span style="color: #ff9800;"><i class="fas fa-question-circle"></i> Not answered</span>`;
                }
                
                feedbackItem.innerHTML = `
                    <div class="feedback-question">${index + 1}. ${question.question}</div>
                    <div class="feedback-answer">
                        <div>Your answer: <span class="${isCorrect ? 'correct-answer' : 'user-answer'}">${userAnswerText}</span></div>
                        ${!isCorrect && userAnswerIndex !== null ? 
                            `<div>Correct answer: <span class="correct-answer">${correctAnswerText}</span></div>` : ''}
                    </div>
                    <div>${answerStatus}</div>
                `;
                
                feedbackContainerElement.appendChild(feedbackItem);
            });
        }

        restartBtnElement.addEventListener('click', () => {
            currentQuestion = 0;
            score = 0;
            userAnswers = new Array(quizData.length).fill(null);
            quizCompleted = false;
            startTime = new Date();
            
            quizContentElement.style.display = 'block';
            resultContainerElement.style.display = 'none';
            
            startTimer();
            
            loadQuestion();
        });

        window.addEventListener('DOMContentLoaded', initQuiz);