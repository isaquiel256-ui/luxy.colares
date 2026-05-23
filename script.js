let total = 0;

function comprar(produto){

  let lista = document.getElementById("lista");

  let item = document.createElement("li");

  item.textContent = produto;

  lista.appendChild(item);

  total++;

  document.getElementById("total").textContent = total;

  alert(produto + " adicionado ao carrinho!");
}