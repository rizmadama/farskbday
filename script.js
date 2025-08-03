window.onload = () => {
    const isIndexPage = document.title.includes('Happy Birthday');
    const isRosePage = document.title.includes('a little Gift');

    if (isIndexPage) {
        document.getElementById('capybara').addEventListener('click', startAnimationIndex);
    }
    
    if (isRosePage) {
        document.getElementById('capybara-rose').addEventListener('click', startAnimationRose);
    }
};

function startAnimationIndex() {
    const capy = document.getElementById('capybara');
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('letter');
    const nextBtn = document.getElementById('nextBtn');
    const bgMusic = document.getElementById('bgMusic');

    if (bgMusic) {
        bgMusic.play().catch(e => console.log("Playback error:", e));
    }
    
    capy.onclick = null;
    capy.classList.add('walking-animation');

    setTimeout(() => {
        capy.classList.remove('walking-animation');
        envelope.classList.add('open');

        const popSound = new Audio('pop.mp3');
        popSound.play();

        setTimeout(() => {
            letter.classList.remove('hidden');
            nextBtn.classList.remove('hidden');
        }, 500);
    }, 4500);
}

function startAnimationRose() {
    const capyRose = document.getElementById('capybara-rose');
    const roseMessage = document.getElementById('rose-message');
    const bgMusic = document.getElementById('bgMusic');

    if (bgMusic) {
        bgMusic.play().catch(e => console.log("Playback error:", e));
    }

    capyRose.onclick = null;
    capyRose.classList.add('move-to-center');

    setTimeout(() => {
        roseMessage.classList.remove('hidden');
    }, 2500);
}