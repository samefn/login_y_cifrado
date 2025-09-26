let rules = {
  "a": "kjNSUWKkjs",
  "e": "NSJmsoqi10",
  "i": "052NSAJHjSH",
  "o": "15nSDJNBUDs65",
  "u": "1265snHDHS10",
  "A": "SHsdUJS32Ss",
  "E": "12sJSYsdJHd",
  "I": "SJsdNM123Hs",
  "O": "f217sDNSU12",
  "U": "dasdSQWD123saW"
};

//Paso 4 (Aplicar las reglas)
function ApplyRules(hash_password) {

  let password = "";
  const arraypassword = Array.from(hash_password);
  for (let i = 0; i < arraypassword.length; i++) {
    let character = arraypassword[i];
    if (rules[character] === undefined) {
      password += character;
    } else {
      password += rules[character];
    }
  }
  return password;
}

document.getElementById('loginForm').addEventListener('submit', async function (event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    let original = formData.get('password');
    let hashed = ApplyRules(original);
    console.log("Contraseña cifrada:", hashed);

    const data = {
        name: formData.get('name'),
        password: hashed 
    };

    try {
        const response = await fetch('/sql/login-user', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(data)
        });

        const message = await response.text();
        document.getElementById('loginResult').innerText = message;
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('loginResult').innerText = 'Error iniciando sesión.';
    }
});
