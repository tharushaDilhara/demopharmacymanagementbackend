class ProductItem{
    constructor(prodId,productName,generic,company,supplier,catagory,packSize,location){
        this.prodId  = prodId;
        this.productName  = productName;
        this.generic  = generic;
        this.company  = company;
        this.supplier  = supplier;
        this.catagory  = catagory;
       // this.expire  = expire;
       // this.cost  = cost;
       // this.retail  = retail;
        this.packSize = packSize;
       // this.marginPercent  = marginPercent;
       // this.marginRs  = marginRs;
       // this.DiscountPercent  = DiscountPercent;
       // this.discountAmountSet  = discountAmountSet;
        this.location  = location;
    }
}

window.addEventListener('load',()=>{
    
    console.log(window.innerWidth)
    fetchProducts();
    fetchSuppliers()
})

/*
const productsList=[{
    prodId: "P001",
    barcodeId: "B001",
    productName: "Paracetamol 500mg",
    generic: "Paracetamol",
    company: "MediPharma Ltd",
    supplier: "HealthSupply Co",
    catagory: "Drugs",
    expire: "2026-05-20",
    cost: 15.00,
    retail: 25.00,
    packSize: "10 Tablets",
    marginPercent: 66.7,
    marginRs: 10.00,
    DiscountPercent: 5,
    discountAmountSet: 1.25,
    location: "A1"
  },
  {
    prodId: "P002",
    barcodeId: "B002",
    productName: "Ibuprofen 200mg",

    generic: "Ibuprofen",
    company: "Wellness Pharma",
    supplier: "PharmaDirect",
    catagory: "Drugs",
    expire: "2025-12-15",
    cost: 20.00,
    retail: 35.00,
    packSize: "10 Tablets",
    marginPercent: 75,
    marginRs: 15.00,
    DiscountPercent: 10,
    discountAmountSet: 3.50,
    location: "A2"
  },
  {
    prodId: "P003",
    barcodeId: "B003",
    productName: "Amoxicillin 250mg",
    generic: "Amoxicillin",
    company: "GlobalCure",
    supplier: "MedConnect",
    catagory: "Drugs",
    expire: "2025-10-30",
    cost: 30.00,
    retail: 50.00,
    packSize: "15 Capsules",
    marginPercent: 66.7,
    marginRs: 20.00,
    DiscountPercent: 0,
    discountAmountSet: 0.00,
    location: "B1"
  },
  {
    prodId: "P004",
    barcodeId: "B004",
    productName: "Cetirizine 10mg",
    generic: "Cetirizine",
    company: "AllergyMed Inc.",
    supplier: "MediWorld",
    catagory: "Drugs",
    expire: "2026-01-01",
    cost: 12.00,
    retail: 20.00,
    packSize: "10 Tablets",
    marginPercent: 66.7,
    marginRs: 8.00,
    DiscountPercent: 5,
    discountAmountSet: 1.00,
    location: "B2"
  },
  {
    prodId: "P005",
    barcodeId: "B005",
    productName: "Metformin 500mg",
    generic: "Metformin",
    company: "DiabeCare",
    supplier: "HealthNet",
    catagory: "Drugs",
    expire: "2026-03-10",
    cost: 18.00,
    retail: 30.00,
    packSize: "10 Tablets",
    marginPercent: 66.7,
    marginRs: 12.00,
    DiscountPercent: 10,
    discountAmountSet: 3.00,
    location: "C1"
  },
  {
    prodId: "P006",
    barcodeId: "B006",
    productName: "Loratadine 10mg",
    generic: "Loratadine",
    company: "AllergyLabs",
    supplier: "PharmaGo",
    catagory: "Drugs",
    expire: "2025-09-01",
    cost: 10.00,
    retail: 18.00,
    packSize: "10 Tablets",
    marginPercent: 80,
    marginRs: 8.00,
    DiscountPercent: 0,
    discountAmountSet: 0.00,
    location: "C2"
  },
  {
    prodId: "P007",
    barcodeId: "B007",
    productName: "Aspirin 75mg",
    generic: "Aspirin",
    company: "CardioPharm",
    supplier: "HealthSupply Co",
    catagory: "Drugs",
    expire: "2026-06-15",
    cost: 8.00,
    retail: 15.00,
    packSize: "14 Tablets",
    marginPercent: 87.5,
    marginRs: 7.00,
    DiscountPercent: 5,
    discountAmountSet: 0.75,
    location: "D1"
  },
  {
    prodId: "P008",
    barcodeId: "B008",
    productName: "Omeprazole 20mg",
    generic: "Omeprazole",
    company: "Digestix",
    supplier: "MedConnect",
    catagory: "Drugs",
    expire: "2025-11-05",
    cost: 22.00,
    retail: 40.00,
    packSize: "14 Capsules",
    marginPercent: 81.8,
    marginRs: 18.00,
    DiscountPercent: 7.5,
    discountAmountSet: 3.00,
    location: "D2"
  },
  {
    prodId: "P009",
    barcodeId: "B009",
    productName: "Azithromycin 500mg",
    generic: "Azithromycin",
    company: "Antibiotica",
    supplier: "PharmaPlus",
    catagory: "Drugs",
    expire: "2026-02-28",
    cost: 45.00,
    retail: 70.00,
    packSize: "3 Tablets",
    marginPercent: 55.6,
    marginRs: 25.00,
    DiscountPercent: 5,
    discountAmountSet: 3.50,
    location: "E1"
  },
  {
    prodId: "P010",
    barcodeId: "B010",
    productName: "Salbutamol Inhaler",
    generic: "Salbutamol",
    company: "Airways Pharma",
    supplier: "MedFlow",
    catagory: "Drugs",
    expire: "2026-07-20",
    cost: 110.00,
    retail: 150.00,
    packSize: "1 Inhaler",
    marginPercent: 36.4,
    marginRs: 40.00,
    DiscountPercent: 0,
    discountAmountSet: 0.00,
    location: "E2"
  },
  {
    prodId: "P011",
    barcodeId: "B011",
    productName: "Vitamin C 500mg",
    generic: "Ascorbic Acid",
    company: "NutraHealth",
    supplier: "Wellness Plus",
    catagory: "Drugs",
    expire: "2027-01-01",
    cost: 20.00,
    retail: 35.00,
    packSize: "20 Tablets",
    marginPercent: 75,
    marginRs: 15.00,
    DiscountPercent: 5,
    discountAmountSet: 1.75,
    location: "F1"
  },
  {
    prodId: "P012",
    barcodeId: "B012",
    productName: "Calcium + D3",
    generic: "Calcium Carbonate",
    company: "NutraMed",
    supplier: "PharmaDirect",
    catagory: "Drugs",
    expire: "2027-05-01",
    cost: 30.00,
    retail: 50.00,
    packSize: "30 Tablets",
    marginPercent: 66.7,
    marginRs: 20.00,
    DiscountPercent: 10,
    discountAmountSet: 5.00,
    location: "F2"
  },
  {
    prodId: "P013",
    barcodeId: "B013",
    productName: "Loperamide 2mg",
    generic: "Loperamide",
    company: "GastroCare",
    supplier: "QuickMeds",
    catagory: "Drugs",
    expire: "2026-03-03",
    cost: 10.00,
    retail: 18.00,
    packSize: "6 Capsules",
    marginPercent: 80,
    marginRs: 8.00,
    DiscountPercent: 5,
    discountAmountSet: 0.90,
    location: "G1"
  },
  {
    prodId: "P014",
    barcodeId: "B014",
    productName: "Hydroxyzine 25mg",
    generic: "Hydroxyzine",
    company: "NeuroLabs",
    supplier: "PharmaGo",
    catagory: "Drugs",
    expire: "2026-11-11",
    cost: 25.00,
    retail: 45.00,
    packSize: "10 Tablets",
    marginPercent: 80,
    marginRs: 20.00,
    DiscountPercent: 5,
    discountAmountSet: 2.25,
    location: "G2"
  },
  {
    prodId: "P015",
    barcodeId: "B015",
    productName: "Domperidone 10mg",
    generic: "Domperidone",
    company: "MotionPharma",
    supplier: "MedExpress",
    catagory: "Drugs",
    expire: "2026-06-06",
    cost: 18.00,
    retail: 30.00,
    packSize: "10 Tablets",
    marginPercent: 66.7,
    marginRs: 12.00,
    DiscountPercent: 5,
    discountAmountSet: 1.50,
    location: "G3"
}];*/
const productsList=[]
const supplierList=[];


