const products = [
    {id: 1, name: 'xiaomi phone', price: 12500},
    {id: 2, name: 'samsung phone', price: 12500},
    {id: 3, name: 'iphone', price: 12500},
    {id: 4, name: 'realme', price: 12500},
    {id: 5, name: 'lenono', price: 12500},
    {id: 6, name: 'Dell inspiron Laptop', price: 12500},
    {id: 7, name: 'Nokia old age phone', price: 12500},
    {id: 8, name: 'Walton', price: 12500},
];

function matchedProducts(products,search) {
    const matched = [];
    for(const product of products) {
        if(product.name.toLowerCase().includes(search.toLowerCase())) {
            matched.push(product);
        }
    }
    return matched;
}

// const result = matchedProducts(products,"phone");
const result = matchedProducts(products,"Laptop");
console.log(result);