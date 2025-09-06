package mybitproject.mybitproject.Entity;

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
@Table(name = "supplier")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class SupplierEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @NotNull
    private String suppliername ;
    
    @NotNull
    private String tpnumber; 

    @NotNull
    private String email;

    @NotNull
    private String address; 

    @NotNull
    private String status; //

    @ManyToOne
    @JoinColumn(name = "company_id",referencedColumnName = "id")
    private CompanyEntity company_id;

}
