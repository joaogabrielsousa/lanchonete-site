var btnAddCart = document.querySelectorAll('.btn-add-cart');
var modalCart = document.getElementById('modalCart');
var btnCart = document.getElementById('btn-cart1');
var btnCloseCart = document.getElementById('btnCloseCart');
var btnRemoveProduto = document.querySelectorAll('.remove-product');
var cartProduct = document.getElementById('cart');
var valorTotalHtml = document.getElementById('card-total')
var btnFinalizarPedido = document.getElementById('btn-finalizarPedido')

var cart = [];
var valorTotal = 0;

btnCart.addEventListener("click", () => {
    modalCart.style.display = 'flex';
})
btnCloseCart.addEventListener("click", () => {
    modalCart.style.display = 'none';
})

function renderCart() {
    cartProduct.innerHTML = ''
    for (let index = 0; index < cart.length; index++) {
        const produto = cart[index];
        cartProduct.innerHTML += `
        <div class="card" >
        <div class="produto">
        <img src="${produto.image}" alt="${produto.name}"
        class="img-produto">
                            <div class="about-produto">
                                <h4>
                                    ${produto.name}
                                </h4>
                                <div class="quantidade">
                                    <button class="btn-menos menos-quantidade" data-id="${produto.id}">
                                    <img src="src/images/buttons/minus.svg" alt="">
                                </button>
                                <span class="number-quantida">
                                    ${produto.quantidade}
                                </span>
                                <button class="btn-mais mais-quantidade" data-id="${produto.id}">
                                    <img src="src/images/buttons/plus.svg" alt="">
                                </button>
                                </div>
                            </div>
                            <div class="value-more">
                            <h4>
                            R$${produto.price}
                            </h4>
                            <button class="btn-remove remove-product"
                            data-id="${produto.id}">
                            <img src="src/images/buttons/trash.svg" alt="">
                            </button>
                            </div>
                            </div>
                            </div>
                            `
    }

    valorTotalHtml.innerHTML = `R$ ${valorTotal}`
}
function addProdutoCart(id) {
    const idProduto = id;
    const produto = produtos.find(item => item.id === idProduto)
    produto.quantidade = 1
    const verificação = cart.find(item => item.id === idProduto)
        if (produto === verificação) {
            window.alert(`você já adicionou este item ao carrinho`)
        } else {
            cart.push(produto);
            valorTotal = valorTotal + produto.price
        }

        renderCart();
}
/* ADD PRODUTO AO CARRINHO */
btnAddCart.forEach(button => {
    button.addEventListener("click", () => {
        const idProduto = Number(button.dataset.id);

        addProdutoCart(idProduto)
    })
});

cartProduct.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    const idProduto = Number(button.dataset.id);
    const produto = cart.find(item => item.id === idProduto)
    const quantidade = produto.quantidade;

    if (!button) return;

    if (button.classList.contains('remove-product')) {
        valorTotal = valorTotal - produto.price
        cart = cart.filter(item => item.id !== idProduto);

    } else if (button.classList.contains('mais-quantidade')) {
        /* aumenta a quantidade de produto */
        produto.quantidade++
        valorTotal = valorTotal + produto.price
    } else if (button.classList.contains('menos-quantidade')) {
        if (produto.quantidade > 1) {
            produto.quantidade--
            valorTotal = valorTotal - produto.price
        }
    }

    renderCart();
});
btnFinalizarPedido.addEventListener('click', () => {
    const numero = '5521992747081';
    let mensagem = `Gostaria de fazer um pedido \n\n`;
    cart.forEach((produto) => {
        mensagem += `${produto.quantidade}x ${produto.name}\n`;
    });

    mensagem += `\nTotal: R$ ${valorTotal}`;
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, '_blank');
});