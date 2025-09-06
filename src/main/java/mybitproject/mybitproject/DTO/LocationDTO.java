package mybitproject.mybitproject.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class LocationDTO {
   
    private Integer id;
    private String locationname ;
    private String note;
}
