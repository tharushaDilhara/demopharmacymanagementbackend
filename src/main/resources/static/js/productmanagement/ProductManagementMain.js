$(document).ready( function () {
    $('#product-table').DataTable({
        scrollY:'300px',
        scrollX:"100%",
        scrollCollapse:true,
        
    });
} );

$(document).ready( function () {
    $('#current-stock-details-table').DataTable({
        scrollY:'100px',
        scrollX:"100%",
        scrollCollapse:true,
    });
} );



 function showSection(sectionID){

    document.querySelectorAll(".section").forEach(sec=> sec.classList.remove("active"))

    //document.getElementById(sectionID).classList.remove("section");
    document.getElementById(sectionID).classList.add("active");
    console.log(sectionID);
     
 

    //pressedBtnColor(buttonID)
    
    
}
/////////////////side bar open and close////////////////////////
const closeSideBar=(leftidelemenet,rightidelemenet)=>{
    document.getElementById(leftidelemenet).classList.add("animation-close");
    document.getElementById(rightidelemenet).classList.remove("right-side-section-main")
    document.getElementById(rightidelemenet).classList.add("animation-expand");
    document.getElementById("menu-icon").style.display = "block"
    
}

const showSidebar=(leftidelemenet,rightidelemenet)=>{
    document.getElementById(leftidelemenet).classList.remove("animation-close");
    document.getElementById(rightidelemenet).classList.add("right-side-section-main")
    document.getElementById(rightidelemenet).classList.remove("animation-expand");
    document.getElementById("menu-icon").style.display = "none"
}

/////////////////////////////////////////////////////////////

////////////open Products Listing Form /////////////////////

const openProductsListingForm=(ele)=>{ 
    document.getElementById(ele).style.display = "block"
}
const closeProductAddForm=(ele)=>{
     document.getElementById(ele).style.display = "none"

     clearProductAddingFormData()
}


//////////////close product detial model////////////////
const closeViewProductModal=(ele)=>{
  document.getElementById(ele).style.display="none"
}

 

////////////////field variable for Adding products//////
let saveProductBtn = document.getElementById("SaveBtn");


/*
saveProductBtn.addEventListener("click",(e)=>{
    

    e.preventDefault();

    let productId =Number(document.getElementById("prod-id").value);
    let barcodeId = document.getElementById("barcode-id").value;

    let productName = document.getElementById("product-name").value;
    let brand = document.getElementById("brand").value;
    let generic = document.getElementById("generic").value;
    let supplier = document.getElementById("supplier").value;
    let company = document.getElementById("company").value;
    let catagory = document.getElementById("catagory").value;
    let expire = document.getElementById("expire").value;

    let cost = Number(parseFloat(document.getElementById("cost").value));
    let marginPercent = Number(parseFloat(document.getElementById("margin-percent").value));
    let marginRs = Number(parseFloat(document.getElementById("margin-rs").value));
    let retail = Number(parseFloat(document.getElementById("retail").value));
    let discountPercent = Number(parseFloat(document.getElementById("Discount-percent").value));
    let discountAmount = Number(parseFloat(document.getElementById("discount-amount-set").value));
    let locationStore = document.getElementById("Location").value;


    let productDetails =[productId,barcodeId,productName,brand,generic,supplier,company,catagory,expire,cost,marginPercent,marginRs,retail,discountPercent,discountAmount,locationStore];

    

    for(let i = 0; i < productDetails.length; i++){
        if(productDetails[i] == ""){
            alert("fill all");
            break;
        }else{
            let product = new Product(productId,barcodeId,productName,brand,generic,supplier,company,catagory,expire,cost,marginPercent,marginRs,retail,discountPercent,discountAmount,locationStore);
            product.addDetails();
            break;
        }
    }
    
    

})

class Product{
    constructor(productId,barcodeId,productName,brand,generic,supplier,company,catagory,expire,cost,marginPercent,marginRs,retail,discountPercent,discountAmount,locationStore){
        this.productId = productId;
        this.barcodeId = barcodeId;
        this.productName =productName;
        this.brand = brand;
        this.generic = generic;
        this.supplier = supplier;
        this.company = company;
        this.catagory = catagory;
        this.expire = expire;
        this.cost = cost;
        this.marginPercent = marginPercent;
        this.marginRs = marginRs;
        this.retail = retail;
        this.discountPercent = discountPercent;
        this.discountAmount = discountAmount;
        this.locationStore = locationStore; 
    }
    clearForm(){
        for(let i = 0; i < productDetails.length ; i++){
            productDetails[i] = "";
        }
    }
    addDetails(){
        console.log(this.productId);
        console.log(this.barcodeId);
        console.log(this.productName);
        console.log(this.brand);
        console.log(this.generic);
        console.log(this.supplier);
        console.log(this.company);
        console.log(this.catagory);
        console.log(this.expire);
        console.log(this.cost);
        console.log(this.marginPercent);
        console.log(this.marginRs);
        console.log(this.retail);
        console.log(this.discountPercent);
        console.log(this.discountAmount);
        console.log(this.locationStore);
        
        
    }
}*/


