package mybitproject.mybitproject.Repo;

import org.springframework.data.repository.CrudRepository;

import mybitproject.mybitproject.Entity.EmployeeEnity;

public interface EmployeeRepo extends CrudRepository<EmployeeEnity,Integer>{
    
}
