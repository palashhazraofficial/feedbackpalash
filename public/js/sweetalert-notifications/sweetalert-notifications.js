const notificationElement = document.getElementById('app-notifications');

if (notificationElement) {

    const successMsg = notificationElement.dataset.success;
    const errorMsg = notificationElement.dataset.error;

    const AppAlert = Swal.mixin({
        background: "#080808",
        color: "#ffffff",
        customClass: {
            popup: "sweetalert-popup",
            title: "sweetalert-title",
            confirmButton: "sweetalert-confirm",
            cancelButton: "sweetalert-cancel"
        },
        buttonsStyling: false
    });

    if (successMsg && successMsg.length > 0) {
        AppAlert.fire({
            title: 'Done!',
            text: successMsg,
            icon: 'success',

            iconHtml: `
                <div class="sweetalert-success-icon">
                    <svg viewBox="0 0 48 48">
                        <defs>
                            <linearGradient id="successGradient"
                                x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#093D90"/>
                                <stop offset="35%" stop-color="#0F65F0"/>
                                <stop offset="70%" stop-color="#DE71B5"/>
                                <stop offset="100%" stop-color="#A82781"/>
                            </linearGradient>
                        </defs>
                        <path d="M10 25 L20 35 L39 13"/>
                    </svg>
                </div>
            `,

            timer: 3000,
            showConfirmButton: false
        });
    }

    if (errorMsg && errorMsg.length > 0) {
        AppAlert.fire({
            title: 'Oops!',
            text: errorMsg,
            icon: 'error',

            iconHtml: `
                <div class="sweetalert-error-icon">
                    <svg viewBox="0 0 48 48">
                        <defs>
                            <linearGradient id="errorGradient"
                                x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#FF3B30"/>
                                <stop offset="50%" stop-color="#FF1744"/>
                                <stop offset="100%" stop-color="#FF69B4"/>
                            </linearGradient>
                        </defs>
                        <path d="M14 14 L34 34 M34 14 L14 34"/>
                    </svg>
                </div>
            `,

            confirmButtonText: 'Got it',
            showConfirmButton: true
        });
    }
}
