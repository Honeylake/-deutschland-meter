// ====================
// DEUTSCHLAND-METER APP - ПРОМЫШЛЕННАЯ ВЕРСИЯ
// ====================

// ===== ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ И КОНФИГУРАЦИЯ =====
const CONFIG = {
    // Бэкенд (замените на ваш)
    API_URL: 'https://backend.deutschland-meter-test.netlify.app',
    
    // App ID для VK
    VK_APP_ID: 54382463,
    
    // Настройки по умолчанию
    MAX_SCORE: 200,
    QUESTIONS_COUNT: 20
};

// Состояние приложения
let state = {
    currentScreen: 'screen-welcome',
    currentQuestionIndex: 0,
    userAnswers: [],
    questions: [],
    result: null,
    user: null,
    accessToken: null,
    isLoading: false,
    calculatedLocally: false
};

// ===== ВОПРОСЫ (20 штук - полный набор) =====
const FALLBACK_QUESTIONS = [
    {
        id: 1,
        text: "Wie pünktlich sind Sie?",
        answers: [
            { id: "a", text: "5 Minuten früher ist pünktlich", value: 10, emoji: "⏰" },
            { id: "b", text: "Genau zur verabredeten Zeit", value: 8, emoji: "🕐" },
            { id: "c", text: "Etwas später ist auch okay", value: 3, emoji: "🐌" },
            { id: "d", text: "Zeit ist relativ", value: 0, emoji: "🌀" }
        ]
    },
    {
        id: 2,
        text: "Wie wichtig ist Ihnen Ordnung?",
        answers: [
            { id: "a", text: "Alles hat seinen Platz", value: 10, emoji: "📐" },
            { id: "b", text: "Ordnung muss sein", value: 7, emoji: "✨" },
            { id: "c", text: "Kreatives Chaos", value: 3, emoji: "🎨" },
            { id: "d", text: "Ordnung ist langweilig", value: 0, emoji: "🤪" }
        ]
    },
    {
        id: 3,
        text: "Was trinken Sie zum Feierabend?",
        answers: [
            { id: "a", text: "Ein kühles Bier", value: 10, emoji: "🍺" },
            { id: "b", text: "Ein Glas Wein", value: 6, emoji: "🍷" },
            { id: "c", text: "Tee oder Wasser", value: 4, emoji: "🍵" },
            { id: "d", text: "Cocktail oder nichts", value: 1, emoji: "🍹" }
        ]
    },
    {
        id: 4,
        text: "Wie reagieren Sie auf 'How are you?'",
        answers: [
            { id: "a", text: "Antworte ehrlich und ausführlich", value: 10, emoji: "🗣️" },
            { id: "b", text: "'Gut, danke' - Standardantwort", value: 7, emoji: "👍" },
            { id: "c", text: "Frage zurück", value: 4, emoji: "↪️" },
            { id: "d", text: "Ignoriere oder antworte 'Fine'", value: 1, emoji: "😐" }
        ]
    },
    {
        id: 5,
        text: "Welches Brot bevorzugen Sie?",
        answers: [
            { id: "a", text: "Vollkornbrot", value: 10, emoji: "🍞" },
            { id: "b", text: "Roggenbrot", value: 8, emoji: "🥖" },
            { id: "c", text: "Weißbrot/Baguette", value: 3, emoji: "🥐" },
            { id: "d", text: "Kein Brot", value: 0, emoji: "🚫" }
        ]
    },
    {
        id: 6,
        text: "Wie planen Sie Ihren Urlaub?",
        answers: [
            { id: "a", text: "6 Monate im Voraus mit Excel-Tabelle", value: 10, emoji: "📊" },
            { id: "b", text: "Ein paar Wochen vorher buchen", value: 6, emoji: "📅" },
            { id: "c", text: "Last-Minute-Angebote", value: 3, emoji: "⚡" },
            { id: "d", text: "Spontan entscheiden", value: 0, emoji: "🎲" }
        ]
    },
    {
        id: 7,
        text: "Reaktion auf freien Sonntag?",
        answers: [
            { id: "a", text: "Sonntagsruhe - alles geschlossen", value: 10, emoji: "🤫" },
            { id: "b", text: "Familienzeit oder Spaziergang", value: 7, emoji: "👨‍👩‍👧‍👦" },
            { id: "c", text: "Einkaufen gehen", value: 2, emoji: "🛒" },
            { id: "d", text: "Party!", value: 0, emoji: "🎉" }
        ]
    },
    {
        id: 8,
        text: "Wie deutsch ist Ihr Frühstück?",
        answers: [
            { id: "a", text: "Brötchen, Wurst, Käse, Ei", value: 10, emoji: "🥨🧀" },
            { id: "b", text: "Müsli oder Joghurt", value: 5, emoji: "🥣" },
            { id: "c", text: "Kaffee und Croissant", value: 3, emoji: "☕🥐" },
            { id: "d", text: "Skippe Frühstück", value: 0, emoji: "😴" }
        ]
    },
    {
        id: 9,
        text: "Umgang mit Mülltrennung?",
        answers: [
            { id: "a", text: "Perfekt getrennt in 5 Behältern", value: 10, emoji: "♻️" },
            { id: "b", text: "Papier, Plastik, Rest", value: 7, emoji: "🗑️" },
            { id: "c", text: "Zwei Behälter (Recycling/Rest)", value: 4, emoji: "📦" },
            { id: "d", text: "Alles in einen Eimer", value: 0, emoji: "🤷" }
        ]
    },
    {
        id: 10,
        text: "Was tragen Sie im Haus?",
        answers: [
            { id: "a", text: "Hausschuhe (natürlich!)", value: 10, emoji: "👞" },
            { id: "b", text: "Socken oder Pantoffeln", value: 6, emoji: "🧦" },
            { id: "c", text: "Barfuß", value: 3, emoji: "🦶" },
            { id: "d", text: "Straßenschuhe", value: 0, emoji: "👟" }
        ]
    },
    {
        id: 11,
        text: "Wie reagieren Sie auf Lärm am Sonntag?",
        answers: [
            { id: "a", text: "Sofort die Polizei rufen", value: 10, emoji: "👮" },
            { id: "b", text: "Beschwerde beim Nachbarn", value: 7, emoji: "🗣️" },
            { id: "c", text: "Ohrstöpsel rein", value: 3, emoji: "🎧" },
            { id: "d", text: "Mitfeiern", value: 0, emoji: "🥳" }
        ]
    },
    {
        id: 12,
        text: "Ihre Einstellung zu Regeln?",
        answers: [
            { id: "a", text: "Regeln sind einzuhalten", value: 10, emoji: "📜" },
            { id: "b", text: "Regeln mit gesundem Menschenverstand", value: 6, emoji: "🤔" },
            { id: "c", text: "Regeln als Richtlinien", value: 3, emoji: "🎯" },
            { id: "d", text: "Regeln brechen ist okay", value: 0, emoji: "😈" }
        ]
    },
    {
        id: 13,
        text: "Wie bezahlen Sie?",
        answers: [
            { id: "a", text: "Nur Bargeld", value: 10, emoji: "💵" },
            { id: "b", text: "EC-Karte bevorzugt", value: 7, emoji: "💳" },
            { id: "c", text: "Kreditkarte oder Apple Pay", value: 3, emoji: "📱" },
            { id: "d", text: "Nur digital", value: 1, emoji: "🌐" }
        ]
    },
    {
        id: 14,
        text: "Ihr Lieblings-Kaffeegetränk?",
        answers: [
            { id: "a", text: "Filterkaffee", value: 10, emoji: "☕" },
            { id: "b", text: "Espresso", value: 7, emoji: "⚫" },
            { id: "c", text: "Cappuccino/Latte Macchiato", value: 4, emoji: "🥛" },
            { id: "d", text: "Kein Kaffee", value: 0, emoji: "🚫" }
        ]
    },
    {
        id: 15,
        text: "Wie planen Sie Ihre Freizeit?",
        answers: [
            { id: "a", text: "Wochenplan mit allen Terminen", value: 10, emoji: "📋" },
            { id: "b", text: "Ein paar feste Termine", value: 6, emoji: "📍" },
            { id: "c", text: "Spontan entscheiden", value: 2, emoji: "🎭" },
            { id: "d", text: "Gar nicht planen", value: 0, emoji: "🌈" }
        ]
    },
    {
        id: 16,
        text: "Reaktion auf falsch geparkte Autos?",
        answers: [
            { id: "a", text: "Abschleppdienst rufen", value: 10, emoji: "🚨" },
            { id: "b", text: "Zettel unter Scheibenwischer", value: 7, emoji: "📝" },
            { id: "c", text: "Ignorieren", value: 2, emoji: "🙈" },
            { id: "d", text: "Selber daneben parken", value: 0, emoji: "🚗" }
        ]
    },
    {
        id: 17,
        text: "Wie oft duschen Sie?",
        answers: [
            { id: "a", text: "Täglich, manchmal 2x", value: 10, emoji: "🚿" },
            { id: "b", text: "Einmal täglich", value: 7, emoji: "🛁" },
            { id: "c", text: "Jeden 2. Tag", value: 3, emoji: "⏱️" },
            { id: "d", text: "Wenn nötig", value: 0, emoji: "🤔" }
        ]
    },
    {
        id: 18,
        text: "Was ist Ihre Lieblingswurst?",
        answers: [
            { id: "a", text: "Bratwurst", value: 10, emoji: "🌭" },
            { id: "b", text: "Currywurst", value: 8, emoji: "🍛" },
            { id: "c", text: "Weißwurst", value: 6, emoji: "🥛" },
            { id: "d", text: "Keine Wurst", value: 0, emoji: "🥬" }
        ]
    },
    {
        id: 19,
        text: "Wie halten Sie es mit Smalltalk?",
        answers: [
            { id: "a", text: "Unnötig, direkt zur Sache", value: 10, emoji: "🎯" },
            { id: "b", text: "Nur wenn nötig", value: 6, emoji: "💼" },
            { id: "c", text: "Gehört dazu", value: 3, emoji: "💬" },
            { id: "d", text: "Liebe Smalltalk", value: 0, emoji: "😄" }
        ]
    },
    {
        id: 20,
        text: "Wie wichtig ist Recycling?",
        answers: [
            { id: "a", text: "Extrem wichtig (Pfandflaschen!)", value: 10, emoji: "🍾" },
            { id: "b", text: "Wichtig für die Umwelt", value: 7, emoji: "🌍" },
            { id: "c", text: "Mache es manchmal", value: 3, emoji: "🔄" },
            { id: "d", text: "Weniger wichtig", value: 0, emoji: "🤷" }
        ]
    }
];

