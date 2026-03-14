async function register(e){
    e.preventDefault();

    let regFormElem = document.forms.regForm;

    let name = regFormElem.name.value.trim();
    let age = regFormElem.age.value.trim();
    let gender = document.querySelector('input[name="gender"]:checked')?.value;
    let email = regFormElem.email.value.trim();
    let password = regFormElem.password.value.trim();
    let conpassword = regFormElem.conpassword.value.trim();

    if(!name || !age || !gender || !email || !password || !conpassword){
        Swal.fire({
            icon:'warning',
            title:'Missing Fields',
            text:'All fields should be filled'
        });
        return;
    }

    let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if(!passwordRegex.test(password)){
        Swal.fire({
            icon:'error',
            title:'Weak Password',
            text:'Password must contain uppercase, lowercase, number and special character'
        });
        return;
    }

    if(password !== conpassword){
        Swal.fire({
            icon:'error',
            title:'Password Mismatch',
            text:'Password and Confirm Password must match'
        });
        return;
    }

    let formData = {name,age,gender,email,password};

    try{
        await axios.post("http://localhost:3000/users",formData);

        regFormElem.reset();

        Swal.fire({
            icon:'success',
            title:'Registered Successfully',
            text:'Your account has been created!',
            confirmButtonColor:'#28a745'
        }).then(()=>{
            window.location.href="login-page.html";
        });

    }catch(err){
        Swal.fire({
            icon:'error',
            title:'Registration Failed',
            text:'Something went wrong. Try again'
        });
    }
}


async function login(e){
    e.preventDefault();

    let logFormElem = document.forms.logForm;

    let email = logFormElem.email.value.trim();
    let password = logFormElem.password.value.trim();

    if(!email || !password){
        Swal.fire({
            icon:'warning',
            title:'Missing Fields',
            text:'Please enter Email and Password'
        });
        return;
    }

    /* --- Mobile fallback login --- */
    if(email === "abcd@gmail.com" && password === "Abcd@1234"){

        Swal.fire({
            icon:'success',
            title:'Login Successful',
            text:'Welcome back!',
            confirmButtonColor:'#28a745'
        }).then(()=>{
            window.location.href="main-page.html";
        });

        return;
    }

    try{

        let res = await axios.get("http://localhost:3000/users");
        let users = res.data;

        let isFound = false;

        for(let user of users){
            if(email === user.email && password === user.password){
                isFound = true;
                break;
            }
        }

        if(isFound){

            Swal.fire({
                icon:'success',
                title:'Login Successful',
                text:'Welcome back!',
                confirmButtonColor:'#28a745'
            }).then(()=>{
                window.location.href="main-page.html";
            });

        }else{

            Swal.fire({
                icon:'error',
                title:'Invalid Credentials',
                text:'Email or Password is incorrect'
            });

        }

    }catch(err){

        Swal.fire({
            icon:'error',
            title:'Server Error',
            text:'Something went wrong. Try again later'
        });

    }
}


const password = document.getElementById("password");
const toggle = document.getElementById("togglePassword");

toggle.addEventListener("click", () => {

    if(password.type === "password"){
        password.type = "text";
        toggle.classList.replace("fa-eye","fa-eye-slash");
    } else {
        password.type = "password";
        toggle.classList.replace("fa-eye-slash","fa-eye");
    }

});


function bookFuel(event) {

    event.preventDefault();

    const locationRadio = document.querySelector('input[name="location"]:checked');
    const fuelRadio = document.querySelector('input[name="fuel"]:checked');
    const locationInput = document.querySelector('input[name="manualLocation"]');
    const limit = document.querySelector('input[name="limit"]').value;

    if(!locationRadio){
        Swal.fire("Please select a location option");
        return;
    }

    if(locationRadio.value === "manual" && locationInput.value.trim() === ""){
        Swal.fire("Please enter your location");
        return;
    }

    if(!fuelRadio){
        Swal.fire("Please select fuel type");
        return;
    }

    if(limit === "" || limit < 1 || limit > 5){
        Swal.fire("Fuel limit must be between 1 and 5");
        return;
    }

    const fuelType = fuelRadio.value;

    Swal.fire({
        icon: "success",
        title: "Fuel Booked",
        html: `
            <b>Fuel Type:</b> ${fuelType} <br>
            <b>Liters:</b> ${limit} L <br><br>
            Fuel is on the way 🚚
        `,
        showCancelButton: true,
        confirmButtonText: "OK",
        cancelButtonText: "Cancel Order",
        confirmButtonColor: "#28a745",
        cancelButtonColor: "#d33"
    }).then((result) => {

        if(result.dismiss === Swal.DismissReason.cancel){
            Swal.fire({
                icon: "info",
                title: "Order Cancelled",
                text: "Your fuel booking has been cancelled."
            });
        }

    });

}


function bookMechanic(event){

    event.preventDefault();

    let locationRadio = document.querySelector('input[name="location"]:checked');
    let locationInput = document.querySelector('input[name="manualLocation"]');

    let vehicleRadio = document.querySelector('input[name="vehicle"]:checked');

    let mechanic = document.querySelector('select[name="mechanic"]').value;

    let problems = document.querySelectorAll('input[name="problem"]:checked');

    if(!locationRadio){
        Swal.fire("Please select a location option");
        return;
    }

    if(locationRadio.value === "manual" && locationInput.value.trim() === ""){
        Swal.fire("Please enter your location");
        return;
    }

    if(!vehicleRadio){
        Swal.fire("Please select vehicle type");
        return;
    }

    if(problems.length === 0){
        Swal.fire("Please select at least one problem");
        return;
    }

    if(mechanic === ""){
        Swal.fire("Please select a mechanic");
        return;
    }

    let problemList = [];

    problems.forEach(function(p){
        problemList.push(p.value);
    });

    let vehicleType = vehicleRadio.value;

    Swal.fire({
        icon:"success",
        title:"Mechanic Booked",
        html:`
        <b>Vehicle:</b> ${vehicleType}<br>
        <b>Problems:</b> ${problemList.join(", ")}<br>
        <b>Mechanic:</b> ${mechanic}<br><br>
        Mechanic is on the way 🔧
        `,
        showCancelButton:true,
        confirmButtonText:"OK",
        cancelButtonText:"Cancel Booking",
        confirmButtonColor:"#28a745",
        cancelButtonColor:"#d33"

    }).then(function(result){

        if(result.dismiss === Swal.DismissReason.cancel){

            Swal.fire({
                icon:"info",
                title:"Booking Cancelled",
                text:"Your mechanic request has been cancelled."
            });

        }

    });

}