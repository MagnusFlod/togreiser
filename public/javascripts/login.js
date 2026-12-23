
const loginForm = document.getElementById('login-form');

loginForm.addEventListener('submit', async function(event)
{
    event.preventDefault();

    const usernameOrEmail = document.getElementById('usernameOrEmail').value;
    const password = document.getElementById('password').value;

    // Oppretter et objekt som skal sendes til backend
    let loginData;

    // Undersøker om brukeren har skrevet inn en e-postadresse
    if (usernameOrEmail.includes('@'))
    {
        loginData =
        {
            email: usernameOrEmail,
            password: password
        };
    }
    else
    {
        loginData =
        {
            username: usernameOrEmail,
            password: password
        };
    }

    try
    {
        const response = await fetch('/users/login',
        {
            method: 'POST',

            headers:
            {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify(loginData)
        });

        const result = await response.json();

        const loginMessage = document.getElementById('login-message');

        if (response.ok)
        {
            loginMessage.textContent = result.data.result;

            const token = result.data.token;
            const username = result.data.name;
            const userId = result.data.id;

            sessionStorage.setItem('token', token);
            sessionStorage.setItem('username', username);
            sessionStorage.setItem('userId', userId);

            console.log('Login vellykket!');
        }
        else
        {
            loginMessage.textContent = result.message || 'Innlogging feilet.';
        }

    }
    catch (error)
    {
        console.error('Feil ved innlogging:', error);
    }

});
