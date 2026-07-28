const questions = [
    {
        question: "Como as empresas usarão a IA no mercado de trabalho?",
        options: [
            { text: "Para automatizar tudo e demitir a maioria dos humanos.", type: "ruim" },
            { text: "Como assistente para reduzir a jornada humana para 4 dias semanais.", type: "bom" }
        ]
    },
    {
        question: "Quem controlará as IAs mais avançadas do mundo?",
        options: [
            { text: "Grandes corporações monopolistas visando apenas o lucro.", type: "ruim" },
            { text: "Organizações globais abertas e reguladas democraticamente.", type: "bom" }
        ]
    },
    {
        question: "Qual será o impacto da IA na criação de conteúdo e arte?",
        options: [
            { text: "Saturação de deepfakes, desinformação e morte da originalidade.", type: "ruim" },
            { text: "Novas formas de expressão e democratização da criatividade.", type: "bom" }
        ]
    },
    {
        question: "Como a IA afetará a privacidade individual?",
        options: [
            { text: "Vigilância em massa constante e previsão de comportamentos.", type: "ruim" },
            { text: "Criptografia avançada protegendo dados contra vazamentos.", type: "bom" }
        ]
    },
    {
        question: "O que acontecerá quando a IA atingir a inteligência geral (AGI)?",
        options: [
            { text: "Perda de controle humano e obsolescência da nossa espécie.", type: "ruim" },
            { text: "Cura de doenças raras e solução da crise climática global.", type: "bom" }
        ]
    }
];

let currentQuestionIndex = 0;
let score = { bom: 0, ruim: 0 };
let selectedOption = null;

const quizContainer = document.getElementById('quiz');
const nextButton = document.getElementById('next-btn');
const resultContainer = document.getElementById('result');
const resultText = document.getElementById('result-text');

function startQuiz() {
    currentQuestionIndex = 0;
    score = { bom: 0, ruim: 0 };
    showQuestion(questions[currentQuestionIndex]);
}

function showQuestion(question) {
    quizContainer.innerHTML = '';
    selectedOption = null;
    nextButton.classList.add('hidden');

    const questionElement = document.createElement('div');
    questionElement.className = 'question-title';
    questionElement.innerText = question.question;
    quizContainer.appendChild(questionElement);

    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'options-container';

    question.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option.text;
        button.className = 'option-btn';
        button.addEventListener('click', () => selectOption(button, option.type));
        optionsContainer.appendChild(button);
    });

    quizContainer.appendChild(optionsContainer);
}

function selectOption(button, type) {
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
    
    button.classList.add('selected');
    selectedOption = type;
    nextButton.classList.remove('hidden');
}

nextButton.addEventListener('click', () => {
    if (selectedOption) {
        score[selectedOption]++;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion(questions[currentQuestionIndex]);
    } else {
        showResult();
    }
});

function showResult() {
    quizContainer.classList.add('hidden');
    nextButton.classList.add('hidden');
    resultContainer.classList.remove('hidden');

    const totalQuestions = questions.length;
    const ruimPercentage = (score.ruim / totalQuestions) * 100;

    // Se o usuário responder 60% ou mais de opções ruins (3 de 5 perguntas)
    if (ruimPercentage >= 60) {
        resultText.innerHTML = `
            <span class="future-bad">DISTOPIA TECNOLÓGICA (Pessimista)</span><br><br>
            Suas escolhas indicam um futuro sombrio. A inteligência artificial concentrou poder nas mãos de poucos, gerando desemprego em massa e vigilância extrema. A linha entre a verdade e a mentira desapareceu, e a humanidade se tornou dependente de sistemas que já não consegue controlar.
        `;
    } else {
        resultText.innerHTML = `
            <span class="future-good">UTOPIA DIGITAL (Otimista / Muito Bom)</span><br><br>
            Suas escolhas apontam para uma era de ouro. A IA se tornou a maior aliada da humanidade, eliminando trabalhos repetitivos e permitindo que as pessoas foquem na arte, ciência e lazer. Doenças foram erradicadas e a governança global agora é justa, transparente e voltada ao bem-estar comum.
        `;
    }
}

startQuiz();
