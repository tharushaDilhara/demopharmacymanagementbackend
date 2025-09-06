package mybitproject.mybitproject.DTO;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import mybitproject.mybitproject.Entity.CatagoryEntity;
import mybitproject.mybitproject.Entity.GenericEntity;
import mybitproject.mybitproject.Entity.LocationEntity;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class ItemDTO {

    
    private Integer id; 
    private String itemname;
    private Integer packsize; 

    
    private GenericEntity generic_id; 
    private CatagoryEntity catagory_id; 
    private LocationEntity location_id ; 


    private Integer addeduser_id ;
    private LocalDateTime addeddatetime;  
    private Integer updateduser_id ;
    private LocalDateTime updateddatetime;  
    private Integer deleteduser_id ; 
    private LocalDateTime deleteddatetime; 
}
