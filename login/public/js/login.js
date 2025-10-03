document.getElementById('loginForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        // Send a POST request to the backend login endpoint
        const response = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });

        const data = await response.json();

        if (response.ok) {
            // Save the JWT token in localStorage
            localStorage.setItem('token', data.token);

            // Decode the JWT token to get the user's role
            const decodedToken = JSON.parse(atob(data.token.split('.')[1])); // Decode the payload
            const role = decodedToken.role;

            // Redirect the user based on their role
            switch (role) {
                case 'admin':
                    window.location.href = '/admin-dashboard.html';
                    break;
                case 'editor':
                    window.location.href = '/editor-dashboard.html';
                    break;
                case 'viewer':
                    window.location.href = '/viewer-dashboard.html';
                    break;
                default:
                    window.location.href = '/';
            }
        } else {
            // Display error message if login fails
            document.getElementById('error-message').textContent = data.message || 'Login failed';
        }
    } catch (error) {
        console.error('Login error:', error);
        document.getElementById('error-message').textContent = 'Something went wrong. Please try again.';
    }
});