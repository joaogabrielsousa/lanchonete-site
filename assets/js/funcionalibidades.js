var btnCategoriaAll = document.getElementById('btn.categoriaAll');
var btnCategoriaBurguer = document.getElementById('btn.categoria1');
var btnCategoriaBatata = document.getElementById('btn.categoria2');
var btnCategoriaPromo = document.getElementById('btn.categoria3');
var btnCategoriaDrink = document.getElementById('btn.categoria4');

var modalInfo = document.getElementById('modalInfo');
var produtoIndo = document.getElementById('produtoInfo');
var btnCloseInfo = document.getElementById('btn-closeModalInfo');

var modalCart = document.getElementById('modalCart');
var btnCart = document.getElementById('btn-cart1');
var btnCloseCart = document.getElementById('btnCloseCart');
var btnBuyCart = document.getElementById('btn-buyCart');

btnCloseInfo.addEventListener("click", () => {
    modalInfo.style.display = 'none';
})

btnCart.addEventListener("click", () => {
    modalCart.style.display = 'flex';
})
btnCloseCart.addEventListener("click", () => {
    modalCart.style.display = 'none';
})

