const params = new URLSearchParams(window.location.search);
        const data = params.get("data");

        if (data) {
          const obj=  JSON.parse(decodeURIComponent(data));

            //document.getElementById("view-product-model-Margin").textContent = JSON.stringify(obj,null,2);

            const prod = Array(obj);
            console.log(prod);
            
            document.getElementById("print-view-product-model-product-name").innerHTML = prod[0].productName;
            document.getElementById("print-view-product-model-ID").innerText = prod[0].prodId
            document.getElementById("print-view-product-model-Supplier").innerText = prod[0].supplier
            document.getElementById("print-view-product-model-Comapny").innerText = prod[0].company
            document.getElementById("print-view-product-model-Expiry").innerText = prod[0].expire
            document.getElementById("print-view-product-model-Generic").innerText = prod[0].generic
            document.getElementById("print-view-product-model-Catagory").innerText = prod[0].catagory
            document.getElementById("print-view-product-model-Cost").innerText = prod[0].cost
            document.getElementById("print-view-product-model-Retail").innerText = prod[0].retail
            document.getElementById("print-view-product-model-Margin").innerText = prod[0].marginRs
            document.getElementById("print-view-product-model-CurrentStocks").innerText = 100
            
            window.print();
}