package mybitproject.mybitproject.Service.IMPL;

import org.springframework.stereotype.Service;

import mybitproject.mybitproject.DTO.ItemDTO;
import mybitproject.mybitproject.Entity.ItemEntity;
import mybitproject.mybitproject.Repo.ItemRepo;
import mybitproject.mybitproject.Service.ItemService;

@Service
public class ItemServiceIMPL implements ItemService {

    private ItemRepo itemRepo;

    public ItemServiceIMPL(ItemRepo itemRepo){
        this.itemRepo = itemRepo;
    }
    
    @Override
    public Iterable<ItemEntity> getallItem() {
        Iterable<ItemEntity> items = itemRepo.findAll();
       return items;
    }

    @Override
    public ItemDTO saveItem(ItemDTO itemDTO) {

        try {
            ItemEntity itemEntity = new ItemEntity();
        
            itemEntity.setItemname(itemDTO.getItemname());
            itemEntity.setPacksize(itemDTO.getPacksize());
            itemEntity.setGeneric_id(itemDTO.getGeneric_id());
            itemEntity.setCatagory_id(itemDTO.getCatagory_id());
            itemEntity.setLocation_id(itemDTO.getLocation_id());



            itemEntity.setAddeduser_id(itemDTO.getAddeduser_id());
            itemEntity.setAddeddatetime(itemDTO.getAddeddatetime());
            itemEntity.setUpdateduser_id(itemDTO.getUpdateduser_id());
            itemEntity.setUpdateddatetime(itemDTO.getUpdateddatetime());
            itemEntity.setDeleteduser_id(itemDTO.getDeleteduser_id());
            itemEntity.setDeleteddatetime(itemDTO.getDeleteddatetime());

            ItemEntity save = itemRepo.save(itemEntity);

            itemDTO.setId(save.getId());

            return itemDTO;

        } catch (Exception e) {
          e.printStackTrace();

          throw e;
        }
        
      
        
    }
    
}
