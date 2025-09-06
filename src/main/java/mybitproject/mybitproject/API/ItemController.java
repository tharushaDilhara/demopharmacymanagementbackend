package mybitproject.mybitproject.API;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import mybitproject.mybitproject.DTO.ItemDTO;

import mybitproject.mybitproject.Service.ItemService;
 
@RestController
@RequestMapping(value = "/item")
public class ItemController {

     private ItemService itemService;

     public ItemController(ItemService itemService){
        this.itemService=itemService;
     }
   
    @RequestMapping
    public ModelAndView productPage(){
        ModelAndView productpage = new ModelAndView();
        productpage.setViewName("productManagement.html");
        return productpage;
    }   

    @GetMapping(value = "/allproducts")
    public Iterable getAllProducts(){
       return this.itemService.getallItem();
        
    }

    

    @PostMapping
    public ResponseEntity saveItem(@RequestBody ItemDTO itemDTO){
       ItemDTO item = this.itemService.saveItem(itemDTO);
       return ResponseEntity.ok(item);
    }



}
