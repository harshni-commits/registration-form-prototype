function Guvi(name,email,aadhar,type){
    this.name=name
    this.email=email
    this.aadhar=aadhar
    this.type=type
}

//add the method to validate the prototype
Display.prototype.validate=function(guvi){
    if(guvi.name.length<2||guvi.email.length<5||guvi.aadhar.length<12){
        return false
    }
    else{
        return true
    }
}

//clear
Display.prototype.clear=function(){
    let guviForm=document.getElementById('registerform');
    guviForm.reset();
}


Display.prototype.add=function(guvi){
    tablebody=document.getElementById("tableBody");
    
    let uilist = `
<tr>
    <td>${guvi.name}</td>
    <td>${guvi.email}</td>
    <td>${guvi.aadhar}</td>
    <td>${guvi.type}</td>
</tr>`;
    
       tableBody.innerHTML+=uilist
}
Display.prototype.show=function(type,displayMessage){
    let message=document.getElementById("showmessage");
    message.innerHTML='<div class="alert alert-primary" role="alert"> ${displayMessage} </div>'
setTimeout(function(){
    message.innerHTML='';
},3000)
}

let guviForm=document.getElementById('registerform');
guviForm.addEventListener('submit',guviFromSubmit);

function guviFromSubmit(e){
    console.log("form is getting submitted")
    let name=document.getElementById('name').value
    let email=document.getElementById('email').value
    let aadhar=document.getElementById('aadhar').value
    let male=document.getElementById('male')
    let female=document.getElementById('female')



    console.log(name,email,aadhar,male,female)
    let type;
    if(male.checked){
        type=male
    }
    else{
        type=female
    }
    e.preventDefault()
    let data=new Guvi(name,email,aadhar,type);
    console.log(data)
    let display=new Display();
    if(display.validate(data)){
          display.add(data);
          display.clear();
          display.show('success',"Registration is Success")

}
else{
    display.show('error',"Registration is failed please fill out the form")
}
}

function Display(){

}
