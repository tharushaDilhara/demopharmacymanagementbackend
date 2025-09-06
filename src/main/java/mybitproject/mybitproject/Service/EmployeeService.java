package mybitproject.mybitproject.Service;



import java.util.List;

import mybitproject.mybitproject.DTO.EmployeeDTO;
import mybitproject.mybitproject.Entity.EmployeeEnity;


//project class eke hadanne DAO layer kiyala

public interface EmployeeService{
    EmployeeDTO saveEmployee(EmployeeDTO employeeDTO);
    Iterable<EmployeeEnity> getAllEmployers();
    EmployeeDTO getEmployer(Integer id);
    EmployeeDTO updateEmployer(EmployeeDTO employeeDTO);
    void deleteEmployer(Integer id);
}
