const textareaEl = document.querySelector('.textarea');

const numberofChractersEL = document.querySelector('.stat-number--character');
const twitternumberEL = document.querySelector('.stat-number--twitter');
const facebooknumberEL = document.querySelector('.stat-number--facebook');
const wordsnumberEL = document.querySelector('.stat-number--word');

const inputHandler = () => {
    if (textareaEl.value.includes('<script>')) {
        alert('wring input');
        textareaEl.value = textareaEl.value.replace('<script>', '');
    }
    let numberofword = textareaEl.value.split(' ').length;
    if (textareaEl.value.length === 0) {
        numberofword = 0;
    }
    const numberofChracters = textareaEl.value.length;
    const twittercharectersleft = 280 - numberofChracters;
    const facebookcharectersleft = 2200 - numberofChracters;

    if (twittercharectersleft < 0) {
        twitternumberEL.classList.add('stat-number--limit');
    } else {
        twitternumberEL.classList.remove('stat-number--limit');

    }

    if (facebookcharectersleft < 0) {
        facebooknumberEL.classList.add('stat-number--limit');
    } else {
        facebooknumberEL.classList.remove('stat-number--limit');

    }
    twitternumberEL.textContent = twittercharectersleft;
    numberofChractersEL.textContent = numberofChracters;
    facebooknumberEL.textContent = facebookcharectersleft;
    wordsnumberEL.textContent = numberofword;
}
textareaEl.addEventListener('input' , inputHandler);