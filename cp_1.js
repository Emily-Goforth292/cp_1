const form = document.getElementById('feedback-form');
const commentsArea = document.getElementById('comments');
const charCount = document.getElementById('char-count');
const feedbackDisplay = document.getElementById('feedback-display');
const tooltip = document.getElementById('tooltip');
const mainContainer = document.getElementById('main-container');
commentsArea.addEventListener('input', (e) => {
    const target = e.target;
    charCount.textContent = target.value.length;
});
form.addEventListener('mouseover', (e) => {
    if (e.target.hasAttribute('data-tooltip')) {
        const tooltipText = e.target.getAttribute('data-tooltip');
        tooltip.textContent = tooltipText;
        tooltip.classList.remove('hidden-tooltip');
        tooltip.classList.add('visible-tooltip');
        const rect = e.target.getBoundingClientRect();
        tooltip.style.left = `${rect.left + window.scrollX}px`;
        tooltip.style.top = `${rect.top + window.scrollY - 35}px`;
    }
});
form.addEventListener('mouseout', (e) => {
    if (e.target.hasAttribute('data-tooltip')) {
        tooltip.classList.remove('visible-tooltip');
        tooltip.classList.add('hidden-tooltip');
    }
});
form.addEventListener('submit', (e) => {
    e.preventDefault();
    e.stopPropagation(); 
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    let isValid = true;
    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
    if (!username.value.trim()) {
        document.getElementById('name-error').textContent = 'Name is required.';
        isValid = false;
    }
    if (!email.value.trim() || !email.value.includes('@')) {
        document.getElementById('email-error').textContent = 'Please enter a valid email.';
        isValid = false;
    }
    if (!commentsArea.value.trim()) {
        document.getElementById('comments-error').textContent = 'Comments cannot be empty.';
        isValid = false;
    }
    if (isValid) {
        const feedbackCard = document.createElement('div');
        feedbackCard.classList.add('feedback-card');
        feedbackCard.innerHTML = `
            <h4>${escapeHTML(username.value)} <span>(${escapeHTML(email.value)})</span></h4>
            <p>${escapeHTML(commentsArea.value)}</p>
        `;
        feedbackDisplay.appendChild(feedbackCard);
        form.reset();
        charCount.textContent = '0';
    }
});
function escapeHTML(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
form.addEventListener('click', (e) => {
    e.stopPropagation();
});
document.addEventListener('click', () => {
    console.log('Background clicked! (If you click inside the form, you won\'t see this)');
});