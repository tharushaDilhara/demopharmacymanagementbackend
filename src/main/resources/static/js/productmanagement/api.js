

/*
fetch("http://localhost:8082/api/v1/abcdpharmcy/item")
.then((response)=>{
    console.log(response.json());
    
})
.catch((err)=>{
    console.log(err);
    
})*/
const fetchProducts=async()=>{
  
    const response = await fetch("http://localhost:8082/api/v1/abcdpharmcy/item/allproducts")
    const data = await response.json()
    
    data.forEach(item=>{
      productsList.push(item)
    })
    
    console.log(productsList);
    
    
    productsList.forEach((item)=>{
      console.log(item);
       console.log(item.location_id.locationname);
      
    })

    productsList.forEach((item)=>{
      console.log(item);
     
      
    })
    
    appendProductDataToTable();
  
}

const fetchSuppliers=async()=>{
    try {
        const response = await fetch("http://localhost:8082/api/v1/abcdpharmcy/suppliers");
        const suppliers = await response.json();

        suppliers.forEach(supplier=>{
            supplierList.push(supplier);
        })
        console.log(supplierList);
        
        appendSuppliers()
    } catch (error) {
        console.log(error);
        
    }
}