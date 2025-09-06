////////////////////clock and calender//////////////////////////////////////
const calenderInticator = document.querySelectorAll(".indicator");






setInterval(()=>{
    const days=["Sun","Mon","Tues","Wed","Thur","Fri","Sat"]
    const dayType=["AM","PM"];
    const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]

    const date = new Date();
    const day = date.getDay();
    const dateNumber=date.getDate();
    const yearNumber= date.getFullYear() ;
    const monthNumber = date.getMonth();

    let hours = date.getHours()  ;
    let minutes=date.getMinutes();
    let seconds = date.getSeconds();






console.log(`${yearNumber}  ${monthNumber+1} ${dateNumber}`);

    
    calenderInticator.forEach((indicator)=>{
             indicator.innerHTML=
       ` <span style="font-size:14px" > 📅 ${months[monthNumber]}, ${days[day]} ${dateNumber < 10 ? "0" :""}${dateNumber} ${yearNumber} | 🕖${hours < 10 ? "0"+ hours : hours} : ${minutes < 10 ? "0"+minutes : minutes}  ${hours > 12 ? dayType[1]:dayType[0]} </span>`
        })
    

   
   console.log(`🕖${hours < 10 ? "0"+ hours : hours} : ${minutes < 10 ? "0"+minutes : minutes}  ${hours > 12 ? dayType[1]:dayType[0]}`);
   
   
},1000)

