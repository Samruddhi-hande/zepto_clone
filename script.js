// // const productgrid = document.getElementById("product-grid")
// // // async function fetchProduct(){
    
// // //     //get data from api
// // //     try{
// // //         const response = await fetch(
// // //             ""
// // //         );
// // //         const data = await response.json();
// // //         const products = data.products;
// // //         displayProducts(products)
// // //     }

// // // }
// // function displayProducts(products){
// //     productgrid.innerHTML ="";
// //     products.forEach((product) => {
// //         const card = document.createElement("div");
// //         card.className ="prioduct-card";
// //  card.innerHTML = `
// //             <img src="${product.thumbnail}" alt="${product.title}">

// //             <h3>${product.title}</h3>

// //             <p>${product.category}</p>

// //             <p class="price">$${product.price}</p>

// //             <p>⭐ ${product.rating}</p>

// //             <button>Add to Cart</button>
// //         `;

// //         productGrid.appendChild(card);
// //     });
// // }


// const productGrid = document.getElementById("product-grid");

// async function fetchProducts() {
//     try {
//         const response = await fetch(
//             "https://dummyjson.com/products?limit=12"
//         );

//         const data = await response.json();

//         const products = data.products;

//         displayProducts(products);

//     } catch (error) {
//         console.log("Error fetching products:", error);
//     }
// }

// function displayProducts(products) {

//     productGrid.innerHTML = "";

//     products.forEach((product) => {

//         const card = document.createElement("div");

//         card.className = "product-card";

//         card.innerHTML = `
//             <img src="${product.thumbnail}" alt="${product.title}">

//             <h3>${product.title}</h3>

//             <p>${product.category}</p>

//             <p class="price">$${product.price}</p>

//             <p>⭐ ${product.rating}</p>

//             <button>Add to Cart</button>
//         `;

//         productGrid.appendChild(card);
//     });
// }

// fetchProducts();     