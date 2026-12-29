
let learnedWords = 0;

const learnBtn = document.getElementById("learnBtn");

learnBtn.addEventListener("click", function () {
    learnedWords++;
    document.getElementById("wordCount").textContent = learnedWords;
    learnBtn.textContent = "Learned ✓";
    learnBtn.disabled = true;
});

// SENTENCE CHALLENGE - QUESTION BANK

const questions = [
    {l:"A2",s:"I usually _____ breakfast at 8 AM.",o:["have","make","do","take"],a:0,e:"Have breakfast = kahvaltı yapmak."},
    {l:"A2",s:"She _____ to school every day.",o:["go","goes","going","gone"],a:1,e:"She ile geniş zamanda goes kullanılır."},
    {l:"A2",s:"There isn't _____ milk in the fridge.",o:["some","many","any","few"],a:2,e:"Olumsuz cümlelerde any kullanılır."},
    {l:"A2",s:"I am interested _____ music.",o:["on","at","in","for"],a:2,e:"Interested in = bir şeyle ilgilenmek."},
    {l:"A2",s:"We _____ a movie yesterday.",o:["watch","watched","watching","watches"],a:1,e:"Yesterday geçmiş zamanı belirtir."},
    {l:"A2",s:"He is _____ than his brother.",o:["tall","taller","tallest","more tall"],a:1,e:"Than ile karşılaştırma yapılır."},
    {l:"A2",s:"You _____ wear a seatbelt in a car.",o:["should","might","would","could"],a:0,e:"Should tavsiye ve gereklilik bildirir."},
    {l:"A2",s:"I have lived here _____ 2020.",o:["for","since","during","from"],a:1,e:"Since belirli bir başlangıç zamanı verir."},
    {l:"A2",s:"She _____ cooking right now.",o:["is","are","am","be"],a:0,e:"She is cooking: şimdiki zaman."},
    {l:"A2",s:"If it rains, we _____ stay home.",o:["will","would","did","have"],a:0,e:"First conditional yapısında will kullanılır."},
    {l:"A2",s:"I need _____ my homework.",o:["finish","finishing","to finish","finished"],a:2,e:"Need to do something yapısı kullanılır."},
    {l:"A2",s:"This book belongs _____ me.",o:["at","to","for","with"],a:1,e:"Belong to = ait olmak."},
    {l:"A2",s:"They _____ dinner when I arrived.",o:["have","had","were having","are having"],a:2,e:"Geçmişte devam eden eylem: were having."},
    {l:"A2",s:"There are _____ apples on the table.",o:["much","a little","a few","any"],a:2,e:"Apples sayılabilir çoğul isimdir."},
    {l:"A2",s:"I have never _____ to London.",o:["be","been","being","was"],a:1,e:"Present perfect ile been kullanılır."},
    {l:"A2",s:"Could you _____ me your pen?",o:["lend","borrow","owe","keep"],a:0,e:"Lend = ödünç vermek."},
    {l:"A2",s:"My sister is good _____ maths.",o:["in","on","at","for"],a:2,e:"Good at = bir konuda iyi olmak."},
    {l:"A2",s:"We _____ visit our grandparents next week.",o:["are going to","went","have","were"],a:0,e:"Are going to gelecek planını anlatır."},
    {l:"A2",s:"I was tired, _____ I went to bed early.",o:["because","but","so","although"],a:2,e:"So sonuç bildiren bağlaçtır."},
    {l:"A2",s:"This is the _____ restaurant in town.",o:["good","better","best","well"],a:2,e:"The best üstünlük derecesidir."},
    {l:"B1",s:"I want to _____ my English skills.",o:["improve","forget","borrow","invite"],a:0,e:"Improve = geliştirmek."},
    {l:"B1",s:"She decided to _____ the job offer.",o:["accept","refuse","avoid","expect"],a:0,e:"Accept = kabul etmek."},
    {l:"B1",s:"I'm looking forward to _____ you.",o:["see","seeing","saw","seen"],a:1,e:"Look forward to sonrasında fiil -ing alır."},
    {l:"B1",s:"He gave _____ smoking last year.",o:["up","in","on","away"],a:0,e:"Give up = bırakmak, vazgeçmek."},
    {l:"B1",s:"We need to find a _____ to this problem.",o:["solution","decision","permission","suggestion"],a:0,e:"Solution = çözüm."},
    {l:"B1",s:"Despite _____ tired, she continued working.",o:["be","being","was","been"],a:1,e:"Despite sonrasında isim veya gerund kullanılabilir."},
    {l:"B1",s:"I wish I _____ more free time.",o:["have","had","will have","having"],a:1,e:"Wish ile mevcut durum için past simple kullanılabilir."},
    {l:"B1",s:"The meeting was _____ because of the weather.",o:["put off","taken off","turned on","looked after"],a:0,e:"Put off = ertelemek."},
    {l:"B1",s:"She is responsible _____ the project.",o:["of","to","for","with"],a:2,e:"Responsible for = sorumlu olmak."},
    {l:"B1",s:"By the time we arrived, the film _____.",o:["starts","started","had started","has started"],a:2,e:"Daha önce gerçekleşen geçmiş eylem: past perfect."},
    {l:"B1",s:"I couldn't _____ what he was saying.",o:["make out","make up","make off","make over"],a:0,e:"Make out = anlamak veya ayırt etmek."},
    {l:"B1",s:"Unless you study, you _____ pass the exam.",o:["would","won't","have","are"],a:1,e:"Unless = if not. Burada won't pass kullanılır."},
    {l:"B1",s:"The book was written _____ a famous author.",o:["from","by","with","at"],a:1,e:"Edilgen yapıda yapan kişi by ile belirtilir."},
    {l:"B1",s:"I used to _____ football after school.",o:["played","playing","play","plays"],a:2,e:"Used to sonrasında fiilin yalın hali gelir."},
    {l:"B1",s:"He apologized _____ being late.",o:["for","about","at","of"],a:0,e:"Apologize for = bir şey için özür dilemek."},
    {l:"B1",s:"We should take _____ of this opportunity.",o:["care","advantage","attention","part"],a:1,e:"Take advantage of = fırsattan yararlanmak."},
    {l:"B1",s:"I have been studying English _____ two years.",o:["since","during","for","from"],a:2,e:"For bir süreyi belirtir."},
    {l:"B1",s:"She suggested _____ a taxi.",o:["take","to take","taking","took"],a:2,e:"Suggest sonrasında gerund kullanılabilir."},
    {l:"B1",s:"The concert was _____ due to heavy rain.",o:["cancelled","invited","improved","borrowed"],a:0,e:"Cancelled = iptal edildi."},
    {l:"B1",s:"I don't mind _____ early.",o:["wake up","to wake up","waking up","woke up"],a:2,e:"Mind sonrasında -ing kullanılır."},
    {l:"B1",s:"He managed _____ the difficult task.",o:["complete","completing","to complete","completed"],a:2,e:"Manage to do = başarmak."},
    {l:"B1",s:"The train had already _____ when we arrived.",o:["leave","leaving","left","leaves"],a:2,e:"Had sonrasında fiilin üçüncü hali gelir."},
    {l:"B1",s:"I would rather _____ at home tonight.",o:["stay","staying","to stay","stayed"],a:0,e:"Would rather sonrasında yalın fiil kullanılır."},
    {l:"B1",s:"She has a good relationship _____ her colleagues.",o:["at","for","with","by"],a:2,e:"Relationship with = biriyle ilişki."},
    {l:"B1",s:"We ran _____ of time during the exam.",o:["out","away","over","into"],a:0,e:"Run out of = tükenmek."},
    {l:"B1",s:"I am used to _____ up early.",o:["get","got","getting","to get"],a:2,e:"Be used to sonrasında -ing kullanılabilir."},
    {l:"B1",s:"The teacher encouraged us _____ questions.",o:["ask","asking","to ask","asked"],a:2,e:"Encourage someone to do something."},
    {l:"B1",s:"I couldn't attend the meeting _____ I was ill.",o:["although","because","however","despite"],a:1,e:"Because sebep bildirir."},
    {l:"B1",s:"You should _____ attention in class.",o:["pay","give","make","take"],a:0,e:"Pay attention = dikkat etmek."}
];

