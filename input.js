function getElement(id) {
  return document.getElementById(id);
}

// Deligation technique

const productContainer = getElement('product-container');
productContainer.addEventListener('click', function (e) {
  if (e.target.className.includes('cart-btn')) {
    const cartBtn = e.target;
    const productImg = cartBtn.parentNode.parentNode.children[0].children[0].src;
    const productTittle = cartBtn.parentNode.parentNode.children[1].children[1].textContent;
    const productPrice = cartBtn.parentNode.parentNode.children[1].children[2].children[0].textContent;

    const totalPrice = getElement('total-price').textContent;
    const price = Number(productPrice) + Number(totalPrice);
    getElement('total-price').textContent = price;

    const cartContainer = getElement('cart-container');
    const newCart = document.createElement('div');
    newCart.innerHTML = `<div class="bg-[#F3F3F3] rounded-xl flex justify-between p-4 ">
                  <img src="${productImg}" alt="" class="w-10" />
                  <div>
                    <h2 class="font-bold">${productTittle}</h2>
                    <h2> ${productPrice}</h2>
                  </div>
        </div>`;
    cartContainer.appendChild(newCart);

    const totalQuantity = getElement('total-quantity').textContent;
    const currentQuantity = Number(totalQuantity) + 1;
    getElement('total-quantity').textContent = currentQuantity;

    const clearButton = getElement('clear-btn');
    clearButton.addEventListener('click', function () {
      getElement('cart-container').textContent = '';

      getElement('total-price').textContent = '0';

      getElement('total-quantity').textContent = '0';
    });
  }
});

// Travers Technique
// const cartBtns = document.getElementsByClassName('cart-btn');
// for (const cartButton of cartBtns) {
//   cartButton.addEventListener('click', function () {
//     const productImg = cartButton.parentNode.parentNode.children[0].children[0].src;
//     const productTittle = cartButton.parentNode.parentNode.children[1].children[1].textContent;
//     const productPrice = cartButton.parentNode.parentNode.children[1].children[2].children[0].textContent;

//     const totalPrice = getElement('total-price').textContent;
//     const price = Number(productPrice) + Number(totalPrice);
//     getElement('total-price').textContent = price;

//     const cartContainer = getElement('cart-container');
//     const newCart = document.createElement('div');
//     newCart.innerHTML = `<div class="bg-[#F3F3F3] rounded-xl flex justify-between p-4 ">
//                   <img src="${productImg}" alt="" class="w-10" />
//                   <div>
//                     <h2 class="font-bold">${productTittle}</h2>
//                     <h2> ${productPrice}</h2>
//                   </div>
//         </div>`;
//     cartContainer.appendChild(newCart);

//     const totalQuantity = getElement('total-quantity').textContent;
//     const currentQuantity = Number(totalQuantity) + 1;
//     getElement('total-quantity').textContent = currentQuantity;

//     const clearButton = getElement('clear-btn');
//     clearButton.addEventListener('click', function () {
//       getElement('cart-container').textContent = '';

//       getElement('total-price').textContent = '0';

//       getElement('total-quantity').textContent = '0';
//     });
//   });
// }

//   Traditional Way
// const cartbtn = getElement('cart-btn-id');
// cartbtn.addEventListener('click', function () {
//   const price = getElement('price-1').textContent;
//   const title = getElement('title-1').textContent;

//   //   total price k dhoro
//   const totalPrice = getElement('total-price').textContent;

//   //   calculate
//   const currentTotal = Number(price) + Number(totalPrice);

//   //   Price update koro
//   getElement('total-price').textContent = currentTotal.toFixed(2);

//   //   cart-container ke dhoro
//   const cartContainer = getElement('card-container');

//   const newCart = document.createElement('div');
//   newCart.innerHTML = `<div class="bg-[#F3F3F3] rounded-xl flex justify-between p-4 ">
//                   <img src="./assets/kitchen-1.png" alt="" class="w-10" />
//                   <div>
//                     <h2 class="font-bold">${title}</h2>
//                     <h2> ${price}</h2>
//                   </div>
//         </div>`;
//   //  cart container a Jogh korte hobe
//   cartContainer.appendChild(newCart);
// });
