package mybitproject.mybitproject.API;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import mybitproject.mybitproject.DTO.EmployeeDTO;
import mybitproject.mybitproject.Entity.EmployeeEnity;
import mybitproject.mybitproject.Service.EmployeeService;

import org.springframework.web.bind.annotation.PostMapping;

import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;



@RestController
@RequestMapping(value = "/employee")
public class EmployeeController {
 
    // OPTION 1
    private EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService){
        this.employeeService = employeeService;
    } 

    /* OPTION 2
    @Autowired
    private EmployeeService employeeService;
    */
    /* 
    public ModelAndView testUI(){
        ModelAndView testView = new ModelAndView();
        testView.setViewName("test.html");
        return testView;
    }*/

    //get all employeers
   @GetMapping(value = "/",produces = "application/json")
    public Iterable getAllEmployee(){
        Iterable<EmployeeEnity> allemployers = this.employeeService.getAllEmployers();
        return  allemployers;
    }

    //save an employer
    @PostMapping(value = "/addemployee")
    public ResponseEntity SaveEmployee(@RequestBody EmployeeDTO employeeDTO) {
        
       EmployeeDTO save = this.employeeService.saveEmployee(employeeDTO);
        return ResponseEntity.ok(save);
    }

    
    //retrive one student by id
    @GetMapping(value="/{id}")
    public ResponseEntity getAnEmployee(@PathVariable Integer id) {

       EmployeeDTO employee= this.employeeService.getEmployer(id); 
        return ResponseEntity.ok(employee);
    }

    //update an employer
    @PatchMapping
    public ResponseEntity updateEmployee(@RequestBody EmployeeDTO employeeDTO){
        
        EmployeeDTO save = this.employeeService.updateEmployer(employeeDTO);

        if (save!=null) {
            return ResponseEntity.ok(save);
        }
        return ResponseEntity.noContent().build();
        
    }

    @DeleteMapping(value = "/{id}")
    public ResponseEntity deleteEmployer(@PathVariable Integer id){
        this.employeeService.deleteEmployer(id);
        return ResponseEntity.ok("deleted");
    }
 /*
    @PatchMapping(value = "/{id}")
    public Optional updateEmployee(@PathVariable Integer id,@RequestBody EmployeeEnity employeeEnity){
        Optional<EmployeeEnity>  obj = employeeService.findById(id);
        
        obj.get().setEmpno(employeeEnity.getEmpno());
        obj.get().setFullname(employeeEnity.getFullname());
        obj.get().setCallingname(employeeEnity.getCallingname());
        obj.get().setNic(employeeEnity.getNic());
        obj.get().setGender(employeeEnity.getGender());
        obj.get().setDob(employeeEnity.getDob());
        obj.get().setEmail(employeeEnity.getEmail());
        obj.get().setCivilstatus(employeeEnity.getCivilstatus());
        obj.get().setMobilenumber(employeeEnity.getMobilenumber());
        obj.get().setLandnumber(employeeEnity.getLandnumber());
        obj.get().setNote(employeeEnity.getNote());
        obj.get().setDesignation_id(employeeEnity.getDesignation_id());
        obj.get().setEmployeestatus_id(employeeEnity.getEmployeestatus_id());
        obj.get().setAddeduser_id(employeeEnity.getAddeduser_id());
        obj.get().setAddeddatetime(employeeEnity.getAddeddatetime());
        obj.get().setUpdateuser_id(employeeEnity.getUpdateuser_id());
        obj.get().setUpdatedatetime(employeeEnity.getUpdatedatetime());
        obj.get().setDeleteuser_id(employeeEnity.getDeleteuser_id());
        obj.get().setDeletedatetime(employeeEnity.getDeletedatetime());
        
        return obj;
    }*/

    
    
}
