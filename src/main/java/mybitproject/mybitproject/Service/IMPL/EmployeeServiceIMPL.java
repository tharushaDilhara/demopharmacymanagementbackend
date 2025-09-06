package mybitproject.mybitproject.Service.IMPL;


import java.util.Optional;

import org.springframework.stereotype.Service;

import mybitproject.mybitproject.DTO.EmployeeDTO;

import mybitproject.mybitproject.Entity.EmployeeEnity;
import mybitproject.mybitproject.Repo.EmployeeRepo;
import mybitproject.mybitproject.Service.EmployeeService;

@Service
public class EmployeeServiceIMPL implements EmployeeService {


    private EmployeeRepo employeeRepo;

    public EmployeeServiceIMPL(EmployeeRepo employeeRepo){
        this.employeeRepo = employeeRepo;
    }

    @Override
    public EmployeeDTO saveEmployee(EmployeeDTO employeeDTO) {
        
        EmployeeEnity employeeEnity = new EmployeeEnity();

        employeeEnity.setEmpno(employeeDTO.getEmpno());
        employeeEnity.setFullname(employeeDTO.getFullname());
        employeeEnity.setCallingname(employeeDTO.getCallingname());
        employeeEnity.setNic(employeeDTO.getNic());
        employeeEnity.setGender(employeeDTO.getGender());
        employeeEnity.setDob(employeeDTO.getDob());
        employeeEnity.setEmail(employeeDTO.getEmail());
        employeeEnity.setCivilstatus(employeeDTO.getCivilstatus());
        employeeEnity.setMobilenumber(employeeDTO.getMobilenumber());
        employeeEnity.setLandnumber(employeeDTO.getLandnumber());
        employeeEnity.setNote(employeeDTO.getNote());
        employeeEnity.setDesignation_id(employeeDTO.getDesignation_id());
        employeeEnity.setEmployeestatus_id(employeeDTO.getEmployeestatus_id());
        employeeEnity.setAddeduser_id(employeeDTO.getAddeduser_id());
        employeeEnity.setAddeddatetime(employeeDTO.getAddeddatetime());
        employeeEnity.setUpdateuser_id(employeeDTO.getUpdateuser_id());
        employeeEnity.setUpdatedatetime(employeeDTO.getUpdatedatetime());
        employeeEnity.setDeleteuser_id(employeeDTO.getDeleteuser_id());
        employeeEnity.setDeletedatetime(employeeDTO.getDeletedatetime());
        

        try {
            EmployeeEnity save = employeeRepo.save(employeeEnity);
            employeeDTO.setId(save.getId());

            return employeeDTO;
        } catch (Exception e) {
            
            e.printStackTrace();
            throw e;
        }
    }

    @Override
    public Iterable<EmployeeEnity> getAllEmployers() {
        // TODO Auto-generated method stub
        Iterable<EmployeeEnity> employeeList = employeeRepo.findAll();
       
        return employeeList;
    }

    @Override
    public EmployeeDTO getEmployer(Integer id) {
        
        try {
           Optional<EmployeeEnity> emp = employeeRepo.findById(id);
            if (emp.isPresent()) {

                EmployeeEnity entity = emp.get();
                EmployeeDTO employeeDTO = new EmployeeDTO();

                employeeDTO.setId(entity.getId());
                employeeDTO.setEmpno(entity.getEmpno());
                employeeDTO.setFullname(entity.getFullname());
                employeeDTO.setCallingname(entity.getCallingname());
                employeeDTO.setNic(entity.getNic());
                employeeDTO.setGender(entity.getGender());
                employeeDTO.setDob(entity.getDob());
                employeeDTO.setEmail(entity.getEmail());
                employeeDTO.setCivilstatus(entity.getCivilstatus());
                employeeDTO.setMobilenumber(entity.getMobilenumber());
                employeeDTO.setLandnumber(entity.getLandnumber());
                employeeDTO.setNote(entity.getNote());
                employeeDTO.setDesignation_id(entity.getDesignation_id());
                employeeDTO.setEmployeestatus_id(entity.getEmployeestatus_id());
                employeeDTO.setAddeduser_id(entity.getAddeduser_id());
                employeeDTO.setAddeddatetime(entity.getAddeddatetime());
                employeeDTO.setUpdateuser_id(entity.getUpdateuser_id());
                employeeDTO.setUpdatedatetime(entity.getUpdatedatetime());
                employeeDTO.setDeleteuser_id(entity.getDeleteuser_id());
                employeeDTO.setDeletedatetime(entity.getDeletedatetime());


            return employeeDTO;
        }
        } catch (Exception e) {
            // TODO: handle exception
        }
        return null;

        

    }

