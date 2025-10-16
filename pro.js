//  separating the sections
const links= document.querySelectorAll(".nav-link");
const sections= document.querySelectorAll(".section");


window.onload=function(){
    const lastSection=localStorage.getItem("lastSection");
    if(lastSection){
        sections.forEach(sec=> sec.classList.remove('active'));
        document.getElementById(lastSection).classList.add('active');
    }
}

links.forEach(link=>{
    link.addEventListener("click", (e)=>{
        e.preventDefault();
        const target=link.getAttribute("data-target");


        sections.forEach(sec => sec.classList.remove("active"));
        document.getElementById(target).classList.add("active");
    
        

       localStorage.setItem('lastSection',target);

       


    });
});
// adding a btn to enter the library section
const newCapsuleBtn= document.getElementById("newCapsuleBtn");
newCapsuleBtn.addEventListener("click" ,(e)=>{
    e.preventDefault();
    sections.forEach(sec=> sec.classList.remove("active"));
    document.getElementById("library").classList.add("active");
    localStorage.setItem('lastSection',"library");
});




