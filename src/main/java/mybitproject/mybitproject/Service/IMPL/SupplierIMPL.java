package mybitproject.mybitproject.Service.IMPL;

import java.util.List;

import org.springframework.stereotype.Service;

import mybitproject.mybitproject.Entity.SupplierEntity;
import mybitproject.mybitproject.Repo.SupplierRepo;
import mybitproject.mybitproject.Service.SupplierService;

@Service
public class SupplierIMPL implements SupplierService{

    private SupplierRepo supplierRepo;

    public SupplierIMPL(SupplierRepo supplierRepo){
        this.supplierRepo = supplierRepo;
    }

    @Override
    public Iterable <SupplierEntity> getAllSuppliers() {
      return this.supplierRepo.findAll();
    }

}
