var btnCategoria = document.querySelectorAll('.btn-categoria')
var btnCategoriaAll = document.getElementById('btn.categoriaAll');
var btnCategoriaBurguer = document.getElementById('btn.categoria1');
var btnCategoriaBatata = document.getElementById('btn.categoria2');
var btnCategoriaPromo = document.getElementById('btn.categoria3');
var btnCategoriaDrink = document.getElementById('btn.categoria4');
var cardapio = document.getElementById('div-cardapio')
var produtoCatalago = document.querySelectorAll('.btn-moreInfo')
var modalInfo = document.getElementById('modalInfo');
var produtoInfo = document.getElementById('produtoInfo');
var btnCloseInfo = document.getElementById('btn-closeModalInfo');

/* fazer a seleção de produtos por categoria */
produtoCatalago.forEach(button => {
    function renderInfo(produto) {
        produtoInfo.innerHTML = ''
        produtoInfo.innerHTML += `<div class="header-modalInfo">
                    <h4>
                        ${produto.name}
                    </h4>
                </div>
                    <picture>
                    <img src="${produto.image}" alt="hamburguer simples" class="img-catalago">
                </picture>
                <p>
                    ingredientes
                </p>
                <div class="bar-style">
                </div>
                <div class="info-ingredientes">
                    <p class="txt-ingredientes">
                        ${produto.ingredientes}
                    </p>
                </div>
                <h4 class="txt-preco">
                    R$ ${produto.price}
                </h4>
                <button class="btn-compras btn-add-cart" data-id="${produto.id}" onclick="addProdutoCart(${produto.id})">
                <img src="src/images/buttons/shopping-cart-plus.svg" class="btn-cart"></img>
            </button>`;
    }
    button.addEventListener('click', () => {
        const idProduto = Number(button.dataset.id);
        const produto = produtos.find(item => item.id === idProduto);

        modalInfo.style.display = "flex";
        renderInfo(produto)
    })
})
btnCloseInfo.addEventListener("click", () => {
    modalInfo.style.display = 'none';

})
btnCategoriaAll.addEventListener("click", () => {
    btnCategoriaAll.classList.add('btn-select')
    btnCategoriaBurguer.classList.remove('btn-select')
    btnCategoriaBatata.classList.remove('btn-select')
    btnCategoriaPromo.classList.remove('btn-select')
    btnCategoriaDrink.classList.remove('btn-select')

    cardapio.innerHTML = ''
})
btnCategoriaBurguer.addEventListener("click", () => {
    btnCategoriaBurguer.classList.add('btn-select')
    btnCategoriaAll.classList.remove('btn-select')
    btnCategoriaBatata.classList.remove('btn-select')
    btnCategoriaPromo.classList.remove('btn-select')
    btnCategoriaDrink.classList.remove('btn-select')



})
btnCategoriaBatata.addEventListener("click", () => {
    btnCategoriaAll.classList.remove('btn-select')
    btnCategoriaBurguer.classList.remove('btn-select')
    btnCategoriaBatata.classList.add('btn-select')
    btnCategoriaPromo.classList.remove('btn-select')
    btnCategoriaDrink.classList.remove('btn-select')


})
btnCategoriaPromo.addEventListener("click", () => {
    btnCategoriaAll.classList.remove('btn-select')
    btnCategoriaBurguer.classList.remove('btn-select')
    btnCategoriaBatata.classList.remove('btn-select')
    btnCategoriaPromo.classList.add('btn-select')
    btnCategoriaDrink.classList.remove('btn-select')


})
btnCategoriaDrink.addEventListener("click", () => {
    btnCategoriaAll.classList.remove('btn-select')
    btnCategoriaBurguer.classList.remove('btn-select')
    btnCategoriaBatata.classList.remove('btn-select')
    btnCategoriaPromo.classList.remove('btn-select')
    btnCategoriaDrink.classList.add('btn-select')


})