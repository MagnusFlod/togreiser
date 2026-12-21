
const registerForm = document.getElementById('register-form');

registerForm.addEventListener('submit', async function(event)
{

    event.preventDefault();

    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try
    {
        const response = await fetch('/users/register',
        {
            method: 'POST',
            headers:
            {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify(
            {
                username: username,
                email: email,
                password: password
            })
        });

        const result = await response.json();

        const registerMessage = document.getElementById('register-message');

        if(response.ok)
        {
            registerMessage.textContent = result.message;
        }
        else
        {
            registerMessage.textContent = result.message || 'Registreringen mislyktes.';
        }

    }
    catch (error)
    {
        console.error('Feil ved registrering:', error);
    }

});