const obj={
      
        itemname: "omisec 20mg",
        packsize: 60,
        generic_id: {
            id: 1
          },
        catagory_id: { id: 1 },
        location_id: { id: 1 },
        supplier_id:1,
        addeduser_id: 1,
        addeddatetime: "2025-03-24T00:00:00",
        updateduser_id: 1,
        updateddatetime: "2025-03-24T00:00:00",
        deleteduser_id: 1,
        deleteddatetime: "2025-03-24T00:00:00"
    
    }
const saveProduct = async()=>{
  fetch("http://localhost:8082/api/v1/abcdpharmcy/item",{
    method:'POST',
    headers:{
      'Content-Type':'application/json'
    },
    body:JSON.stringify(obj)
      
    
  }).then((res)=>{
    return res.json()
    
  }).then((data)=>{
    console.log(data);
    
  }).catch((err)=>{
    console.log(err);
    
  })
}


const tbodyProducts = document.getElementById("tbody-Products");


//////////////add a product main function with event listner//////////////
document.getElementById("SaveBtn").addEventListener('click',(e)=>{
    e.preventDefault();

    const prodId = document.getElementById("prod-id").value.trim(); 
    //const barcodeId = document.getElementById("barcode-id").value.trim(); 
    const productName = document.getElementById("product-name").value.trim(); 
    const generic = document.getElementById("generic").value.trim(); 


    const company = document.getElementById("company").value.trim();
    const supplier = document.getElementById("supplier").value.trim();
    const catagory = document.getElementById("catagory").value;
    //const expire = document.getElementById("expire").value.trim();
    //const cost = document.getElementById("cost").value.trim();
    //const retail = document.getElementById("retail").value.trim();

    const packSize = document.getElementById("pack-size").value.trim();
    //const marginPercent = document.getElementById("margin-percent").value.trim();
    //const marginRs = document.getElementById("margin-rs").value.trim();
    //const DiscountPercent = document.getElementById("Discount-percent").value.trim();
    //const discountAmountSet = document.getElementById("discount-amount-set").value.trim();
    const location = document.getElementById("Location").value.trim();

    //const Item = new Product(prodId,productName,brand,generic,company,supplier,catagory,expire,marginPercent,marginRs,DiscountPercent,discountAmountSet,location)

            if (!prodId ||
                
                !productName ||
                !generic ||
                !company ||
                !supplier ||
                !catagory ||
                !packSize ||
                !location ) {

                    alert("all fields must be filled");
                    return;
        
            }else{
                    const product = new ProductItem(prodId,productName,generic,
                        company,supplier,catagory,packSize,location)

                productsList.push(product);
                console.log(product);
                
                console.log(productsList);
                appendProductDataToTable();
            }
    
})

