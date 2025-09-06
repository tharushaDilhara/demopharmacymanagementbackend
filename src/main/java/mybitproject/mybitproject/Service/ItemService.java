package mybitproject.mybitproject.Service;


import mybitproject.mybitproject.DTO.ItemDTO;
import mybitproject.mybitproject.Entity.ItemEntity;


public interface ItemService {
    Iterable<ItemEntity> getallItem();
    ItemDTO saveItem(ItemDTO itemDTO);
}