    @Override
    public EmployeeDTO updateEmployer(EmployeeDTO employeeDTO) {

      Optional<EmployeeEnity> optionalEntity = employeeRepo.findById(employeeDTO.getId());


        if (optionalEntity.isPresent()) {
            EmployeeEnity employeeEnity   =  optionalEntity.get();

                employeeEnity.setId(employeeDTO.getId());
                employeeEnity.setEmpno(employeeDTO.getEmpno());
                employeeEnity.setFullname(employeeDTO.getFullname());
                employeeEnity.setCallingname(employeeDTO.getCallingname());
                employeeEnity.setNic(employeeDTO.getNic());
                employeeEnity.setGender(employeeDTO.getGender());
                employeeEnity.setDob(employeeDTO.getDob());
                employeeEnity.setEmail(employeeDTO.getEmail());
                employeeEnity.setCivilstatus(employeeDTO.getCivilstatus());
                employeeEnity.setMobilenumber(employeeDTO.getMobilenumber());
                employeeEnity.setLandnumber(employeeDTO.getLandnumber());
                employeeEnity.setNote(employeeDTO.getNote());
                employeeEnity.setDesignation_id(employeeDTO.getDesignation_id());
                employeeEnity.setEmployeestatus_id(employeeDTO.getEmployeestatus_id());
                employeeEnity.setAddeduser_id(employeeDTO.getAddeduser_id());
                employeeEnity.setAddeddatetime(employeeDTO.getAddeddatetime());
                employeeEnity.setUpdateuser_id(employeeDTO.getUpdateuser_id());
                employeeEnity.setUpdatedatetime(employeeDTO.getUpdatedatetime());
                employeeEnity.setDeleteuser_id(employeeDTO.getDeleteuser_id());
                employeeEnity.setDeletedatetime(employeeDTO.getDeletedatetime());
 
                try {
                    //saved the above employee entity to db
                    EmployeeEnity savedEntity = this.employeeRepo.save(employeeEnity);
                      
                    

                    employeeDTO.setId(savedEntity.getId());

                    employeeDTO.setEmpno(savedEntity.getEmpno());
                    employeeDTO.setFullname(savedEntity.getFullname());
                    employeeDTO.setCallingname(savedEntity.getCallingname());
                    employeeDTO.setNic(savedEntity.getNic());
                    employeeDTO.setGender(savedEntity.getGender());
                    employeeDTO.setDob(savedEntity.getDob());
                    employeeDTO.setEmail(savedEntity.getEmail());
                    employeeDTO.setCivilstatus(savedEntity.getCivilstatus());
                    employeeDTO.setMobilenumber(savedEntity.getMobilenumber());
                    employeeDTO.setLandnumber(savedEntity.getLandnumber());
                    employeeDTO.setNote(savedEntity.getNote());
                    employeeDTO.setDesignation_id(savedEntity.getDesignation_id());
                    employeeDTO.setEmployeestatus_id(savedEntity.getEmployeestatus_id());
                    employeeDTO.setAddeduser_id(savedEntity.getAddeduser_id());
                    employeeDTO.setAddeddatetime(savedEntity.getAddeddatetime());
                    employeeDTO.setUpdateuser_id(savedEntity.getUpdateuser_id());
                    employeeDTO.setUpdatedatetime(savedEntity.getUpdatedatetime());
                    employeeDTO.setDeleteuser_id(savedEntity.getDeleteuser_id());
                    employeeDTO.setDeletedatetime(savedEntity.getDeletedatetime());

                    return employeeDTO;

                } catch (Exception e) {
                    e.printStackTrace();
                    // TODO: handle exception
                    throw e;
                }

        }

      return null;

    }

    @Override
    public void deleteEmployer(Integer id) {

        this.employeeRepo.deleteById(id);
        
        System.out.println("Deleted");
        
    }

}