///////////////////////////load products to the table ///////////////////////
const appendProductDataToTable = ()=>{

    tbodyProducts.innerHTML=" ";
    productsList.forEach((product,index)=>{
        
        const trawSingleProduct  = document.createElement("tr");
        
        trawSingleProduct.innerHTML=`
        <td>${product.id}</td>
        <td>${product.itemname}</td>
        <td>${product.location_id.locationname}</td>

        <td>${product.generic_id.genericname}</td>
        
        <td>${product.supplier_id.company_id.companyname}</td>
        <td>${product.supplier_id
.suppliername}</td>
        
        <td>${product.catagory_id.catagoryname}</td>
        <td>${100}</td>


        <td>
            <button  class="product-table-operation-btns" style="background-color:blue;" title="view" onclick="viewProductDetails('view-product-details',${index})">
              <svg xmlns="http://www.w3.org/2000/svg" height="15" width="10.5" viewBox="0 0 640 640">
                <path fill="#f0eeeeff" d="M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z"/>
              </svg>
            </button>


            <button class="product-table-operation-btns" style="background-color:#f5f115;"  title="edit" onclick="editProductDetails(${index})">
              <svg xmlns="http://www.w3.org/2000/svg"height="15" width="10.5"  viewBox="0 0 512 512">
                <path  fill="#f0eeeeff" d="M471.6 21.7c-21.9-21.9-57.3-21.9-79.2 0L362.3 51.7l97.9 97.9 30.1-30.1c21.9-21.9 21.9-57.3 0-79.2L471.6 21.7zm-299.2 220c-6.1 6.1-10.8 13.6-13.5 21.9l-29.6 88.8c-2.9 8.6-.6 18.1 5.8 24.6s15.9 8.7 24.6 5.8l88.8-29.6c8.2-2.7 15.7-7.4 21.9-13.5L437.7 172.3 339.7 74.3 172.4 241.7zM96 64C43 64 0 107 0 160L0 416c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-96c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7-14.3 32-32 32L96 448c-17.7 0-32-14.3-32-32l0-256c0-17.7 14.3-32 32-32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L96 64z"/>
              </svg>
            </button>

            <button class="product-table-operation-btns" style="background-color:red;"  title="delete" onclick="deleteProduct(${index})">
              <svg xmlns="http://www.w3.org/2000/svg" height="15" width="10.5" viewBox="0 0 448 512">
                <path fill="#f0eeeeff" d="M135.2 17.7L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-7.2-14.3C307.4 6.8 296.3 0 284.2 0L163.8 0c-12.1 0-23.2 6.8-28.6 17.7zM416 128L32 128 53.2 467c1.6 25.3 22.6 45 47.9 45l245.8 0c25.3 0 46.3-19.7 47.9-45L416 128z"/>
              </svg>
            </button>
        </td>
        `

        tbodyProducts.appendChild(trawSingleProduct);
        console.log(index,product);
        

    })
    clearProductAddingFormData()
}


