

let storedSection;
storedSection = localStorage.getItem("sectionID");
console.log(storedSection);

////set up automatic sectionID to return from local db
document.querySelectorAll(".section").forEach(sec=> sec.classList.remove("active"))
document.getElementById(storedSection).classList.add("active");

function showSection(sectionID,buttonID){

    
    
    document.querySelectorAll(".section").forEach(sec=> sec.classList.remove("active"))

    //document.getElementById(sectionID).classList.remove("section");
    document.getElementById(sectionID ? sectionID : storedSection).classList.add("active");
    console.log(sectionID);
     
    localStorage.setItem("sectionID",sectionID) ; //stored the sectionId to localStorage for prevent load 
    //                                              // employee-view section when page reloading
 
    
    
    //closeDepartmentFormSection()
    //closeDepartmentFormSection();
    //closeRoleAddingFormSection();
    //closeRoleAddingFormSection();
}
//////////////////prevent section dismiss when reload///////////////////////////



let modelsClassLists=["..employee-adding-section",".department-adding-section",".role-adding-section"];

///////////////open and close form modal section////////////////////
function closeFormsection(sectionClassName){
    document.querySelector(sectionClassName).classList.add("hidden-toast")
}


function openFormsection(sectionClassName){
    document.querySelector(sectionClassName).classList.remove("hidden-toast")
    
}


