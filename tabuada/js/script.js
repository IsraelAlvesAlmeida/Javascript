
// Seleção de elementos do DOM
const form = document.getElementById('form-tabuada');
const numberInput = document.getElementById('number');
const multiplicadorInput = document.getElementById('multiplicador');
const resultNumber = document.getElementById('result-number');
const resultContainer = document.querySelector('#result-table .card-body div'); // container dos resultados


// Função para calcular a tabuada
function calculateTabuada(event) {
    event.preventDefault(); // evita reload da página

    const number = parseInt(numberInput.value);
    const multiplier = parseInt(multiplicadorInput.value);

    if(isNaN(multiplier) || multiplier < 1) {
        resultContainer.innerHTML = '<p class="text-muted fst-italic">Informe um multiplicador válido (1 ou mais)....</p>';
        return;
    }

    // Caso não seja número válido
    if (isNaN(number)) {
        resultTitle.innerHTML = '';
        resultContainer.innerHTML = '<p class="text-muted fst-italic">Informe um número para calcular uma tabuada...</p>';
        return;
    }

    // Atualiza título
    resultNumber.innerHTML = number;

    // Gera HTML das operações
    let operationsHTML = '';
    for (let i = 1; i <= multiplier; i++) {
        const result = number * i;
        operationsHTML += `
            <div class="alert alert-info d-flex justify-content-between align-items-center mb-2 fade-in" role="alert">
                <span class="fw-bold">${number} x ${i} =</span>
                <span class="badge bg-success fs-6">${result}</span>
            </div>
        `;
    }

    // Insere no container
    resultContainer.innerHTML = operationsHTML;

    // Aplica efeito de fade-in
    const alerts = document.querySelectorAll('.fade-in');
    alerts.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('show');
        }, index * 100); // atraso progressivo para cada linha
    });
}

// Listener do formulário
form.addEventListener('submit', calculateTabuada);
