package mybitproject.mybitproject.Entity;

import java.sql.Date;
import java.time.LocalDateTime;

import org.hibernate.validator.constraints.Length;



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
@Table(name = "employee")
@Data //getters setter
@AllArgsConstructor
@NoArgsConstructor
public class EmployeeEnity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;


    @NotNull
    
    private Long empno;

    @NotNull
    
    private String  fullname ;

    @NotNull
    
    private String  callingname ;

    @NotNull
    
    @Length(min = 10,max = 12,message = "name must between 10 nad 12")
    private String  nic;

    @NotNull
    
    private String  gender ;

    @NotNull
    
    private Date  dob;

    @NotNull
    
    private String  email ;

    @NotNull
    
    private String  civilstatus ;

    @NotNull
    
    private String  mobilenumber ;

    @NotNull
    
    private String  landnumber ;

    @NotNull
    
    private String  note; 

    //FKS
    @ManyToOne(optional = false) //define relationship type and defualt is earger load,optional=false <= null not allow
    @JoinColumn(name = "designation_id",referencedColumnName = "id")
    private DesignationEntity designation_id;


    @ManyToOne(optional = false) 
    @JoinColumn(name = "employeestatus_id",referencedColumnName = "id")
    private EmployeeStatusEntity employeestatus_id;


    private Integer addeduser_id;
    private LocalDateTime addeddatetime; 
    private Integer updateuser_id;
    private LocalDateTime updatedatetime; 
    private Integer deleteuser_id;
    private LocalDateTime deletedatetime;

    

}