// ===== АРХЕТИПЫ =====
const ARCHETYPES = [
    {
        name: "Der Ur-Deutsche",
        minScore: 180,
        maxScore: 200,
        emoji: "🏆",
        color: "#000000",
        description: "Sie sind deutscher als Pünktlichkeit und Ordnung! Mit Ihrer Liebe zu Regeln, Bier und Bratwurst könnten Sie direkt aus einem Lehrbuch für deutsche Kultur stammen. Ihre Freunde nennen Sie wahrscheinlich 'Herr/Frau Ordnungsamt'.",
        city: "Berlin",
        cityMatch: 95
    },
    {
        name: "Der Pragmatische Deutsche",
        minScore: 140,
        maxScore: 179,
        emoji: "📊",
        color: "#005AA9",
        description: "Sie haben die deutsche Mentalität verinnerlicht, aber mit gesundem Menschenverstand. Effizienz und Pragmatismus sind Ihre Stärken. Sie mögen Regeln, aber nur wenn sie Sinn ergeben.",
        city: "Hamburg",
        cityMatch: 88
    },
    {
        name: "Der Rheinische Frohnatur",
        minScore: 100,
        maxScore: 139,
        emoji: "🎭",
        color: "#FF6B00",
        description: "Sie vereinen deutsche Tugenden mit rheinischer Lebensfreude. Sie können pünktlich sein, wenn es wichtig ist, aber genießen auch Karneval und ein gutes Kölsch.",
        city: "Köln",
        cityMatch: 82
    },
    {
        name: "Der Bayerische Gemütliche",
        minScore: 70,
        maxScore: 99,
        emoji: "🥨",
        color: "#0C7A3B",
        description: "Tradition und Gemütlichkeit liegen Ihnen im Blut. Ob Weißwurstfrühstück oder Biergarten - Sie schätzen bayrische Kultur, sind aber weniger streng mit Regeln.",
        city: "München",
        cityMatch: 75
    },
    {
        name: "Der Internationale",
        minScore: 40,
        maxScore: 69,
        emoji: "🌍",
        color: "#7BB151",
        description: "Sie haben einige deutsche Eigenschaften übernommen, bleiben aber kosmopolitisch. Sie trinken vielleicht deutsches Bier, aber denken international.",
        city: "Frankfurt",
        cityMatch: 65
    },
    {
        name: "Der Exot",
        minScore: 0,
        maxScore: 39,
        emoji: "🦄",
        color: "#800080",
        description: "Deutschland ist für Sie ein interessantes Ausland. Sie schätzen vielleicht die Infrastruktur, aber deutsche Eigenheiten sind Ihnen fremd. Willkommen im Land der Dichter und Denker!",
        city: "Freiburg",
        cityMatch: 45
    }
];

