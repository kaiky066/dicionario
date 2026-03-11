// --- BANCO DE DADOS INICIAL ---
let baseDicionario = JSON.parse(localStorage.getItem('lexicon_db')) || [
    { 
        termo: "Aliteração", 
        def: "Repetição de sons consonantais.", 
        ex: "O rato roeu a roupa.", 
        tipo: "Figura de Linguagem",
        detalhes: "A aliteração é um recurso fonético que repete sons de consoantes idênticos ou semelhantes."
    },
    { 
        termo: "Anacoluto", 
        def: "Interrupção da estrutura sintática.", 
        ex: "Essas crianças de hoje, elas estão muito espertas.", 
        tipo: "Figura de Linguagem",
        detalhes: "Ocorre quando um termo é deixado 'solto' na frase porque o falante interrompe o raciocínio."
    },
    { 
        termo: "Antítese", 
        def: "Aproximação de termos opostos.", 
        ex: "O dia e a noite se encontram.", 
        tipo: "Figura de Linguagem",
        detalhes: "Utiliza palavras com sentidos contrários para enfatizar um contraste lógico."
    },
    { 
        termo: "Adjunto Adnominal", 
        def: "Termo que caracteriza um substantivo.", 
        ex: "O carro azul sumiu.", 
        tipo: "Termo Técnico",
        detalhes: "É a função sintática de palavras que acompanham o substantivo para especificá-lo."
    },
    { 
        termo: "Sintaxe", 
        def: "Estudo da função das palavras.", 
        ex: "Sujeito e Predicado.", 
        tipo: "Termo Técnico",
        detalhes: "Estuda como as palavras se relacionam para formar frases e orações."
    }
];

baseDicionario.sort((a, b) => a.termo.localeCompare(b.termo));

let salasAtivas = JSON.parse(localStorage.getItem('salas_portugues')) || {
    "OITO08": { nome: "8º Ano A", acessos: 0 },
    "NOVE09": { nome: "9º Ano B", acessos: 0 },
    "MED101": { nome: "1º Ensino Médio", acessos: 0 },
    "MED202": { nome: "2º Ensino Médio", acessos: 0 },
    "MED303": { nome: "3º Ensino Médio", acessos: 0 }
};

let sugestoesPendentes = JSON.parse(localStorage.getItem('lexicon_sugestoes')) || [];
let isAdmin = false; 

function salvarDados() { 
    localStorage.setItem('salas_portugues', JSON.stringify(salasAtivas)); 
    localStorage.setItem('lexicon_sugestoes', JSON.stringify(sugestoesPendentes));
    localStorage.setItem('lexicon_db', JSON.stringify(baseDicionario));
}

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

function renderizarDicionario(filtro = "") {
    const container = document.getElementById('dictionary-container');
    if (!container) return;
    container.innerHTML = "";
    
    const filtrados = baseDicionario.filter(i => i.termo.toLowerCase().includes(filtro.toLowerCase()));

    filtrados.forEach((item, index) => {
        const corTipo = item.tipo === "Figura de Linguagem" ? "text-purple-600 bg-purple-50" : "text-emerald-600 bg-emerald-50";
        const botaoExcluir = isAdmin 
            ? `<button onclick="removerTermo(${index})" class="p-2 text-rose-500 hover:bg-rose-50 rounded-full transition-colors ml-2">
                 <i class="ph ph-trash text-xl"></i>
               </button>` 
            : '';

        container.innerHTML += `
            <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group relative">
                <div class="flex justify-between items-start mb-3">
                    <div onclick="abrirDetalhes(${index})" class="cursor-pointer flex-1">
                        <h3 class="text-2xl font-bold text-slate-800 group-hover:text-blue-600">${item.termo}</h3>
                        <span class="text-[10px] uppercase font-black px-2 py-1 rounded-full ${corTipo}">${item.tipo}</span>
                    </div>
                    ${botaoExcluir}
                </div>
                <p class="text-slate-600 mb-4">${item.def}</p>
                <div class="bg-slate-50 p-4 rounded-xl border-l-4 border-blue-400">
                    <span class="text-xs font-bold text-blue-400 uppercase block mb-1">Exemplo prático</span>
                    <p class="text-sm italic text-slate-700">"${item.ex || 'Exemplo não definido'}"</p>
                </div>
                <div onclick="abrirDetalhes(${index})" class="mt-4 text-right text-xs font-bold text-slate-400 cursor-pointer hover:text-blue-500">+ Ver mais</div>
            </div>`;
    });
}

function removerTermo(index) {
    if(confirm(`Deseja apagar "${baseDicionario[index].termo}" permanentemente?`)) {
        baseDicionario.splice(index, 1);
        salvarDados();
        renderizarDicionario();
    }
}

// --- FUNÇÕES DE SUGESTÃO (ALUNO) ---
function abrirFormSugerir() {
    document.getElementById('modal-sugerir').classList.remove('hidden');
}

function fecharModalSugerir() {
    document.getElementById('modal-sugerir').classList.add('hidden');
}

