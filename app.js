// Desafio Amigo Secreto — Solução completa
// Autor: (Gerado com auxílio do ChatGPT para estudo)
// Regras implementadas:
// - Adiciona nomes não vazios, sem duplicar, e atualiza a lista visual.
// - Permite adicionar com Enter.
// - Sorteia um amigo aleatório da lista e mostra o resultado.
// - Mensagens de erro amigáveis e foco no input para agilizar o uso.

const amigos = [];

const input = document.getElementById('amigo');
const listaAmigosEl = document.getElementById('listaAmigos');
const resultadoEl = document.getElementById('resultado');

function limparResultado() {
  if (resultadoEl) resultadoEl.innerHTML = '';
}

function renderLista() {
  if (!listaAmigosEl) return;
  listaAmigosEl.innerHTML = '';
  amigos.forEach((nome, idx) => {
    const li = document.createElement('li');
    li.textContent = `${idx + 1}. ${nome}`;
    listaAmigosEl.appendChild(li);
  });
}

function adicionarAmigo() {
  const nome = (input?.value || '').trim();

  if (!nome) {
    alert('Digite um nome antes de adicionar.');
    input?.focus();
    return;
  }

  // Evita duplicados (case-insensitive)
  const jaExiste = amigos.some(n => n.toLowerCase() === nome.toLowerCase());
  if (jaExiste) {
    alert('Esse nome já foi adicionado.');
    input?.select();
    return;
  }

  amigos.push(nome);
  input.value = '';
  input.focus();
  limparResultado();
  renderLista();
}

function sortearAmigo() {
  limparResultado();

  if (amigos.length === 0) {
    alert('Adicione pelo menos um nome para realizar o sorteio.');
    input?.focus();
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  const sorteado = amigos[indice];

  const li = document.createElement('li');
  li.textContent = `🎉 Amigo secreto sorteado: ${sorteado}`;
  resultadoEl.appendChild(li);
}

// Suporte para tecla Enter no input
document.addEventListener('DOMContentLoaded', () => {
  input?.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      adicionarAmigo();
    }
  });
});

// Expondo funções globais (para os botões inline do HTML)
window.adicionarAmigo = adicionarAmigo;
window.sortearAmigo = sortearAmigo;