/////////////////////load suppliers///////////////////////////////////////
const appendSuppliers=()=>{

  supplierList.forEach((supplier)=>{
     document.getElementById("supplier-select-list").innerHTML =`
     <option value='${supplier.suppliername}'>${supplier.suppliername}</option>
     `
  })
 
}

 //////////////////////view product detial model////////////////////////
const viewProductDetails = (ele,index)=>{

  
    document.getElementById(ele).style.display="flex"
    console.log(productsList[index]);


    document.getElementById("view-product-model-product-name").innerHTML = productsList[index].productName;
    document.getElementById("view-product-model-ID").innerText= productsList[index].prodId;
    document.getElementById("view-product-model-Supplier").innerText= productsList[index].supplier;
    document.getElementById("view-product-model-Comapny").innerText= productsList[index].company;
    //document.getElementById("view-product-model-Expiry").innerText= productsList[index].expire;
    document.getElementById("view-product-model-Generic").innerText= productsList[index].generic;
    document.getElementById("view-product-model-Catagory").innerText= productsList[index].catagory;
    //document.getElementById("view-product-model-Cost").innerText= productsList[index].cost;
    //document.getElementById("view-product-model-Retail").innerText= productsList[index].retail;
    //document.getElementById("view-product-model-Margin").innerText= productsList[index].marginRs;
    //document.getElementById("view-product-model-CurrentStocks").innerText= 100;

    document.getElementById("operation-btn-indicator").innerHTML=`
    <button class="print-btn print" onclick="printDetails(${index})" style="display:flex;justify-content:space-evenly;align-items:center;">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" height="19" width="19.5">
        <path fill="#f0ebebff" d="M128 128C128 92.7 156.7 64 192 64L405.5 64C422.5 64 438.8 70.7 450.8 82.7L493.3 125.2C505.3 137.2 512 153.5 512 170.5L512 208L128 208L128 128zM64 320C64 284.7 92.7 256 128 256L512 256C547.3 256 576 284.7 576 320L576 416C576 433.7 561.7 448 544 448L512 448L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 448L96 448C78.3 448 64 433.7 64 416L64 320zM192 480L192 512L448 512L448 416L192 416L192 480zM520 336C520 322.7 509.3 312 496 312C482.7 312 472 322.7 472 336C472 349.3 482.7 360 496 360C509.3 360 520 349.3 520 336z"/>
        </svg>
      Print
    </button>
    <button class="update-btn update" onclick="editProductDetails(${index})" style="display:flex;justify-content:space-evenly;align-items:center;">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" height="16" width="19.5">
        <path  fill="#f0ebebff" d="M471.6 21.7c-21.9-21.9-57.3-21.9-79.2 0L362.3 51.7l97.9 97.9 30.1-30.1c21.9-21.9 21.9-57.3 0-79.2L471.6 21.7zm-299.2 220c-6.1 6.1-10.8 13.6-13.5 21.9l-29.6 88.8c-2.9 8.6-.6 18.1 5.8 24.6s15.9 8.7 24.6 5.8l88.8-29.6c8.2-2.7 15.7-7.4 21.9-13.5L437.7 172.3 339.7 74.3 172.4 241.7zM96 64C43 64 0 107 0 160L0 416c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-96c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7-14.3 32-32 32L96 448c-17.7 0-32-14.3-32-32l0-256c0-17.7 14.3-32 32-32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L96 64z"/>
      </svg>
      Update
    </button>
    <button class="delete-btn delete" onclick="deleteProduct(${index})" style="display:flex;justify-content:space-evenly;align-items:center;">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"  height="16" width="19.5">
          <path fill="#f0ebebff" d="M135.2 17.7L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-7.2-14.3C307.4 6.8 296.3 0 284.2 0L163.8 0c-12.1 0-23.2 6.8-28.6 17.7zM416 128L32 128 53.2 467c1.6 25.3 22.6 45 47.9 45l245.8 0c25.3 0 46.3-19.7 47.9-45L416 128z"/>
        </svg>
      Delete
    </button>
    `
    
        
}

