const products = [
  { id: 1, name: 'Yerba', price: 3000 },
  { id: 2, name: 'Café', price: 4500 },
  { id: 3, name: 'Té', price: 2500 },
];

let nextId = 4;

async function findAll() {
    return products;
}

async function create(data) {
    const product = { id : nextId, ...data};
    nextId += 1;
    products.push(product);
    return product;

}

async function findById(id){
    return products.find((item) => item.id === id);
}


module.exports = { findAll, findById, create }