// ===== VK BRIDGE ИНИЦИАЛИЗАЦИЯ =====
async function initVK() {
    try {
        if (typeof vkBridge === 'undefined') {
            console.log('ℹ️ VK Bridge not available - running in standalone mode');
            return false;
        }
        
        // 1. Инициализируем VK Mini Apps
        await vkBridge.send('VKWebAppInit', {});
        console.log('✅ VK Bridge initialized');
        
        // 2. Получаем информацию о пользователе
        const user = await vkBridge.send('VKWebAppGetUserInfo', {});
        state.user = user;
        console.log('👤 User:', user.first_name, user.last_name);
        
        // 3. Получаем токен для API запросов
        const tokenData = await vkBridge.send('VKWebAppGetAuthToken', {
            app_id: CONFIG.VK_APP_ID,
            scope: 'friends,photos'
        });
        
        state.accessToken = tokenData.access_token;
        console.log('🔑 Token received');
        
        // 4. Включаем свайп назад
        await vkBridge.send('VKWebAppSetSwipeSettings', { history: true });
        
        return true;
        
    } catch (error) {
        console.error('❌ VK Bridge error:', error);
        return false;
    }
}

// ===== ЗАГРУЗКА ВОПРОСОВ =====
async function loadQuestions() {
    try {
        console.log('📥 Loading questions from API...');
        
        // Если есть доступ к бэкенду
        if (CONFIG.API_URL && !CONFIG.API_URL.includes('netlify.app')) {
            const response = await fetch(`${CONFIG.API_URL}/api/questions`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                const apiQuestions = await response.json();
                if (apiQuestions && apiQuestions.length >= 10) {
                    state.questions = apiQuestions;
                    console.log(`✅ ${state.questions.length} questions loaded from API`);
                    return;
                }
            }
        }
        
        // Fallback: Используем локальные вопросы
        state.questions = FALLBACK_QUESTIONS;
        console.log(`⚠️ Using ${state.questions.length} fallback questions`);
        
    } catch (error) {
        console.error('❌ API error, using fallback questions:', error);
        state.questions = FALLBACK_QUESTIONS;
        state.calculatedLocally = true;
    }
}

