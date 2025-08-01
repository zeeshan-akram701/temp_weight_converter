function temperature(){
    let c=document.getElementById("celcius").value;
    let f=(c* 9/5)+32;
    document.getElementById("fahrenheit").value=f;
}

    function weight(){
        let k=document.getElementById("kg").value;
        let p=(k*2.2);
        document.getElementById("pound").value=p;
    }

    function distance(){
        let km=document.getElementById("km").value;
        let m=km*0.62137;
        document.getElementById("miles").value=m;
    }