// GAME VARIABLES

let gameQuestions = [];
let currentQuestion = 0;
let points = 0;
let gameMode = "practice";
let timeLeft = 15;
let timerInterval = null;
let answered = false;

function startGame(mode) {
    gameMode = mode;

    gameQuestions = [...questions]
        .sort(() => Math.random() - 0.5)
        .slice(0, 10);

    currentQuestion = 0;
    points = 0;

    document.getElementById("gameModes").hidden = true;
    document.getElementById("resultArea").hidden = true;
    document.getElementById("quizArea").hidden = false;

    document.getElementById("timerBox").hidden = mode !== "timed";

    showQuestion();
}

function showQuestion() {
    clearInterval(timerInterval);
    answered = false;

    const q = gameQuestions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `Question ${currentQuestion + 1}/10`;

    document.getElementById("score").textContent = `Score: ${points}`;
    document.getElementById("questionLevel").textContent = q.l + " LEVEL";
    document.getElementById("sentence").textContent = q.s;

    document.getElementById("feedback").textContent = "";
    document.getElementById("nextBtn").hidden = true;

    const options = document.getElementById("options");
    options.innerHTML = "";

    q.o.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.textContent = String.fromCharCode(65 + index) + ") " + option;
        btn.onclick = () => checkAnswer(index);
        options.appendChild(btn);
    });

    if (gameMode === "timed") {
        timeLeft = 15;
        document.getElementById("timer").textContent = timeLeft;

        timerInterval = setInterval(() => {
            timeLeft--;
            document.getElementById("timer").textContent = timeLeft;

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                checkAnswer(-1);
            }
        }, 1000);
    }
}

