package mybitproject.mybitproject.DTO;

import java.sql.Date;
import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import mybitproject.mybitproject.Entity.DesignationEntity;
import mybitproject.mybitproject.Entity.EmployeeStatusEntity;



@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class EmployeeDTO {

    private Integer id;
    private Long   empno;
    private String  fullname ;
    private String  callingname ;
    private String  nic;
    private String  gender ;
    private Date  dob ;
    private String  email ;
    private String  civilstatus ;
    private String  mobilenumber ;
    private String  landnumber ;
    private String  note; 

    private DesignationEntity designation_id;
    private EmployeeStatusEntity employeestatus_id;

    private Integer addeduser_id;
    private LocalDateTime addeddatetime;

    private Integer updateuser_id;
    private LocalDateTime updatedatetime;
     
    private Integer deleteuser_id;
    private LocalDateTime deletedatetime;
}
