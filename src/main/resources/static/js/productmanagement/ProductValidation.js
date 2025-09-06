const validateProductName=(element)=>{
    const pattern = /^[a-zA-Z0-9+\s]{4,25} $/
    const productNameRegex = new RegExp(pattern);

    console.log(productNameRegex.test(element.value));
    
}