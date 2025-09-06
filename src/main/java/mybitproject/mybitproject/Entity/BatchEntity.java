package mybitproject.mybitproject.Entity;

import java.sql.Date;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "batch")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class BatchEntity {

        @Id
        private Integer id;
        
        @NotNull
        private Date expiredate; 

        @NotNull
        private Float costprice;
        
        @NotNull
        private Float wholesaleprice; 
        
        @NotNull
        private Float retailprice; 
        
        @NotNull
        private Integer quantity; 
        
        @NotNull
        private Float discountprice;
        
        @NotNull
        private Float discountpercentage;  

        @NotNull
        private Float marginprice;  

        @NotNull
        private Float marginpercentage; 

}
