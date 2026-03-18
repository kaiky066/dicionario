// --- LIMPEZA DE CACHE (Execute isso uma vez para resetar os dados velhos) ---
if (!localStorage.getItem('versao_db_v2')) {
    localStorage.clear();
    localStorage.setItem('versao_db_v2', 'true');
}

// --- BANCO DE DADOS INICIAL ---
let baseDicionario = JSON.parse(localStorage.getItem('lexicon_db')) || [
    { 
        termo: "Aliteração", 
        tipo: "Figura de Linguagem",
        definicao: "Repetição de sons consonantais.", 
        exemplo: "O rato roeu a roupa.", 
        detalhes: "A aliteração é um recurso fonético que repete sons de consoantes idênticos ou semelhantes."
    },
    { 
        termo: "Anacoluto", 
        tipo: "Figura de Linguagem",
        definicao: "Interrupção da estrutura sintática.", 
        exemplo: "Essas crianças de hoje, elas estão muito espertas.", 
        detalhes: "Ocorre quando um termo é deixado 'solto' na frase."
    }
];

let salasAtivas = JSON.parse(localStorage.getItem('salas_portugues')) || {
    "OITO08": { nome: "8º Ano A", acessos: 0 },
    "NOVE09": { nome: "9º Ano B", acessos: 0 },
    "MED101": { nome: "1º Ensino Médio", acessos: 0 },
    "MED202": { nome: "2º Ensino Médio", acessos: 0 },
    "MED303": { nome: "3º Ensino Médio", acessos: 0 },
    "prof2024": { nome: "teste", acessos: 0 }
};

let sugestoesPendentes = JSON.parse(localStorage.getItem('lexicon_sugestoes')) || [];
let isAdmin = false; 

function salvarDados() { 
    localStorage.setItem('salas_portugues', JSON.stringify(salasAtivas)); 
    localStorage.setItem('lexicon_sugestoes', JSON.stringify(sugestoesPendentes));
    localStorage.setItem('lexicon_db', JSON.stringify(baseDicionario));
}

// --- LOGIN ---
function validarAcesso() {
    const input = document.getElementById('room-code');
    const code = input.value.toUpperCase();
    
    if (salasAtivas[code]) {
        salasAtivas[code].acessos++;
        salvarDados();
        document.getElementById('room-display').innerText = salasAtivas[code].nome;
        document.getElementById('login-screen').classList.add('hidden');
        renderizarDicionario();
    } else {
        input.classList.add('animate-shake', 'ring-2', 'ring-red-500');
        setTimeout(() => input.classList.remove('animate-shake', 'ring-2', 'ring-red-500'), 500);
    }
}

// --- RENDERIZAR ---
function renderizarDicionario(filtro = "") {
    const container = document.getElementById('dictionary-container');
    if (!container) return;
    container.innerHTML = "";
    
    const filtrados = baseDicionario.filter(i => i.termo.toLowerCase().includes(filtro.toLowerCase()));

    filtrados.forEach((item, index) => {
        const corTipo = item.tipo === "Figura de Linguagem" ? "text-purple-600 bg-purple-50" : "text-emerald-600 bg-emerald-50";
        const botaoExcluir = isAdmin 
            ? `<button onclick="removerTermo(${index})" class="p-2 text-rose-500 hover:bg-rose-50 rounded-full transition-colors ml-2"><i class="ph ph-trash text-xl"></i></button>` 
            : '';

        container.innerHTML += `
            <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div class="flex justify-between items-start mb-3">
                    <div onclick="abrirDetalhes(${index})" class="cursor-pointer flex-1">
                        <h3 class="text-2xl font-bold text-slate-800 group-hover:text-blue-600">${item.termo}</h3>
                        <span class="text-[10px] uppercase font-black px-2 py-1 rounded-full ${corTipo}">${item.tipo}</span>
                    </div>
                    ${botaoExcluir}
                </div>
                <p class="text-slate-600 mb-4">${item.definicao}</p>
                <div class="bg-slate-50 p-4 rounded-xl border-l-4 border-blue-400">
                    <p class="text-sm italic text-slate-700">"${item.exemplo}"</p>
                </div>
                <div onclick="abrirDetalhes(${index})" class="mt-4 text-right text-xs font-bold text-slate-400 cursor-pointer hover:text-blue-500">+ Ver mais</div>
            </div>`;
    });
}

// --- ADMIN ---
function abrirAdmin() {
    const pass = prompt("Senha do Professor:");
    if(pass && pass.toLowerCase() === "prof2024") {
        isAdmin = true; 
        document.getElementById('admin-modal').classList.remove('hidden');
        renderizarAdminContent();
        renderizarDicionario(); // Isso faz as lixeiras aparecerem
    } else if (pass !== null) {
        alert("Senha incorreta!");
    }
}

// ... (Mantenha as outras funções: removerTermo, fecharAdmin, abrirDetalhes, etc.)
// Apenas certifique-se que elas usem 'item.definicao' e 'item.exemplo'