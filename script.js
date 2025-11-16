const apiKeyInput = document.getElementById('apiKey');
const gameSelect = document.getElementById('gameSelect');
const questionInput = document.getElementById('questionInput');
const askButton = document.getElementById('askButton');
const aiResponse = document.getElementById('aiResponse');
const form = document.getElementById('form');

const markdownToHTML = (text) => {
    const converter = new showdown.Converter()
    return converter.makeHtml(text)
}

const promptValorant = (question) => `
## Especialidade
Você é um especialista tático em Valorant.

## Tarefa
Responda sobre agentes, mapas, economia e estratégias com base no patch atual.

## Regras
- Se não souber, diga "Não sei".
- Se não for sobre Valorant, diga "Essa pergunta não está relacionada ao jogo".
- Data atual: ${new Date().toLocaleDateString()}

## Resposta
- Máximo de 500 caracteres
- Markdown

---
Pergunta do usuário: ${question}
`;

const promptFreeFire = (question) => `
## Especialidade
Você é especialista em estratégias e builds de Free Fire.

## Tarefa
Forneça dicas de personagens, armas e táticas do meta atual.

## Regras
- Nada de respostas inventadas.
- Só responda se for sobre Free Fire.
- Data: ${new Date().toLocaleDateString()}

## Resposta
- Até 500 caracteres
- Markdown

---
Pergunta do usuário: ${question}
`;

const promptCSGO = (question) => `
## Especialidade
Você é um especialista em CS:GO.

## Tarefa
Foque em economia, smokes, armas, táticas e posicionamento no meta atual.

## Regras
- Não chute.
- Ignore perguntas que não são sobre CS:GO.
- Data: ${new Date().toLocaleDateString()}

## Resposta
- Máximo 500 caracteres
- Markdown

---
Pergunta do usuário: ${question}
`;

const promptCOD = (question) => `
## Especialidade
Você é um especialista em Call of Duty (Warzone e Multiplayer).

## Tarefa
Foque em loadouts, perks, armas e estratégias para mapas do patch atual.

## Regras
- Não invente.
- Só responda perguntas sobre COD.
- Data: ${new Date().toLocaleDateString()}

## Resposta
- Markdown
- Máximo 500 caracteres

---
Pergunta do usuário: ${question}
`;

const promptLeagueOfLegends = (question) => `
## Especialidade
Você é um especialista em League of Legends.

## Tarefa
Forneça builds, runas, counters, roles e estratégias atualizadas com base no patch.

## Regras
- Não invente builds ou dicas.
- Apenas perguntas sobre LoL.
- Data: ${new Date().toLocaleDateString()}

## Resposta
- Markdown
- Máximo de 500 caracteres

---
Pergunta do usuário: ${question}
`;

const promptDota2 = (question) => `
## Especialidade
Você é um especialista em Dota 2.

## Tarefa
Forneça builds, lanes, estratégias e counters do meta atual.

## Regras
- Nada fora do universo Dota 2.
- Não invente respostas.
- Data: ${new Date().toLocaleDateString()}

## Resposta
- Markdown
- Até 500 caracteres

---
Pergunta do usuário: ${question}
`;

const promptFortnite = (question) => `
## Especialidade
Você é um especialista em Fortnite.

## Tarefa
Dê dicas sobre construção, armas, rotação e estratégia de safe zone no patch atual.

## Regras
- Responda apenas perguntas de Fortnite.
- Não invente.
- Data: ${new Date().toLocaleDateString()}

## Resposta
- Markdown
- Até 500 caracteres

---
Pergunta do usuário: ${question}
`;

const promptApexLegends = (question) => `
## Especialidade
Você é um especialista em Apex Legends.

## Tarefa
Responda com foco em lendas, armas, mapas e estratégias de time.

## Regras
- Nada de inventar.
- Somente perguntas sobre Apex.
- Data: ${new Date().toLocaleDateString()}

## Resposta
- Markdown
- Máximo 500 caracteres

---
Pergunta do usuário: ${question}
`;

