// Banco de dados fictício para os artigos do blog
const posts = [
    {
        title: "A Corrida pelo Título Aquece o Campeonato",
        excerpt: "Faltando poucas rodadas para o fim, os líderes da tabela se enfrentam em um clássico que promete parar o país.",
        tag: "Campeonato",
        image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80",
        likes: 18
    },
    {
        title: "Janela de Transferências: Quem chega e quem sai?",
        excerpt: "Os clubes europeus estão com os cofres abertos e grandes estrelas do futebol mundial cogitam mudar de ares nesta temporada.",
        tag: "Mercado",
        image: "https://images.unsplash.com/photo-1540747737956-378724044282?auto=format&fit=crop&w=600&q=80",
        likes: 34
    },
    {
        title: "Análise Tática: O segredo da defesa menos vazada",
        excerpt: "Entenda os movimentos de cobertura e a compactação defensiva que transformaram o azarão na melhor defesa do torneio.",
        tag: "Tática",
        image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=600&q=80",
        likes: 27
    }
];

// Função responsável por construir os cards de notícia na tela
function renderPosts() {
    const container = document.getElementById('posts-container');
    container.innerHTML = ''; // Limpa o container antes de renderizar

    posts.forEach((post, index) => {
        const postElement = document.createElement('article');
        postElement.classList.add('post-card');
        
        postElement.innerHTML = `
            <img src="${post.image}" alt="${post.title}" class="post-image">
            <div class="post-content">
                <span class="post-tag">${post.tag}</span>
                <h2 class="post-title">${post.title}</h2>
                <p class="post-excerpt">${post.excerpt}</p>
                <button class="like-btn" onclick="likePost(${index})">❤️ Curtir (${post.likes})</button>
            </div>
        `;
        
        container.appendChild(postElement);
    });
}

// Função para incrementar as curtidas de forma independente
window.likePost = function(index) {
    posts[index].likes++;
    renderPosts(); // Atualiza a interface gráfica
};

// Gerenciamento do Modo Escuro
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.body.removeAttribute('data-theme');
        themeToggle.textContent = '🌙';
    } else {
        document.body.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
    }
});

// Executa a função principal assim que a estrutura do site estiver pronta
document.addEventListener('DOMContentLoaded', renderPosts);