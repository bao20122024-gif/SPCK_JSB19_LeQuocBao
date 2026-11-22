var toast_list = document.getElementById("toast_container");

function showMessage(message, type = "success", duration = 3000) {
    var toast = document.createElement("div")
    toast.classList.add('my_toast', type)
    toast.innerHTML = `
    <span>${message}</span>
    <span class="toast-close">&times;</span>
  `
    var removeToast = function() {
        toast.style.animation = 'fadeOut 0.3s ease forwards';
        toast.addEventListener('animationend', function() {
            toast.remove()
        });
    };
    var remove_toast = setTimeout(removeToast, duration);
    toast.querySelector('.toast-close').onclick = () => {
        clearTimeout(remove_toast);
        removeToast();
    };

    toast_list.appendChild(toast)
}