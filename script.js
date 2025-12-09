
        const form = document.getElementById('regForm');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const confirmPasswordInput = document.getElementById('confirmPassword');

        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const passwordError = document.getElementById('passwordError');
        const confirmPasswordError = document.getElementById('confirmPasswordError');
        const successMsg = document.getElementById('successMsg');

        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent form submission

            let valid = true;
            successMsg.textContent = '';

            // Name validation
            if (nameInput.value.trim() === '') {
                nameError.textContent = 'Name is required.';
                valid = false;
            } else {
                nameError.textContent = '';
            }

            // Email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput.value.trim() === '') {
                emailError.textContent = 'Email is required.';
                valid = false;
            } else if (!emailPattern.test(emailInput.value.trim())) {
                emailError.textContent = 'Please enter a valid email.';
                valid = false;
            } else {
                emailError.textContent = '';
            }

            // Password validation
            if (passwordInput.value === '') {
                passwordError.textContent = 'Password is required.';
                valid = false;
            } else if (passwordInput.value.length < 6) {
                passwordError.textContent = 'Password must be at least 6 characters.';
                valid = false;
            } else {
                passwordError.textContent = '';
            }

            // Confirm password validation
            if(confirmPasswordInput.value === '') {
                confirmPasswordError.textContent = 'Please confirm your password.';
                valid = false;
            } else if (confirmPasswordInput.value !== passwordInput.value) {
                confirmPasswordError.textContent = 'Passwords do not match.';
                valid = false;
            } else {
                confirmPasswordError.textContent = '';
            }

            // If all validations pass
            if (valid) {
                successMsg.textContent = 'Registration successful!';
                form.reset();
            }
        });
   