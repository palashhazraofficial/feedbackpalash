const loginForm = document.querySelector('.form-container');
const submitBtn = document.querySelector('.form-btn');
let isSubmitting = false;

loginForm.addEventListener('submit', function(event) {

    if (isSubmitting) {
        event.preventDefault();
        return;
    }
    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
    submitBtn.style.cursor = 'not-allowed';

})

window.addEventListener('pageshow', function(event) {

    if (event.persisted) {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.style.cursor = 'pointer';
        Swal.close();
    }

});