// ===== ОТПРАВКА РЕЗУЛЬТАТОВ НА СЕРВЕР =====
async function sendResultsToServer(answers) {
    try {
        console.log('📤 Sending answers to server...');
        
        // Если бэкенд доступен
        if (CONFIG.API_URL && !CONFIG.API_URL.includes('netlify.app')) {
            const response = await fetch(`${CONFIG.API_URL}/api/calculate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    answers: answers,
                    userId: state.user?.id || 'anonymous',
                    timestamp: new Date().toISOString(),
                    source: 'vk_mini_app'
                })
            });
            
            if (response.ok) {
                const result = await response.json();
                console.log('✅ Result calculated on server:', result);
                return result;
            }
        }
        
        // Fallback: локальный расчет
        return calculateResultLocally(answers);
        
    } catch (error) {
        console.error('❌ Server calculation failed:', error);
        return calculateResultLocally(answers);
    }
}

// ===== ЛОКАЛЬНЫЙ РАСЧЕТ РЕЗУЛЬТАТА =====
function calculateResultLocally(answers) {
    console.log('📊 Calculating result locally...');
    
    // Подсчет очков
    let totalScore = 0;
    
    answers.forEach((answer, index) => {
        if (answer && answer.answerId) {
            const question = state.questions[index];
            if (question && question.answers) {
                const selectedAnswer = question.answers.find(a => a.id === answer.answerId);
                if (selectedAnswer && selectedAnswer.value !== undefined) {
                    totalScore += selectedAnswer.value;
                }
            }
        }
    });
    
    // Процент (максимум 200 очков)
    const percentage = Math.round((totalScore / CONFIG.MAX_SCORE) * 100);
    
    // Определение архетипа
    let userArchetype = ARCHETYPES[0];
    
    for (const archetype of ARCHETYPES) {
        if (totalScore >= archetype.minScore && totalScore <= archetype.maxScore) {
            userArchetype = archetype;
            break;
        }
    }
    
    return {
        archetype: userArchetype.name,
        emoji: userArchetype.emoji,
        score: percentage,
        city: userArchetype.city,
        cityMatch: userArchetype.cityMatch,
        description: userArchetype.description,
        color: userArchetype.color,
        totalScore: totalScore,
        calculatedLocally: true
    };
}

// ===== УПРАВЛЕНИЕ ЭКРАНАМИ =====
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        state.currentScreen = screenId;
        
        // Обновляем историю VK
        if (typeof vkBridge !== 'undefined') {
            vkBridge.send('VKWebAppSetLocation', {
                location: screenId.replace('screen-', '')
            }).catch(() => {});
        }
    }
}

// ===== ЗАПУСК ТЕСТА =====
async function startQuiz() {
    try {
        state.isLoading = true;
        
        // Показываем индикатор загрузки в VK
        if (typeof vkBridge !== 'undefined') {
            vkBridge.send('VKWebAppEnableSwipeBack', { enable: false }).catch(() => {});
        }
        
        // Загружаем вопросы если еще не загружены
        if (state.questions.length === 0) {
            await loadQuestions();
        }
        
        // Сбрасываем состояние
        state.currentQuestionIndex = 0;
        state.userAnswers = [];
        state.result = null;
        
        // Показываем экран вопросов
        showScreen('screen-quiz');
        renderQuestion();
        
        state.isLoading = false;
        
    } catch (error) {
        console.error('❌ Error starting quiz:', error);
        state.isLoading = false;
        
        // Показываем ошибку
        if (typeof vkBridge !== 'undefined') {
            vkBridge.send('VKWebAppShowNotification', {
                message: 'Fehler beim Laden der Fragen'
            }).catch(() => {});
        }
        
        showScreen('screen-welcome');
    }
}

// ===== РЕНДЕР ВОПРОСА =====
function renderQuestion() {
    if (!state.questions || state.questions.length === 0) {
        console.error('No questions available');
        showScreen('screen-welcome');
        return;
    }
    
    const question = state.questions[state.currentQuestionIndex];
    const totalQuestions = state.questions.length;
    
    // Обновляем текст вопроса
    document.getElementById('question-text').textContent = question.text;
    
    // Обновляем прогресс
    const progressPercent = ((state.currentQuestionIndex + 1) / totalQuestions) * 100;
    const progressBar = document.getElementById('progress-bar');
    if (progressBar) {
        progressBar.style.width = `${progressPercent}%`;
    }
    
    const progressText = document.getElementById('progress-text');
    if (progressText) {
        progressText.textContent = `Frage ${state.currentQuestionIndex + 1}/${totalQuestions}`;
    }
    
    // Рендерим варианты ответов
    const answersContainer = document.getElementById('answers-container');
    if (!answersContainer) return;
    
    answersContainer.innerHTML = '';
    
    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        
        // Добавляем эмодзи если есть
        if (answer.emoji) {
            const emojiSpan = document.createElement('span');
            emojiSpan.className = 'answer-emoji';
            emojiSpan.textContent = answer.emoji;
            button.appendChild(emojiSpan);
        }
        
        const textSpan = document.createElement('span');
        textSpan.className = 'answer-text';
        textSpan.textContent = answer.text;
        button.appendChild(textSpan);
        
        button.dataset.answerId = answer.id;
        
        // Проверяем, был ли уже выбран этот ответ
        const currentAnswer = state.userAnswers[state.currentQuestionIndex];
        if (currentAnswer && currentAnswer.answerId === answer.id) {
            button.classList.add('selected');
        }
        
        button.onclick = () => selectAnswer(answer.id);
        answersContainer.appendChild(button);
    });
    
    // Обновляем кнопки навигации
    const prevBtn = document.getElementById('btn-prev');
    const nextBtn = document.getElementById('btn-next');
    
    if (prevBtn) {
        prevBtn.style.display = state.currentQuestionIndex === 0 ? 'none' : 'flex';
    }
    
    if (nextBtn) {
        nextBtn.textContent = state.currentQuestionIndex === totalQuestions - 1 ? 'ERGEBNIS' : 'Weiter';
    }
}

// ===== ВЫБОР ОТВЕТА =====
function selectAnswer(answerId) {
    const answerButtons = document.querySelectorAll('.answer-btn');
    
    // Снимаем выделение со всех кнопок
    answerButtons.forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Выделяем выбранную кнопку
    event.target.classList.add('selected');
    
    // Сохраняем ответ
    const currentQuestion = state.questions[state.currentQuestionIndex];
    state.userAnswers[state.currentQuestionIndex] = {
        questionId: currentQuestion.id,
        answerId: answerId,
        timestamp: new Date().toISOString()
    };
}

// ===== СЛЕДУЮЩИЙ ВОПРОС =====
async function nextQuestion() {
    // Проверяем, выбран ли ответ
    if (!state.userAnswers[state.currentQuestionIndex]) {
        showNotification('Bitte wähle eine Antwort aus!');
        return;
    }
    
    if (state.currentQuestionIndex < state.questions.length - 1) {
        state.currentQuestionIndex++;
        renderQuestion();
    } else {
        await finishQuiz();
    }
}

// ===== ПРЕДЫДУЩИЙ ВОПРОС =====
function previousQuestion() {
    if (state.currentQuestionIndex > 0) {
        state.currentQuestionIndex--;
        renderQuestion();
    }
}

// ===== ЗАВЕРШЕНИЕ ТЕСТА =====
async function finishQuiz() {
    try {
        state.isLoading = true;
        
        console.log('📤 Sending answers to server:', state.userAnswers);
        
        // Отправляем ответы на сервер для расчета
        state.result = await sendResultsToServer(state.userAnswers);
        
        // Сохраняем в VK Storage
        if (typeof vkBridge !== 'undefined' && state.user) {
            try {
                await vkBridge.send('VKWebAppStorageSet', {
                    key: 'last_test_result',
                    value: JSON.stringify({
                        archetype: state.result.archetype,
                        score: state.result.score,
                        date: new Date().toISOString()
                    })
                });
                
                // Отправляем событие аналитики
                await vkBridge.send('VKWebAppEvent', {
                    event_name: 'test_completed',
                    event_params: JSON.stringify({
                        archetype: state.result.archetype,
                        score: state.result.score
                    })
                });
            } catch (storageError) {
                console.log('VK storage error (normal in dev):', storageError);
            }
        }
        
        // Показываем результат
        showResult();
        
        state.isLoading = false;
        
    } catch (error) {
        console.error('❌ Error finishing quiz:', error);
        state.isLoading = false;
        showNotification('Fehler bei der Berechnung');
        showScreen('screen-welcome');
    }
}

// ===== ПОКАЗ РЕЗУЛЬТАТА =====
function showResult() {
    if (!state.result) return;
    
    // Обновляем данные на экране
    document.getElementById('archetype-name').textContent = state.result.archetype;
    
    const archetypeBadge = document.getElementById('archetype-badge');
    if (archetypeBadge) {
        archetypeBadge.style.background = state.result.color || 'linear-gradient(45deg, #000, #333)';
    }
    
    const archetypeEmoji = document.querySelector('.archetype-emoji');
    if (archetypeEmoji) {
        archetypeEmoji.textContent = state.result.emoji || '🏆';
    }
    
    document.getElementById('score-value').textContent = `${state.result.score}%`;
    
    const scoreCircle = document.querySelector('.score-circle');
    if (scoreCircle) {
        // Градиент для круга
        const color = state.result.color || '#000000';
        scoreCircle.style.background = 
            `conic-gradient(${color} 0%, ${color} ${state.result.score}%, #eee ${state.result.score}%, #eee 100%)`;
    }
    
    document.getElementById('city-name').textContent = state.result.city;
    document.getElementById('city-match').textContent = `(${state.result.cityMatch}% Match)`;
    document.getElementById('archetype-description').textContent = state.result.description;
    
    // Показываем предупреждение, если расчет локальный
    if (state.result.calculatedLocally) {
        const description = document.getElementById('archetype-description');
        description.innerHTML += '<br><br><small style="color: #ff9900;">⚠️ Offline-Berechnung verwendet</small>';
    }
    
    showScreen('screen-result');
}

// ===== ПОДЕЛИТЬСЯ РЕЗУЛЬТАТОМ =====
async function shareResult() {
    if (!state.result) return;
    
    const shareText = `🎯 Deutschland-Meter\nЯ на ${state.result.score}% типичный немец!\nАрхетип: ${state.result.archetype} ${state.result.emoji}\nГород: ${state.result.city}\n\nПройти тест:`;
    
    // Копируем в буфер
    await navigator.clipboard.writeText(shareText + '\n' + window.location.href);
    
    // Показываем инструкцию
    showNotification('Результат скопирован! Вставьте его в ВК: 1) Откройте стену 2) Нажмите "Записать" 3) Вставьте текст');
}

// ===== ВЫЗОВ ДРУЗЕЙ =====
async function challengeFriends() {
    try {
        if (typeof vkBridge !== 'undefined') {
            // Получаем список друзей
            const friends = await vkBridge.send('VKWebAppGetFriends', {
                fields: ['photo_100', 'first_name', 'last_name']
            });
            
            // Показываем список для выбора
            const selectedFriends = await vkBridge.send('VKWebAppShowFriendsPicker', {
                multiple: true,
                max: 5
            });
            
            if (selectedFriends && selectedFriends.users) {
                // Отправляем вызов каждому другу
                for (const friend of selectedFriends.users) {
                    await vkBridge.send('VKWebAppSendMessage', {
                        peer_id: friend.id,
                        message: `Hey ${friend.first_name}! Ich habe beim Deutschland-Meter Test ${state.result.score}% erreicht. Schaffst du mehr? 🔥\n\nTeste dich hier: https://vk.com/app${CONFIG.VK_APP_ID}`
                    });
                }
                
                showNotification(`Herausforderung an ${selectedFriends.users.length} Freund(e) gesendet!`);
            }
        } else {
            // Web версия
            const challengeText = `Ich fordere dich heraus! Ich habe ${state.result.score}% beim Deutschland-Meter Test erreicht. Schaffst du mehr?`;
            if (navigator.share) {
                await navigator.share({
                    title: 'Deutschland-Meter Herausforderung',
                    text: challengeText,
                    url: window.location.href
                });
            } else {
                await navigator.clipboard.writeText(challengeText + ' ' + window.location.href);
                showNotification('Herausforderung in die Zwischenablage kopiert!');
            }
        }
        
    } catch (error) {
        console.error('❌ Challenge friends error:', error);
        showNotification('Teile den Test mit deinen Freunden!');
    }
}

// ===== ПЕРЕЗАПУСК ТЕСТА =====
function restartTest() {
    if (confirm('Möchten Sie den Test wirklich neu starten? Ihre aktuellen Antworten gehen verloren.')) {
        state.currentQuestionIndex = 0;
        state.userAnswers = [];
        state.result = null;
        showScreen('screen-welcome');
    }
}

// ===== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====
function showNotification(message) {
    // VK уведомление
    if (typeof vkBridge !== 'undefined') {
        vkBridge.send('VKWebAppShowSnackbar', {
            text: message
        }).catch(() => {
            // Fallback
            alert(message);
        });
    } else {
        // Web уведомление
        alert(message);
    }
}

// ===== ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ =====
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 Deutschland-Meter App starting...');
    
    try {
        // Инициализируем VK Bridge
        const vkInitialized = await initVK();
        
        // Показываем приветственный экран
        showScreen('screen-welcome');
        
        // Предзагружаем вопросы в фоне
        setTimeout(() => {
            loadQuestions().then(() => {
                console.log('📚 Questions preloaded');
            });
        }, 1000);
        
        // Восстанавливаем предыдущий результат если есть
        if (vkInitialized && typeof vkBridge !== 'undefined') {
            try {
                const savedResult = await vkBridge.send('VKWebAppStorageGet', {
                    keys: ['last_test_result']
                });
                
                if (savedResult && savedResult.keys && savedResult.keys[0] && savedResult.keys[0].value) {
                    const lastResult = JSON.parse(savedResult.keys[0].value);
                    console.log('📅 Last result found:', lastResult);
                    
                    // Можно добавить кнопку "Посмотреть прошлый результат"
                }
            } catch (storageError) {
                console.log('Cannot access VK storage:', storageError);
            }
        }
        
        // Настройка клавиатурной навигации
        document.addEventListener('keydown', function(e) {
            if (state.currentScreen === 'screen-quiz') {
                if (e.key === 'ArrowLeft') previousQuestion();
                if (e.key === 'ArrowRight') nextQuestion();
                if (e.key === 'Enter') nextQuestion();
                
                // Цифры 1-4 для выбора ответа
                if (e.key >= '1' && e.key <= '4') {
                    const answerIndex = parseInt(e.key) - 1;
                    const buttons = document.querySelectorAll('.answer-btn');
                    if (buttons[answerIndex]) {
                        buttons[answerIndex].click();
                    }
                }
            }
        });
        
    } catch (error) {
        console.error('❌ Initialization error:', error);
        // Приложение все равно должно работать
        showScreen('screen-welcome');
    }
});

// ===== ЭКСПОРТ ФУНКЦИЙ ДЛЯ HTML =====
window.showScreen = showScreen;
window.startQuiz = startQuiz;
window.nextQuestion = nextQuestion;
window.previousQuestion = previousQuestion;
window.shareResult = shareResult;
window.challengeFriends = challengeFriends;
window.restartTest = restartTest;
function restartTest() {
    // ... существующий код ...
}

// ===== ПОДЕЛИТЬСЯ РЕЗУЛЬТАТОМ (НОВАЯ ВЕРСИЯ) =====
async function shareResult() {
    if (!state.result) return;
    
    const shareText = `🎯 Deutschland-Meter\nЯ на ${state.result.score}% типичный немец!\nАрхетип: ${state.result.archetype} ${state.result.emoji}\nГород: ${state.result.city}\n\nПройти тест:`;
    
    // Копируем в буфер
    await navigator.clipboard.writeText(shareText + '\n' + window.location.href);
    
    // Показываем инструкцию
    showNotification('Результат скопирован! Вставьте его в ВК: 1) Откройте стену 2) Нажмите "Записать" 3) Вставьте текст');
}

// ===== ЭКСПОРТ ФУНКЦИЙ ДЛЯ HTML =====
window.showScreen = showScreen;
window.startQuiz = startQuiz;
window.nextQuestion = nextQuestion;
window.previousQuestion = previousQuestion;
window.shareResult = shareResult;        // ← ДОБАВЬТЕ ЭТУ СТРОКУ!
window.challengeFriends = challengeFriends;
window.restartTest = restartTest;

// ===== ГАРАНТИРОВАННАЯ ПРИВЯЗКА КНОПОК =====
setTimeout(function() {
    // Ищем все кнопки TEILEN
    const shareButtons = document.querySelectorAll('.btn-share, button:contains("TEILEN")');
    
    shareButtons.forEach(button => {
        // Удаляем старые обработчики
        button.removeAttribute('onclick');
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        
        // Добавляем новый обработчик
        newButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Кнопка TEILEN нажата через addEventListener');
            shareResult();
        });
        
        console.log('✅ Кнопка TEILEN перепривязана');
    });
}, 1000); // Ждем 1 секунду после загрузки