package mybitproject.mybitproject.Repo;

import org.springframework.data.repository.CrudRepository;

import mybitproject.mybitproject.Entity.ItemEntity;

public interface ItemRepo extends CrudRepository<ItemEntity,Integer>{

}
