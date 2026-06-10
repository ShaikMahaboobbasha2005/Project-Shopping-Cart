const products = [
    {
        productId : 1,
        name : "Wireless Mouse",
        price : 399,
        category : "Electronics"
    },
    {
        productId : 2,
        name : "Keyboard",
        price : 899,
        category : "Electronics"
    },
    {
        productId : 3,
        name : "Harry Potter ",
        price : 1099,
        category : "Books"  
    },
    {
        productId : 4,
        name : "Headphones",
        price : 1499,
        category : "Electronics"
    },
    {
        productId : 5,
        name : "The Lord of The Rings",
        price : 990,
        category : "Books"
    },
    {
        productId : 6,
        name : "The Chronicles of Narnia",
        price : 1299,
        category : "Books"
    }
];
function displayProducts(){
products.forEach(function({productId,name,price,category}){
    console.log(`${productId}. ${name}  ₹${price}  [${category}]`)
});
};
displayProducts();



let cart = [];

function addToCart(productId){
  const product = products.find(product =>product.productId === productId);
  if (!product){
    console.log("Product not found!")
    return;
  }
  const existingProduct = cart.find(item => item.productId === productId);
  if (existingProduct){
   console.log("Product already in cart")
  }
  else{
     cart.push(product);
  }
}
addToCart(2);
addToCart(4);
addToCart(6);
console.log(cart)

function removeFromCart(productId){
    let filteredItems = cart.filter(item => item.productId !== productId);
    if(cart.length === filteredItems.length){
     console.log("Product does not exist in the cart!")
    }else{
    cart = filteredItems;
    console.log("Product removed from cart")
    }
}
removeFromCart(4);
//removeFromCart(2);
removeFromCart(6);
  console.log(cart) 

  function displayCart(){
    if (cart.length === 0){
        console.log("Your cart is empty")
        return;
    }
    else{
        cart.forEach(function({productId,name,price,category}){
           console.log(`${productId}. ${name}  ₹${price}  [${category}]`) 
    });
    }
  }
  displayCart();

    
