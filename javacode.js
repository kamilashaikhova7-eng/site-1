let quiz = [{ question: 'Where is our main office located?', options: ['Almaty', "Astana", "Karagandy", "Kostanay"], answer: "Astana" }, { question: 'Does Almaty have our art galleries?', options: ['Yes', 'No'], answer: 'Yes' }, { question: 'Which art genre do we allow in our galleries?', options: ['Realism', "Abstract", "Academic art", "Futurism", 'Any genre'], answer: "Any genre" }, { question: 'What is our goal?', options: ['To gain more money', "To be a monopolist gallery", "To give opportunities to artists"], answer: "To give opportunities to artists" }, { question: 'Where did you learn about us?', options: ['Friends', 'Internet search', 'Our social media', 'Inside our galleries'] }, { question: 'Will you recommend us to your friends?', options: ['Yes!', "No."], answer: "Yes!" }]
const questionCont = document.getElementById('questionCont')
const answerCont = document.getElementsByTagName('h1')[1]
const Results = document.getElementsByClassName('Results')[0]
let currentquest = 0;
let opts = 0;
function Notes () {
    for (let i = 1; i <= quiz.length; i++) {
        if (!quiz[i-1].answer) continue;
        let note = document.createElement('p');
        note.style.fontSize="8px";
        note.style.display="flex";
        note.style.justifyContent='flex-end';
        note.innerHTML = 'Question number ' + i + ' gives points.';
        document.querySelector('.results-container').appendChild(note);
    }
}
function callquestion() {
    questionCont.innerHTML = quiz[currentquest].question;
    answerCont.innerHTML = '';
    let j = 0;
    while (j < quiz[currentquest].options.length) {
        let b = quiz[currentquest].options[j];
        answerCont.innerHTML += `<button class="answer-btn">${b}</button>`;
        j++;
    }

    let answers = document.querySelectorAll('.answer-btn')
    for (let i = 0; i < answers.length; i++) {
        answers[i].addEventListener('click', function (event) { if (answers[i].textContent == quiz[currentquest].answer) { opts++ }; if (currentquest != quiz.length - 1) { currentquest++; callquestion() } else { results(); let removing = document.getElementById("want"); removing.remove() }; })
    }
    function results() {
        answerCont.innerHTML = '';
        questionCont.innerHTML = 'Quiz completed!';
        switch (opts) {
            case 0:
            case 1:
                Results.innerHTML = 'Thank you for trying! Your result is ' + opts + ' correct answer. You got a <span class="discount">3%</span> discount.';
                let res = document.createElement('p');
                res.innerHTML = 'Contact us with your promocode: <span  class="discount">111</span>';
                document.querySelector('.results-container').appendChild(res);
                break;
            case 2:
            case 3:
                Results.innerHTML = 'These are good results! Your result is ' + opts + ' correct answers. You got a <span  class="discount">5%</span> discount.';
                let res1 = document.createElement('p');
                res1.innerHTML = 'Contact us with your promocode: <span  class="discount">222</span>';
                document.querySelector('.results-container').appendChild(res1);
                break;
            case 4:
            case 5:
                Results.innerHTML = 'Wow! Thank you for knowing us. Your result is ' + opts + ' correct answers. You got a <span class="discount">10%</span> discount.';
                let res2 = document.createElement('p');
                res2.innerHTML = 'Contact us with your promocode: <span  class="discount">333</span>';
                document.querySelector('.results-container').appendChild(res2);
                break;
        }
    }
}
Notes()
callquestion()

function changetheme() {
    document.body.classList.toggle('dark-mode')
}