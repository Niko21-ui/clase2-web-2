repository = require('./products.repository')

function createHttpError(status,message){
    const error = new Error(message);
    error.status = status;
    return error;
}


function validateProductInput(input){
    const productInput = input ?? {};
    const nameIsValid = typeof productInput.name === 'string'&& productInputInput.name.trim().length > 0;
    const priceIsValid = typeof productInput.price === 'number' && productInput.price > 0;


    if(!nameIsValid || !priceIsValid){
        throw createHttpError(400, 'name debe ser texto y price debe ser un número mayor que 0.')
    }
}

function listProducts(){
    return repository.findAll();
}

async function getProductById(rawId){
    const id = Number(rawId);
    if(!Number.isInteger(id || id <= 0)){
        throw createHttpError(400, 'El id debe ser un entero positivo.');
    }
    const product = await repository.findById(id);

    if(!product){
        throw createHttpError(404, 'Producto no encontrado')
    }
    return product;
}
async function createProduct(input){
    const productInput = input ?? {};
    validateProductInput(productInput)

    return await repository.create({
        name: productInput.name.trim(),
        price: productInput.price
    }
    )

}


module.exports = { createHttpError, validateProductInput, listProducts, createProduct, getProductById}
