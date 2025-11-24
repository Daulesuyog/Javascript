/*emp={id:101 , Name:"Suyog" , SurName:"Daule"}
console.log(emp.id + " " + emp.Name + " " + emp.SurName);*/

/*function emp(id,Name){
    this.id=id;
    this.Name=Name;
}
e=new emp(101,"Daule Suyog");
console.log(e.id +" " + e.Name);*/

function emp(id,Name){
    this.id=id;
    this.Name=Name;
    this.changename=changename;
    
    function changename(newname){
    this.name=newname;
    }
}
e=new emp(101,"Daule Suyog");
console.log(e.id +" " + e.Name);
e.changename="Daule Rutuja";
console.log(e.id + " " + e.Name);


