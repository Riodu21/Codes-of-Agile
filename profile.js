// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Referencias a elementos del DOM
    const profileForm = document.getElementById('profile-form');
    const cancelBtn = document.querySelector('.btn-cancel');
    const togglePasswordBtn = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('password');
    const profilePhotoInput = document.getElementById('profile-photo-input');
    const profileImage = document.getElementById('profile-image');
    const profilePicture = document.querySelector('.profile-picture');
    
    // Crear mensaje de éxito
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.textContent = '¡Perfil actualizado correctamente!';
    profileForm.parentNode.insertBefore(successMessage, profileForm);
    
    // Función para mostrar mensaje de éxito
    function showSuccessMessage() {
        successMessage.style.display = 'block';
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 3000);
    }
    
    // Función para validar el formulario
    function validateForm() {
        let isValid = true;
        const inputs = profileForm.querySelectorAll('input[required]');
        
        inputs.forEach(input => {
            // Remover mensajes de error previos
            const existingError = input.parentNode.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }
            
            // Validar campo vacío
            if (!input.value.trim()) {
                isValid = false;
                showError(input, 'Este campo es obligatorio');
            }
            
            // Validar formato de email
            if (input.type === 'email' && input.value.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    isValid = false;
                    showError(input, 'Por favor ingresa un email válido');
                }
            }
        });
        
        return isValid;
    }
    
    // Función para mostrar mensajes de error
    function showError(input, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
        input.parentNode.appendChild(errorDiv);
        
        // Resaltar el campo con error
        input.style.borderColor = '#ef4444';
    }
    
    // Manejar envío del formulario
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            // Simular envío de datos al servidor
            console.log('Datos del perfil actualizados:', {
                firstName: document.getElementById('first-name').value,
                lastName: document.getElementById('last-name').value,
                email: document.getElementById('email').value,
                address: document.getElementById('address').value,
                contactNumber: document.getElementById('contact-number').value,
                city: document.getElementById('city').value,
                password: passwordInput.value || '[MANTENER ACTUAL]',
                state: document.getElementById('state').value
            });
            
            showSuccessMessage();
        }
    });
    
    // Manejar botón cancelar
    cancelBtn.addEventListener('click', function() {
        if (confirm('¿Estás seguro de que quieres cancelar? Se perderán los cambios no guardados.')) {
            profileForm.reset();
            
            // Limpiar mensajes de error
            const errorMessages = profileForm.querySelectorAll('.error-message');
            errorMessages.forEach(error => error.remove());
            
            // Restaurar estilos de los inputs
            const inputs = profileForm.querySelectorAll('input');
            inputs.forEach(input => {
                input.style.borderColor = '#e5e7eb';
            });
            
            // Restaurar placeholder de contraseña
            passwordInput.placeholder = 'Deja vacío para mantener la actual';
        }
    });
    
    // Manejar cambio de foto de perfil
    profilePhotoInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                profileImage.src = e.target.result;
                profileImage.style.display = 'block';
                profilePicture.querySelector('.profile-picture-placeholder').style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Validación en tiempo real
    const inputs = profileForm.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            // Remover mensajes de error previos
            const existingError = this.parentNode.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
                this.style.borderColor = '#e5e7eb';
            }
            
            // Validar solo si el campo no está vacío
            if (this.value.trim()) {
                if (this.type === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(this.value)) {
                        showError(this, 'Por favor ingresa un email válido');
                    }
                }
            }
        });
    });
    
    // Prevenir envío con Enter en campos individuales
    profileForm.querySelectorAll('input').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
            }
        });
    });
    
    
    // Inicializar el formulario al cargar la página
    initializeFormWithExamples();
});