function checkAnswer(index) {
    if (answered) return;

    answered = true;
    clearInterval(timerInterval);

    const q = gameQuestions[currentQuestion];
    const buttons = document.querySelectorAll("#options button");

    buttons.forEach(btn => btn.disabled = true);

    buttons[q.a].classList.add("correct");

    const feedback = document.getElementById("feedback");

    if (index === q.a) {
        points += 10;
        feedback.textContent = "✓ Correct! " + q.e;
        feedback.style.color = "#49d6a0";
    } else {
        if (index !== -1) {
            buttons[index].classList.add("wrong");
        }

        feedback.textContent =
            (index === -1 ? "⏰ Time is up! " : "✗ Not quite! ") +
            "Correct answer: " + q.o[q.a] + ". " + q.e;

        feedback.style.color = "#ff8999";
    }

    document.getElementById("score").textContent = `Score: ${points}`;

    const nextBtn = document.getElementById("nextBtn");
    nextBtn.hidden = false;

    nextBtn.textContent =
        currentQuestion === 9 ? "See Results →" : "Next Question →";
}

function nextQuestion() {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion >= 10) {
        finishGame();
    } else {
        showQuestion();
    }
}

function finishGame() {
    clearInterval(timerInterval);

    document.getElementById("quizArea").hidden = true;
    document.getElementById("resultArea").hidden = false;

    document.getElementById("finalScore").textContent = points + "/100";

    let message = "";

    if (points >= 90) message = "Excellent! Your English is improving!";
    else if (points >= 70) message = "Great job! Keep practicing!";
    else if (points >= 50) message = "Good effort! You can do better!";
    else message = "Keep learning! Practice makes progress!";

    document.getElementById("resultMessage").textContent = message;
}

function restartGame() {
    startGame(gameMode);
}

function backToModes() {
    clearInterval(timerInterval);

    document.getElementById("resultArea").hidden = true;
    document.getElementById("quizArea").hidden = true;
    document.getElementById("gameModes").hidden = false;
}

// ==============================
// ENGLISH LAB - VOCABULARY
// ==============================