//////print product detials///////////////
const printDetails=(index)=>{
  const obj = productsList[index];
    const data = encodeURIComponent(JSON.stringify(obj));

    window.open(`ProductDetailPrinting.html?data=${data}`,"_blank")
   
 
    
}

/////////////////////edit product in product model//////////////////////

/*const editProductDetailsinModal=(iofproduct)=>{

    console.log(productsList[iofproduct]);

    openProductsListingForm('add-products-section')

    document.getElementById("prod-id").value= productsList[iofproduct].cost; 
    document.getElementById("barcode-id").value= productsList[iofproduct].barcodeId; 
    document.getElementById("product-name").value= productsList[iofproduct].productName; 
    document.getElementById("generic").value= productsList[iofproduct].generic; 


    document.getElementById("company").value= productsList[iofproduct].company;
    document.getElementById("supplier").value= productsList[iofproduct].supplier;
    document.getElementById("catagory").value= productsList[iofproduct].catagory;
    document.getElementById("expire").value= productsList[iofproduct].expire;
    document.getElementById("cost").value=  productsList[iofproduct].cost;
    document.getElementById("retail").value=  productsList[iofproduct].retail;

    document.getElementById("pack-size").value=  productsList[iofproduct].packSize;
    document.getElementById("margin-percent").value=  productsList[iofproduct].marginPercent;
    document.getElementById("margin-rs").value=  productsList[iofproduct].marginRs;
    document.getElementById("Discount-percent").value=  productsList[iofproduct].DiscountPercent;
    document.getElementById("discount-amount-set").value=  productsList[iofproduct].discountAmountSet;
    document.getElementById("Location").value= productsList[iofproduct].location;
}
    */

/////////////////////delete product////////////////////
const deleteProduct=(index)=>{
    productsList.splice(index,1);

    if(window.confirm("Do you want to delete this Record ?")){
        appendProductDataToTable();
        document.getElementById("view-product-details").style.display="none"
    }else{
        return;
    }
    
    
}

/////////////////////edit product in product adding form////////////////////
const editProductDetails=(index)=>{

    console.log(productsList[index]);

    openProductsListingForm('add-products-section')

    document.getElementById("prod-id").value= productsList[index].prodId; 
    //document.getElementById("barcode-id").value= productsList[index].barcodeId; 
    document.getElementById("product-name").value= productsList[index].productName; 
    document.getElementById("generic").value= productsList[index].generic; 


    document.getElementById("company").value= productsList[index].company;
    document.getElementById("supplier").value= productsList[index].supplier;
    document.getElementById("catagory").value= productsList[index].catagory;
    //document.getElementById("expire").value= productsList[index].expire;
    //document.getElementById("cost").value=  productsList[index].cost;
    //document.getElementById("retail").value=  productsList[index].retail;

    document.getElementById("pack-size").value=  productsList[index].packSize;
    //document.getElementById("margin-percent").value=  productsList[index].marginPercent;
    //document.getElementById("margin-rs").value=  productsList[index].marginRs;
    //document.getElementById("Discount-percent").value=  productsList[index].DiscountPercent;
    //document.getElementById("discount-amount-set").value=  productsList[index].discountAmountSet;
    document.getElementById("Location").value= productsList[index].location;
}

/////////////////////clear form////////////////////
const clearProductAddingFormData=()=>{
    document.getElementById("prod-id").value= ""; 
    //document.getElementById("barcode-id").value= ""; 
    document.getElementById("product-name").value= ""; 
    document.getElementById("generic").value= ""; 


    document.getElementById("company").value= "";
    document.getElementById("supplier").value= "";
    document.getElementById("catagory").value= "";
    //document.getElementById("expire").value= "";
    //document.getElementById("cost").value= "0";
    //document.getElementById("retail").value= "0";

    document.getElementById("pack-size").value= "0";
    //document.getElementById("margin-percent").value= "0";
    //document.getElementById("margin-rs").value= "0";
    //document.getElementById("Discount-percent").value= "0";
    //document.getElementById("discount-amount-set").value= "0";
    document.getElementById("Location").value= "";
}

