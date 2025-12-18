const questions = [
    {
        question: "Qual é a configuração eletrônica correta para o átomo de Cálcio (Z = 20) no seu estado fundamental?",
        answers: [
            {id: 1, text: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s²", correct: true},
            {id: 2, text: "1s² 2s² 2p⁶ 3s² 3p⁶", correct: false},
            {id: 3, text: "1s² 2s² 2p⁶ 3s²", correct: false},
            {id: 4, text: "1s² 2s² 2p⁶", correct: false}
        
        ]
    },
    {question: "A configuração eletrônica do íon Fe^3+ (Z = 26) é:",
        answers: [
            {id: 1, text: "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶", correct: false},
            {id: 2, text: "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵", correct: true},
            {id: 3, text: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s²", correct: false},
            {id: 4, text: "1s² 2s² 2p⁶ 3s² 3p⁶", correct: false}   
        ]
    },
    {question: "Quantos elétrons de valência possui o elemento Nitrogênio (Z = 7)?",
        answers: [
            {id: 1, text: "3", correct: false},
            {id: 2, text: "5", correct: true},
            {id: 3, text: "7", correct: false},
            {id: 4, text: "2", correct: false}
        ]
    },
    {question: "Qual é o nome correto para o complexo [Co(NH3)6]Cl3?",
        answers: [
            {id: 1, text: "Hexaaminocobalto(II) cloreto(II)", correct: false},
            {id: 2, text: "Hexaaminocobalto(II) cloreto", correct: false},
            {id: 3, text: "cloreto(III) de Hexaaminocobalto(III)", correct: false},
            {id: 4, text: "cloreto de Hexaamincobalto(III) ", correct: true } 
        ]
    },
    {question: "Quando o complexo é um ânion (carga negativa), qual sufixo deve ser adicionado ao nome do metal central?",
        answers: [
            {id: 1, text: "-ico", correct: false},
            {id: 2, text: "-oso", correct: false},
            {id: 3, text: "-ato", correct: true},
            {id: 4, text: "-eto", correct: false}
        ]
    },
    {question: "Como se chama o ligante H₂O na nomenclatura de coordenação?",
        answers: [
            {id: 1, text:  "Hidróxo", correct: false},
            {id: 2, text: "Aqua", correct: true},
            {id: 3, text: "Óxido", correct: false},
            {id: 4, text: "Peróxido", correct: false}
        ]
    },
    {question: "Na presença de múltiplos ligantes diferentes, qual a regra para a ordem de escrita no nome?",
        answers: [
            {id: 1, text: "Ordem alfabética dos nomes dos ligantes", correct: true},
            {id: 2, text: "Ordem de tamanho dos ligantes", correct: false},
            {id: 3, text: "Ordem de carga dos ligantes", correct: false},
            {id: 4, text: "Ordem de complexidade dos ligantes", correct: false}
        
        ]
    },
    {question: "Qual o Nox do Platina no complexo [Pt(NH3)2Cl2]?",
        answers: [
            {id: 1, text: "0", correct: false},
            {id: 2, text: "+4", correct: false},
            {id: 3, text: "+2", correct: true},
            {id: 4, text: "+3", correct: false}  
        ]
    },
    {question: "Qual é a principal característica que define um ligante como bidentado?",
        answers: [
            {id: 1, text: "Possui dois átomos doadores que se ligam ao metal central", correct: true},
            {id: 2, text: "Possui dois grupos funcionais diferentes", correct: false},
            {id: 3, text: "Pode doar dois pares de elétrons a qualquer metal", correct: false},
            {id: 4, text: "É sempre um íon negativo", correct: false}
        ]
    },
    {question: "Um átomo que termina sua distribuição em $3p^4$ está localizado em qual posição?",
        answers: [
            {id: 1, text: "Período 2, Grupo 16", correct: false},
            {id: 2, text: "Período 3, Grupo 16", correct: true},
            {id: 3, text: "Período 3, Grupo 14", correct: false},
            {id: 4, text: "Período 4, Grupo 16", correct: false}
        ]
    }
]
const questionElement = document.getElementById("question");
const answersButtons = document.getElementById("answers-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;  

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Próxima";
    showQuestion();
}

function resetState() {
    nextButton.style.display = "none";
    while (answersButtons.firstChild) {
        answersButtons.removeChild(answersButtons.firstChild);
    }
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.dataset.id = answer.id;
        button.classList.add("btn");
        button.addEventListener("click", selectAnswer);
        answersButtons.appendChild(button);
    })
}

function selectAnswer(e) {
  answers = questions[currentQuestionIndex].answers;
  const correctAnswer = answers.filter((answer) => answer.correct == true)[0];

  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.id == correctAnswer.id;

  if (isCorrect) { 
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
}
Array.from(answersButtons.children).forEach((button) => {
    button.disabled = true;
});
nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `Você pontuou ${score} de ${questions.length}!`;
    nextButton.innerHTML = "Jogar novamente";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
    })

startQuiz();