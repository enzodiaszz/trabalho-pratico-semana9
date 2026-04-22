// Base de dados

const data = {
    produtos: [
        {
            id: 1,
            nome: "iPhone 13",
            preco: 3999.90,
            categoria: "Celulares",
            imagem: "https://m.media-amazon.com/images/I/41Zbbl4P+LL.jpg",
            descricao: "Smartphone Apple com chip A15 Bionic e câmera dupla.",
            emEstoque: true
        },
        {
            id: 2,
            nome: "Samsung Galaxy S22",
            preco: 3499.90,
            categoria: "Celulares",
            imagem: "https://images.samsung.com/is/image/samsung/p6pim/br/2202/gallery/br-galaxy-s22-s901-sm-s901eidkzto-530801695?$720_576_JPG$",
            descricao: "Celular Samsung com tela AMOLED e ótimo desempenho.",
            emEstoque: true
        },
        {
            id: 3,
            nome: "Dell Inspiron 15",
            preco: 4299.00,
            categoria: "Notebooks",
            imagem: "https://d30u9wim1barf6.cloudfront.net/Custom/Content/Products/98/72/987222_notebook-dell-inspiron-15-5567-15-6-i5-7200u-hd-1tb-8gb-win10-h-cinzanac004646_m1_637136464876865474.webp",
            descricao: "Notebook com processador Intel i5 e 8GB RAM.",
            emEstoque: true
        },
        {
            id: 4,
            nome: "MacBook Air M1",
            preco: 6999.00,
            categoria: "Notebooks",
            imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqi8velnLGFXHvVQLb86nNJB97SCRtLNb-6w&s",
            descricao: "Notebook leve com chip M1 e bateria de longa duração.",
            emEstoque: false
        },
        {
            id: 5,
            nome: "Mouse Logitech G203",
            preco: 149.90,
            categoria: "Acessórios",
            imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHZbUEEJ30_OZ4tA73Tr-4rtJrkZvVjKEOLw&s",
            descricao: "Mouse gamer com iluminação RGB e alta precisão.",
            emEstoque: true
        },
        {
            id: 6,
            nome: "Teclado Mecânico Redragon",
            preco: 299.90,
            categoria: "Acessórios",
            imagem: "https://cdn.awsli.com.br/2500x2500/1318/1318167/produto/215727955/k6c5d5-1-z1gvdpegnx.PNG",
            descricao: "Teclado mecânico com switches azuis e iluminação.",
            emEstoque: true
        },
        {
            id: 7,
            nome: "PlayStation 5",
            preco: 4499.00,
            categoria: "Games",
            imagem: "https://images.kabum.com.br/produtos/fotos/sync_mirakl/939944/xlarge/Console-Playstation-5-Slim-Digital-Edition-825GB-USB-HDMI-Branco_1772549611.png",
            descricao: "Console Sony de nova geração com SSD ultrarrápido.",
            emEstoque: false
        },
        {
            id: 8,
            nome: "Xbox Series S",
            preco: 2799.00,
            categoria: "Games",
            imagem: "https://cms-assets.xboxservices.com/assets/42/36/4236e89d-9beb-4520-8dbd-ae16fcf1c641.jpg?n=Xbox-Series-S_Multi-Feature-1084_Carbon-Aware_1040x990_01.jpg",
            descricao: "Console compacto com ótimo custo-benefício.",
            emEstoque: true
        }
    ]
};


//  Seleção de elementos (DOM)

const lista_produtos = document.getElementById('product-list');

const detalhes_produtos = document.getElementById('product-details');

const buscar = document.querySelector("#search")

const categoria = document.querySelector("#category")

const renderizar = document.querySelector("#btnRender")


// Funções

function formatPrice(preco) {
    let preco_formatado =`R$${preco.toFixed(2)}`;
    return preco_formatado
}



function createProductCard(produto) {
    // Criação e atribuição de classes e atributos
    const card = document.createElement("div");
    card.setAttribute("data-id", produto.id);
    card.classList.add("card");
    
    // Inserção do conteúdo no card
    card.innerHTML = 
    `<h3>${produto.nome}</h3>
    <img src="${produto.imagem}" alt="${produto.nome}">
    <p>Preço: ${formatPrice(produto.preco)}</p>
    <button class="btn-detalhes">Ver detalhes</button>
    <button class="btn-destacar">Destacar</button>
    `;

    //Estilização básica do card
    card.style.padding = "60px";
    card.style.borderRadius = "10px";
    card.style.boxShadow = "0px 0px 10px black";


    const btnDetalhes = card.querySelector(".btn-detalhes");
    const btnDestacar = card.querySelector(".btn-destacar");

    btnDetalhes.addEventListener("click", () => showProductDetails(produto))
    btnDestacar.addEventListener("click", () => card.classList.toggle("destacado"))
    
    
    
    return card;
}



function renderProducts(produtos) {
    lista_produtos.innerHTML = "";

    produtos.forEach(card => lista_produtos.appendChild(card));
}

function renderCategories() {
    const barra_categorias = document.getElementById("category");


    let categorias_repetidas = [];
    barra_categorias.innerHTML = `<option value="Todas">Todas</option>`


    for (let i = 0; i < data.produtos.length; i++) {
        let categoria_especifica = data.produtos[i].categoria;
        if (!categorias_repetidas.includes(categoria_especifica)) {
            barra_categorias.innerHTML += `<option value="${categoria_especifica}">${categoria_especifica}</option>`;
            categorias_repetidas.push(categoria_especifica)
        }
    }
}

function showProductDetails(produto) {
    detalhes_produtos.innerHTML = `
        <h3>DETALHES</h3>
        <h4>Produto: ${produto.nome}</h4>
        <h4>Preço: ${formatPrice(produto.preco)}</h4>
        <h4>Categoria: ${produto.categoria}</h4>
        <h4>Status: ${produto.emEstoque ? "Em estoque" : "Fora de estoque"}</h4>
        <h4>Descrição: ${produto.descricao}</h4>
    `;

    detalhes_produtos.style.backgroundColor = "black";
}

function filterProducts() {   
    const textoBusca = buscar.value.toLowerCase();
    const categoriaSelecionada = categoria.value;

    const produtosFiltrados = data.produtos.filter(produto => {
        const nomeContem = produto.nome.toLowerCase().includes(textoBusca);
        const categoriasBate = categoriaSelecionada === "Todas" || produto.categoria === categoriaSelecionada;

        return nomeContem && categoriasBate;

    });

    return produtosFiltrados;
}


// Eventos (addEventListener)


//Funcionalidade de busca que mostra os produtos em tempo real
buscar.addEventListener("input", () => {
    const produtosFiltrados = filterProducts();
    const cards = produtosFiltrados.map(produto => createProductCard(produto));
    renderProducts(cards);
})

renderCategories();

categoria.addEventListener("change", () => {
    const produtosFiltrados = filterProducts();
    const cards = produtosFiltrados.map(produto => createProductCard(produto));
    renderProducts(cards);
});

renderizar.addEventListener ("click", () => {
    const produtosFiltrados = filterProducts();
    const cards = produtosFiltrados.map(produto => createProductCard(produto));const render = renderProducts(cards);

    const todosCards = document.querySelectorAll(".card");
    todosCards.forEach(card => {
        console.log(card); 
        console.log(card.dataset.id);
});

});

// Uso de querySelectorAll