const vocabulary = [
    {w:"Improve",t:"Geliştirmek",e:"I want to improve my English.",l:"B1"},
    {w:"Achieve",t:"Başarmak",e:"You can achieve your goals.",l:"B1"},
    {w:"Although",t:"-e rağmen",e:"Although it was raining, we went out.",l:"B1"},
    {w:"Avoid",t:"Kaçınmak",e:"Try to avoid mistakes.",l:"B1"},
    {w:"Borrow",t:"Ödünç almak",e:"Can I borrow your book?",l:"A2"},
    {w:"Brave",t:"Cesur",e:"She is a brave person.",l:"A2"},
    {w:"Challenge",t:"Zorluk",e:"Learning English is a challenge.",l:"B1"},
    {w:"Choose",t:"Seçmek",e:"Choose your favourite book.",l:"A2"},
    {w:"Comfortable",t:"Rahat",e:"This chair is comfortable.",l:"A2"},
    {w:"Confident",t:"Kendine güvenen",e:"Be confident when speaking.",l:"B1"},
    {w:"Consider",t:"Değerlendirmek",e:"Please consider my idea.",l:"B1"},
    {w:"Create",t:"Oluşturmak",e:"I want to create an application.",l:"A2"},
    {w:"Crowded",t:"Kalabalık",e:"The bus is crowded.",l:"A2"},
    {w:"Decide",t:"Karar vermek",e:"I decided to study English.",l:"A2"},
    {w:"Develop",t:"Geliştirmek",e:"We need to develop new skills.",l:"B1"},
    {w:"Environment",t:"Çevre",e:"Protect the environment.",l:"B1"},
    {w:"Experience",t:"Deneyim",e:"It was a great experience.",l:"B1"},
    {w:"Explain",t:"Açıklamak",e:"Can you explain this question?",l:"A2"},
    {w:"Forget",t:"Unutmak",e:"Don't forget your homework.",l:"A2"},
    {w:"Journey",t:"Yolculuk",e:"Our journey was exciting.",l:"A2"},
    {w:"Knowledge",t:"Bilgi",e:"Knowledge is important.",l:"B1"},
    {w:"Manage",t:"Yönetmek, başarmak",e:"I managed to finish my work.",l:"B1"},
    {w:"Opportunity",t:"Fırsat",e:"This is a good opportunity.",l:"B1"},
    {w:"Perhaps",t:"Belki",e:"Perhaps we can meet tomorrow.",l:"A2"},
    {w:"Prepare",t:"Hazırlamak",e:"Prepare for your exam.",l:"A2"},
    {w:"Realize",t:"Farkına varmak",e:"I realized my mistake.",l:"B1"},
    {w:"Recommend",t:"Tavsiye etmek",e:"I recommend this book.",l:"B1"},
    {w:"Remember",t:"Hatırlamak",e:"Remember to practise every day.",l:"A2"},
    {w:"Successful",t:"Başarılı",e:"She is a successful student.",l:"B1"},
    {w:"Suggest",t:"Önermek",e:"I suggest taking a break.",l:"B1"}
];

let activeFilter = "ALL";

let learnedVocabulary = JSON.parse(
    localStorage.getItem("englishLabLearned") || "[]"
);

function renderVocabulary() {
    const list = document.getElementById("vocabularyList");
    const search = document.getElementById("searchWord");

    if (!list || !search) return;

    const term = search.value.toLowerCase().trim();

    const filtered = vocabulary.filter(word => {
        const matchesSearch =
            word.w.toLowerCase().includes(term) ||
            word.t.toLowerCase().includes(term);

        const matchesFilter =
            activeFilter === "ALL" ||
            (activeFilter === "LEARNED"
                ? learnedVocabulary.includes(word.w)
                : word.l === activeFilter);

        return matchesSearch && matchesFilter;
    });

    list.innerHTML = "";

    if (filtered.length === 0) {
        list.innerHTML = '<p class="no-results">No words found.</p>';
    }

    filtered.forEach(word => {
        const learned = learnedVocabulary.includes(word.w);

        const card = document.createElement("div");
        card.className = "vocab-card";

        const level = document.createElement("span");
        level.className = "tag";
        level.textContent = word.l + " LEVEL";

        const title = document.createElement("h3");
        title.textContent = word.w;

        const meaning = document.createElement("p");
        meaning.textContent = word.t;

        const example = document.createElement("p");
        example.className = "example";
        example.textContent = '"' + word.e + '"';

        const button = document.createElement("button");
        button.textContent = learned ? "✓ Learned" : "I Learned This Word";
        button.disabled = learned;

        button.addEventListener("click", () => {
            markWordLearned(word.w);
        });

     const audioButton = document.createElement("button");
audioButton.textContent = "🔊 Listen";
audioButton.className = "audio-button";

audioButton.addEventListener("click", () => {
    speakWord(word.w);
});
       card.append(level, title, meaning, example, audioButton, button);
        list.appendChild(card);
    });

    document.getElementById("learnedCount").textContent =
        learnedVocabulary.length;
}

function markWordLearned(word) {
    if (!learnedVocabulary.includes(word)) {
        learnedVocabulary.push(word);

        localStorage.setItem(
            "englishLabLearned",
            JSON.stringify(learnedVocabulary)
        );
    }

    renderVocabulary();
}

function filterWords(filter) {
    activeFilter = filter;

    const buttons = document.querySelectorAll(".vocab-filters button");

    buttons.forEach(button => button.classList.remove("active"));

    const index = ["ALL", "A2", "B1", "LEARNED"].indexOf(filter);

    if (buttons[index]) {
        buttons[index].classList.add("active");
    }

    renderVocabulary();
}

document.getElementById("searchWord").addEventListener(
    "input",
    renderVocabulary
);

renderVocabulary();

function speakWord(word) {
    if (!("speechSynthesis" in window)) {
        alert("Your browser does not support pronunciation.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(word);
    speech.lang = "en-US";
    speech.rate = 0.85;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}
