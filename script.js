'use strict';

document.addEventListener('DOMContentLoaded', function () {
  const submitButton = document.getElementById('submitguess');
  const input = document.getElementById('guessField');
  const message = document.getElementById('message');

  const min = 1;
  const max = 10;

  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  const randomNumber = rand(min, max);
  let versuche = 1;

  submitButton.addEventListener('click', function () {
    const userGuess = parseInt(input.value, 10);

    if (userGuess === randomNumber) {
      message.textContent = '🎉 Glückwunsch! Du hast die Zahl in ' + versuche + ' Versuch(en) erraten!';
    } else if (userGuess > randomNumber) {
      versuche++;
      message.textContent = 'Schade! Versuche eine kleinere Zahl.';
    } else {
      versuche++;
      message.textContent = 'Schade! Versuche eine größere Zahl.';
    }

    input.value = '';
    input.focus();
  });
});