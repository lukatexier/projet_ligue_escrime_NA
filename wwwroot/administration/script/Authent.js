const verificationAcces = async () => {
    console.log("verificationAcces");
    var urlapplication = window.location.protocol + '//' + window.location.host;
    var response = await fetch(urlapplication + '/api/login/checkAccess');
    if (!response.ok) {
        self.location = urlapplication + "/login.html";
        
    } else {
        let info = await response.json();
       
        return info;

    }

}
export { verificationAcces };