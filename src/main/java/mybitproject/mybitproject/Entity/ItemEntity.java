package mybitproject.mybitproject.Entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Table(name = "item")
@AllArgsConstructor
@NoArgsConstructor
@Data
public class ItemEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id; 

    @NotNull
    private String itemname;

    @NotNull
    private Integer packsize; 

    @ManyToOne(optional = false)
    @JoinColumn(name = "generic_id",referencedColumnName = "id")
    private GenericEntity generic_id; 

    @ManyToOne(optional = false)
    @JoinColumn(name = "catagory_id",referencedColumnName = "id")
    private CatagoryEntity catagory_id; 

    @ManyToOne(optional = false)
    @JoinColumn(name = "location_id",referencedColumnName = "id")
    private LocationEntity location_id ; 

    @ManyToOne(optional = false)
    @JoinColumn(name = "supplier_id",referencedColumnName = "id")
    private SupplierEntity supplier_id;

    private Integer addeduser_id;
    private LocalDateTime addeddatetime;  
    private Integer updateduser_id;
    private LocalDateTime updateddatetime;  
    private Integer deleteduser_id; 
    private LocalDateTime deleteddatetime; 
}
