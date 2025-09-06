package mybitproject.mybitproject.DTO;

import java.sql.Date;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class BatchDTO {


        private Integer id;
        
        private Date expiredate; 
   
        private Float costprice;
        
        private Float wholesaleprice; 
        
        private Float retailprice; 
        
        private Integer quantity; 
        
        private Float discountprice;
        
        private Float discountpercentage;  

        private Float marginprice;  

        private Float marginpercentage; 

}
