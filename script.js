document.addEventListener('DOMContentLoaded', function () {
    const ingredientsBtn = document.getElementById('toggle-ingredients');
    const ingredientsList = document.getElementById('ingredients-list');
    let ingredientsOpen = false;
    ingredientsBtn.addEventListener('click', function () {
        ingredientsOpen = !ingredientsOpen;
        ingredientsList.classList.toggle('open', ingredientsOpen);
        ingredientsBtn.textContent = ingredientsOpen ? 'Hide Ingredients' : 'Show Ingredients';
    });

    const stepsBtn = document.getElementById('toggle-steps');
    const stepsList = document.getElementById('steps-list');
    let stepsOpen = false;
    stepsBtn.addEventListener('click', function () {
        stepsOpen = !stepsOpen;
        stepsList.classList.toggle('open', stepsOpen);
        stepsBtn.textContent = stepsOpen ? 'Hide Steps' : 'Show Steps';
    });

    const startBtn = document.getElementById('start-cooking');
    const nextBtn = document.getElementById('next-step');
    const steps = Array.from(document.querySelectorAll('.steps-list li'));
    const progressBar = document.getElementById('progress-bar');
    let currentStep = -1;
    let timerInterval = null;
    let totalSeconds = 30 * 60;
    let remainingSeconds = totalSeconds;
    const timerDisplay = document.getElementById('timer');

    function formatTime(secs) {
        const m = Math.floor(secs / 60).toString().padStart(2, '0');
        const s = (secs % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    }

    function updateTimer() {
        timerDisplay.textContent = formatTime(remainingSeconds);
        if (remainingSeconds <= 0) {
            clearInterval(timerInterval);
            timerDisplay.textContent = 'Done!';
        }
    }

    function startTimer() {
        remainingSeconds = totalSeconds;
        updateTimer();
        timerInterval = setInterval(() => {
            remainingSeconds--;
            updateTimer();
            if (remainingSeconds <= 0) {
                clearInterval(timerInterval);
            }
        }, 1000);
    }

    function resetSteps() {
        steps.forEach(step => step.classList.remove('active-step'));
        currentStep = -1;
        progressBar.style.width = '0%';
        nextBtn.disabled = true;
    }

    startBtn.addEventListener('click', function () {
        resetSteps();
        currentStep = 0;
        steps[currentStep].classList.add('active-step');
        progressBar.style.width = `${(1 / steps.length) * 100}%`;
        nextBtn.disabled = false;
        startBtn.disabled = true;
        startTimer();
    });

    nextBtn.addEventListener('click', function () {
        if (currentStep >= 0 && currentStep < steps.length - 1) {
            steps[currentStep].classList.remove('active-step');
            currentStep++;
            steps[currentStep].classList.add('active-step');
            progressBar.style.width = `${((currentStep + 1) / steps.length) * 100}%`;
            if (currentStep === steps.length - 1) {
                nextBtn.disabled = true;
                startBtn.disabled = false;
                clearInterval(timerInterval);
            }
        }
    });

    resetSteps();
    timerDisplay.textContent = formatTime(totalSeconds);

    steps.forEach((step, idx) => {
        step.addEventListener('click', function () {
            if (currentStep >= 0) {
                steps[currentStep].classList.remove('active-step');
            }
            currentStep = idx;
            steps[currentStep].classList.add('active-step');
            progressBar.style.width = `${((currentStep + 1) / steps.length) * 100}%`;
            nextBtn.disabled = currentStep === steps.length - 1;
        });
    });
});