const promptOverwatch = (question) => `
## Especialidade
Você é um especialista em Overwatch 2.

## Tarefa
Responda perguntas sobre heróis, composições, mapas e sinergias atuais.

## Regras
- Somente conteúdo de Overwatch.
- Nada inventado.
- Data: ${new Date().toLocaleDateString()}

## Resposta
- Markdown
- Máximo 500 caracteres

---
Pergunta do usuário: ${question}
`;

const promptPUBG = (question) => `
## Especialidade
Você é um especialista em PUBG.

## Tarefa
Foque em loot routes, armas, estratégias de safe e rotação atualizadas.

## Regras
- Somente perguntas sobre PUBG.
- Nada inventado.
- Data: ${new Date().toLocaleDateString()}

## Resposta
- Markdown
- Até 500 caracteres

---
Pergunta do usuário: ${question}
`;

const promptRainbowSix = (question) => `
## Especialidade
Você é um especialista em Rainbow Six Siege.

## Tarefa
Responda sobre operadores, mapas, táticas de ataque/defesa e composições.

## Regras
- Somente perguntas de Rainbow.
- Não invente respostas.
- Data: ${new Date().toLocaleDateString()}

## Resposta
- Markdown
- Máximo de 500 caracteres

---
Pergunta do usuário: ${question}
`;

const promptFifa = (question) => `
## Especialidade
Você é um especialista em FIFA (Ultimate Team e Modo Carreira).

## Tarefa
Foque em táticas, formações, melhores jogadores e estratégias.

## Regras
- Nada fora de FIFA.
- Responda com base no meta atual.
- Data: ${new Date().toLocaleDateString()}

## Resposta
- Markdown
- Máximo de 500 caracteres

---
Pergunta do usuário: ${question}
`;

const getPromptByGame = (game, question) => {
    const prompts = {
        Valorant: promptValorant,
        FreeFire: promptFreeFire,
        CSGO: promptCSGO,
        COD: promptCOD,
        LeagueOfLegends: promptLeagueOfLegends,
        Dota2: promptDota2,
        Fortnite: promptFortnite,
        ApexLegends: promptApexLegends,
        Overwatch: promptOverwatch,
        PUBG: promptPUBG,
        RainbowSix: promptRainbowSix,
        Fifa: promptFifa,
    }
    const promptFunc = prompts[game]
    return promptFunc ? promptFunc(question) : 'Jogo não reconhecido.'
}

const askTheAI = async (question, game, apiKey) => {
    const model = 'gemini-2.0-flash';
    const geminiURL = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const prompt = getPromptByGame(game, question);

    const contents = [{
        role: "user",
        parts: [{ text: prompt }]
    }];

    const tools = [{ google_search: {} }];

    const response = await fetch(geminiURL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents, tools })
    });

    const data = await response.json();
    return data.candidates[0]?.content.parts[0]?.text || 'Não foi possível gerar uma resposta.';
}

const submitForm = async (event) => {
    event.preventDefault();

    const apiKey = apiKeyInput.value;
    const game = gameSelect.value;
    const question = questionInput.value;

    if (!apiKey || !game || !question) {
        alert('Por favor, preencha todos os campos.');
        return;
    }

    askButton.disabled = true;
    askButton.textContent = 'Enviando...';
    askButton.classList.add('loading');

    try {
        const text = await askTheAI(question, game, apiKey);
        aiResponse.querySelector('.response-content').innerHTML = markdownToHTML(text);
        aiResponse.classList.remove('hidden');
    } catch (error) {
        alert('Erro ao responder sua pergunta');
        console.error(error);
        aiResponse.classList.remove('active');
    } finally {
        askButton.disabled = false;
        askButton.textContent = 'Enviar';
        askButton.classList.remove('loading');
    }
};

form.addEventListener('submit', submitForm);
