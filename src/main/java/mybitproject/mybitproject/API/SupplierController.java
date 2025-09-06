package mybitproject.mybitproject.API;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import mybitproject.mybitproject.Service.SupplierService;

@RestController
@RequestMapping(value = "/suppliers")
public class SupplierController {

    private SupplierService supplierService;

    public SupplierController(SupplierService supplierService){
        this.supplierService = supplierService;
    }
    @GetMapping
    public Iterable getSuppliers(){
        return this.supplierService.getAllSuppliers();
    }
}