function enviarSugestao() {
    const termo = document.getElementById('sug-termo').value;
    const def = document.getElementById('sug-def').value;
    const ex = document.getElementById('sug-ex').value;
    const autor = document.getElementById('sug-autor').value;

    if(!termo || !def || !ex || !autor) return alert("Preencha todos os campos!");

    const novaSugestao = { 
        id: Date.now(), 
        termo, 
        def, 
        ex, 
        autor, 
        tipo: "Figura de Linguagem" 
    };

    sugestoesPendentes.push(novaSugestao);
    salvarDados();
    
    alert("Sugestão enviada com sucesso!");
    fecharModalSugerir();
    
    // Limpar campos
    document.getElementById('sug-termo').value = "";
    document.getElementById('sug-def').value = "";
    document.getElementById('sug-ex').value = "";
    document.getElementById('sug-autor').value = "";
}

// --- FUNÇÕES DO ADMIN (PROFESSOR) ---
function abrirAdmin() {
    if (isAdmin) {
        renderizarAdminContent();
        document.getElementById('admin-modal').classList.remove('hidden');
        return;
    }

    const pass = prompt("Senha do Professor:");
    if(pass && pass.toLowerCase() === "prof2024") {
        isAdmin = true; 
        renderizarAdminContent();
        renderizarDicionario(); 
        document.getElementById('admin-modal').classList.remove('hidden');
    } else {
        alert("Senha incorreta!");
    }
}

function renderizarAdminContent() {
    const report = document.getElementById('report-content');
    report.innerHTML = Object.entries(salasAtivas).map(([cod, info]) => `
        <div class="flex justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
            <div><b>${info.nome}</b><br><small class="text-slate-400">${cod}</small></div>
            <div class="text-right"><b class="text-blue-600 text-xl">${info.acessos}</b><br><small class="text-slate-400 uppercase text-[10px] font-bold">Usos</small></div>
        </div>`).join('');

    const listaSug = document.getElementById('lista-sugestoes');
    if(sugestoesPendentes.length === 0) {
        listaSug.innerHTML = '<p class="text-slate-400 text-center text-sm italic">Nenhuma nova sugestão.</p>';
        return;
    }

    listaSug.innerHTML = sugestoesPendentes.map(s => `
        <div class="p-5 bg-slate-50 rounded-2xl border border-slate-200">
            <p class="text-[10px] font-black text-slate-400 uppercase mb-2">Enviado por: ${s.autor}</p>
            <h4 class="text-xl font-bold text-slate-800">${s.termo}</h4>
            <p class="text-sm text-slate-600 my-2"><b>Definição:</b> ${s.def}</p>
            <p class="text-sm italic text-slate-500 mb-4">"${s.ex}"</p>
            <div class="grid grid-cols-2 gap-2">
                <button onclick="decidirSugestao(${s.id}, true)" class="py-2 bg-emerald-500 text-white rounded-lg font-bold text-sm hover:bg-emerald-600 transition-colors">✓ Aprovar</button>
                <button onclick="decidirSugestao(${s.id}, false)" class="py-2 bg-rose-500 text-white rounded-lg font-bold text-sm hover:bg-rose-600 transition-colors">✕ Recusar</button>
            </div>
        </div>`).join('');
}

function decidirSugestao(id, aprovado) {
    const index = sugestoesPendentes.findIndex(s => s.id === id);
    const sug = sugestoesPendentes[index];

    if(aprovado) {
        baseDicionario.push({
            termo: sug.termo,
            def: sug.def,
            ex: sug.ex,
            tipo: sug.tipo,
            detalhes: "Sugestão aprovada da comunidade."
        });
        baseDicionario.sort((a, b) => a.termo.localeCompare(b.termo));
    }

    sugestoesPendentes.splice(index, 1);
    salvarDados();
    renderizarDicionario(); 
    renderizarAdminContent();
}

function fecharAdmin() { 
    document.getElementById('admin-modal').classList.add('hidden'); 
}

function abrirDetalhes(idx) {
    const item = baseDicionario[idx];
    const modal = document.getElementById('detail-modal');
    document.getElementById('detail-content').innerHTML = `
        <h2 class="text-3xl font-black text-slate-900 mb-2">${item.termo}</h2>
        <span class="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold mb-6">${item.tipo}</span>
        <p class="text-slate-600 text-lg leading-relaxed mb-6">${item.detalhes || "Explicação detalhada em breve."}</p>
        <div class="bg-slate-900 p-6 rounded-2xl text-white">
            <p class="text-xs font-bold text-slate-400 uppercase mb-2">Contexto do Exemplo</p>
            <p class="italic text-lg">"${item.ex}"</p>
        </div>
    `;
    modal.classList.remove('hidden');
}

function fecharDetalhes() { document.getElementById('detail-modal').classList.add('hidden'); }
function filtrarTermos() { renderizarDicionario(document.getElementById('search-input').value); }
function fazerLogout() { if(confirm("Deseja sair da sala?")) location.reload(); }