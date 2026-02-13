document.addEventListener('DOMContentLoaded', function() {
const aboutSection = document.querySelector('#myname p');
const changeTextButton = document.createElement('button');
changeTextButton.textContent = 'Hello!';
changeTextButton.addEventListener('click', function() {
aboutSection.textContent = 'Goodbye! >.<';
});
document.querySelector('#myname').appendChild(changeTextButton);
});