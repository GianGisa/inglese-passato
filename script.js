const exercisesData = [
    /*{
        id: 1,
        title: "Riordina le parole per formare domande (al Past Simple)",
        instructions: "Metti le parole nell'ordine corretto per costruire la domanda al passato. Digita la frase completa.",
        type: "reorder",
        questions: [
            { words: ["to wear", "have", "at", "did", "What", "you", "school", "yesterday", "?"], answer: "What did you have to wear at school yesterday?", alternatives: ["What did you have to wear yesterday at school?"] },
            { words: ["could", "when", "swim", "you", "five", "you", "were", "?"], answer: "Could you swim when you were five?" },
            { words: ["did", "movie", "What", "watch", "night", "last", "Leo", "?"], answer: "What movie did Leo watch last night?" },
            { words: ["library", "in", "we", "Why", "have to", "quiet", "did", "be", "the", "?"], answer: "Why did we have to be quiet in the library?" }
        ]
    },*/
    {
        id: 1,
        title: "Scrivi la domanda per la parte in grassetto (al Past Simple)",
        instructions: "Formula una domanda corretta al passato che abbia come risposta la parte evidenziata in grassetto.",
        type: "formation",
        questions: [
            { prompt: "Sam went <b>to Milan</b> last weekend.", answer: "Where did Sam go last weekend?" },
            { prompt: "We had to finish <b>this project</b> before Friday.", answer: "What did you have to finish before Friday?", alternatives: ["What did we have to finish before Friday?"] },
            { prompt: "Clara could play <b>the guitar and the piano</b> when she was young.", answer: "What could Clara play when she was young?", alternatives: ["What instruments could Clara play when she was young?", "What musical instruments could Clara play when she was young?"] },
            { prompt: "They had to wear <b>a helmet</b> on the construction site.", answer: "What did they have to wear on the construction site?" }
        ]
    },
    {
        id: 2,
        title: "Completa le frasi con i verbi tra parentesi (al Past Simple)",
        instructions: "Usa il Past Simple oppure could / couldn't / had to / didn't have to a seconda del contesto.",
        type: "fill",
        questions: [
            { 
                prompt: "Last Sunday my brother [blank](not / can) come to the park because he [blank](have to) study for a history test.",
                answers: ["couldn't", "had to"]
            },
            { 
                prompt: "You [blank](not / have to) press that button yesterday because the machine was already on.",
                answers: ["didn't have to"]
            },
            { 
                prompt: "When I [blank](be) a child, I [blank](can) ride a bike without training wheels, but I [blank](not / can) skate.",
                answers: ["was", "could", "couldn't"]
            },
            { 
                prompt: "Yesterday morning we [blank](wake up) early because we [blank](have to) catch the 7:30 train.",
                answers: ["woke up", "had to"]
            }
        ]
    },
    /*{
        id: 4,
        title: "Riordina le parole per formare domande (al Past Simple)",
        instructions: "Metti le parole nell'ordine corretto per costruire domande al passato.",
        type: "reorder",
        questions: [
            { words: ["to stay", "did", "have", "late", "why", "yesterday", "you", "?"], answer: "Why did you have to stay late yesterday?" },
            { words: ["wear", "museum", "did", "visitors", "what", "have to", "in", "the", "?"], answer: "What did visitors have to wear in the museum?", alternatives: ["What did visitors in the museum have to wear?"] },
            { words: ["phone", "during", "use", "could", "lesson", "we", "the", "our", "?"], answer: "Could we use our phone during the lesson?", alternatives: ["Could we use our phones during the lesson?"] },
            { words: ["work", "have", "Sunday", "to", "did", "last", "Luke", "?"], answer: "Did Luke have to work last Sunday?" }
        ]
    },*/
    {
        id: 3,
        title: "Scrivi la domanda per la parte in grassetto (al Past Simple)",
        instructions: "Formula una domanda corretta al passato che abbia come risposta la parte evidenziata in grassetto.",
        type: "formation",
        questions: [
            { prompt: "Emma didn't have to <b>get up early</b> last Saturday.", answer: "What didn't Emma have to do last Saturday?" },
            { prompt: "You couldn't park here <b>because it was a fire lane</b>.", answer: "Why couldn't you park here?", alternatives: ["Why couldn't I park here?", "Why couldn't you park there?", "Why couldn't I park there?"] },
            { prompt: "They had to cancel the match <b>because of the heavy rain</b>.", answer: "Why did they have to cancel the match?" },
            { prompt: "Liam could speak <b>three</b> languages fluently.", answer: "How many languages could Liam speak fluently?" }
        ]
    },
    {
        id: 4,
        title: "Completa le frasi con i verbi tra parentesi (al Past Simple)",
        instructions: "Attenzione alle sfumature al passato tra mancanza di obbligo (didn't have to), obbligo (had to) e possibilità/divieto (could / couldn't).",
        type: "fill",
        questions: [
            { 
                prompt: "Yesterday it was a free-entry day at the gallery, so we [blank](not / have to) buy a ticket, but we [blank](not / can) take photos with flash.",
                answers: ["didn't have to", "couldn't"]
            },
            { 
                prompt: "Last night I [blank](not / can) sleep well because the neighbours [blank](have to) move heavy furniture upstairs.",
                answers: ["couldn't", "had to"]
            },
            { 
                prompt: "Last week students [blank](have to) hand in their essays by Friday, and they [blank](not / can) copy from the internet.",
                answers: ["had to", "couldn't"]
            },
            { 
                prompt: "When Maya lived in London, she [blank](can) walk everywhere, so she [blank](not / have to) take the bus.",
                answers: ["could", "didn't have to"]
            }
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('exercises-container');

    exercisesData.forEach((exercise, exIndex) => {
        const section = document.createElement('div');
        section.className = 'exercise-section';
        section.id = `exercise-${exIndex}`;

        const title = document.createElement('h2');
        title.textContent = `${exercise.id}. ${exercise.title}`;
        section.appendChild(title);

        const instructions = document.createElement('p');
        instructions.className = 'instructions';
        instructions.textContent = exercise.instructions;
        section.appendChild(instructions);

        exercise.questions.forEach((q, qIndex) => {
            const questionDiv = document.createElement('div');
            questionDiv.className = 'question';
            questionDiv.dataset.exIndex = exIndex;
            questionDiv.dataset.qIndex = qIndex;

            const qText = document.createElement('div');
            qText.className = 'question-text';
            
            if (exercise.type === 'reorder') {
                qText.innerHTML = `Words: <em>${q.words.join(' / ')}</em>`;
            } else if (exercise.type === 'formation') {
                qText.innerHTML = `Sentence: "${q.prompt}"`;
            } else if (exercise.type === 'fill') {
                // Replace [blank] with an input element
                let promptHtml = q.prompt.replace(/\[blank\]/g, '<input type="text" class="q-input-inline" placeholder="?" />');
                qText.innerHTML = promptHtml;
            }
            
            questionDiv.appendChild(qText);

            const inputGroup = document.createElement('div');
            inputGroup.className = 'input-group';

            if (exercise.type !== 'fill' && exercise.type !== 'reorder' && exercise.type !== 'formation') {
                 // This part is for previous types that used standard single inputs
                 // but actually the logic is now mostly handled in-line for 'fill'
                 // and direct inputs for others.
            }

            // For single input types (reorder/formation/others)
            if (exercise.type === 'reorder' || exercise.type === 'formation') {
                const input = document.createElement('input');
                input.type = 'text';
                input.className = 'q-input-single';
                input.placeholder = 'Your answer...';
                inputGroup.appendChild(input);
                questionDiv.appendChild(inputGroup);
            }

            const feedback = document.createElement('div');
            feedback.className = 'feedback';
            questionDiv.appendChild(feedback);

            const solution = document.createElement('div');
            solution.className = 'solution-text';
            solution.textContent = `Correct answer: ${exercise.type === 'reorder' ? q.answer : (exercise.type === 'formation' ? q.answer : q.answers.join(' ... '))}`;
            questionDiv.appendChild(solution);

            section.appendChild(questionDiv);
        });

        const buttonGroup = document.createElement('div');
        buttonGroup.className = 'button-group';

        const btnCheck = document.createElement('button');
        btnCheck.textContent = 'Verifica esercizio';
        btnCheck.className = 'btn-check';
        btnCheck.onclick = () => checkExercise(exIndex);

        const btnSolution = document.createElement('button');
        btnSolution.textContent = 'Mostra soluzioni';
        btnSolution.className = 'btn-solution';
        btnSolution.onclick = () => showSolutions(exIndex);

        buttonGroup.appendChild(btnCheck);
        buttonGroup.appendChild(btnSolution);
        section.appendChild(buttonGroup);

        container.appendChild(section);
    });
});

// Uniforma le risposte: apostrofi del telefono, spazi doppi, punteggiatura finale, forme estese
function normalize(text) {
    return text
        .toLowerCase()
        .replace(/[\u2018\u2019\u00b4`]/g, "'")
        .replace(/\bcould not\b/g, "couldn't")
        .replace(/\bdid not\b/g, "didn't")
        .replace(/[?.!]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function checkExercise(exIndex) {
    const exercise = exercisesData[exIndex];
    const section = document.getElementById(`exercise-${exIndex}`);
    const questions = section.querySelectorAll('.question');

    questions.forEach((qDiv, qIndex) => {
        const qData = exercise.questions[qIndex];
        const feedback = qDiv.querySelector('.feedback');
        let isCorrect = true;

        if (exercise.type === 'reorder' || exercise.type === 'formation') {
            const input = qDiv.querySelector('.q-input-single');
            const accepted = [qData.answer, ...(qData.alternatives || [])].map(normalize);

            if (!accepted.includes(normalize(input.value))) {
                isCorrect = false;
            }
        } else if (exercise.type === 'fill') {
            const inputs = qDiv.querySelectorAll('.q-input-inline');
            const userAnswers = Array.from(inputs).map(i => normalize(i.value));
            
            for (let i = 0; i < qData.answers.length; i++) {
                if (userAnswers[i] !== normalize(qData.answers[i])) {
                    isCorrect = false;
                    break;
                }
            }
        }

        if (isCorrect) {
            feedback.textContent = '✓ Corretto!';
            feedback.className = 'feedback correct';
        } else {
            feedback.textContent = '✗ Errato, riprova.';
            feedback.className = 'feedback incorrect';
        }
    });
}

function showSolutions(exIndex) {
    const exercise = exercisesData[exIndex];
    const section = document.getElementById(`exercise-${exIndex}`);
    const solutions = section.querySelectorAll('.solution-text');
    solutions.forEach(s => s.style.display = 'block');
}
