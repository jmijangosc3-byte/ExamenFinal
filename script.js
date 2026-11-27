const input = document.getElementById('celsius');
const button = document.getElementById('convert');
const fahrenheitOutput = document.getElementById('fahrenheit');
const stateOutput = document.getElementById('state');
const descriptionOutput = document.getElementById('state-description');
const stateDot = document.getElementById('state-dot');
const cards = {
  solid: document.getElementById('card-solid'),
  liquid: document.getElementById('card-liquid'),
  gas: document.getElementById('card-gas')
};

function identifyWaterState(celsius) {
  if (celsius < 0) {
    return { key: 'solid', name: 'Sólido — hielo', description: 'El agua se encuentra congelada.' };
  }
  if (celsius === 0) {
    return { key: 'solid', name: 'Punto de congelación', description: 'A 0 °C el agua puede estar cambiando entre sólido y líquido.' };
  }
  if (celsius < 100) {
    return { key: 'liquid', name: 'Líquido — agua', description: 'En este intervalo, el agua permanece en estado líquido.' };
  }
  if (celsius === 100) {
    return { key: 'gas', name: 'Punto de ebullición', description: 'A 100 °C el agua puede estar cambiando entre líquido y vapor.' };
  }
  return { key: 'gas', name: 'Gaseoso — vapor', description: 'El agua se encuentra en estado gaseoso, como vapor.' };
}

function convertTemperature() {
  const rawValue = input.value.trim();
  if (rawValue === '' || !Number.isFinite(Number(rawValue))) {
    stateOutput.textContent = 'Falta la temperatura';
    descriptionOutput.textContent = 'Escribe un valor numérico en grados Celsius.';
    fahrenheitOutput.textContent = '—';
    stateDot.className = 'state-dot';
    Object.values(cards).forEach(card => card.classList.remove('active'));
    input.focus();
    return;
  }

  const celsius = Number(rawValue);
  const fahrenheit = (celsius * 1.8) + 32;
  const state = identifyWaterState(celsius);

  fahrenheitOutput.textContent = Number(fahrenheit.toFixed(2)).toString();
  stateOutput.textContent = state.name;
  descriptionOutput.textContent = state.description;
  stateDot.className = `state-dot ${state.key}`;

  Object.entries(cards).forEach(([key, card]) => {
    card.classList.toggle('active', key === state.key);
  });
}

button.addEventListener('click', convertTemperature);
input.addEventListener('keydown', event => {
  if (event.key === 'Enter') convertTemperature();
});
