const galleryImages = document.querySelectorAll('.gallery-item img');
galleryImages.forEach(function(image) {
image.addEventListener('click', function() {
document.getElementById('lightbox-image').src = image.src;
document.getElementById('lightbox').style.display = 'flex';
});
});
function closeImage() {
    document.getElementById('lightbox').style.display = 'none';
}
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
        closeImage();
    }
});
function changeLanguage() {

    const language = document.getElementById('language').value;

    document.documentElement.lang = language;

    const elements = document.querySelectorAll('[data-en]');

    elements.forEach(function(element) {

        element.textContent = element.getAttribute('data-' + language);
    });
}
document.getElementById('bookingForm').addEventListener('submit', function(event) {
 event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;
    const subject = encodeURIComponent('ROOPREKHA Website Enquiry');
 const body = encodeURIComponent(
        'Name: ' + name +
        '\nEmail: ' + email +
        '\nPhone: ' + phone +
        '\nService: ' + service +
        '\nMessage: ' + message
    );
    window.location.href =
        'mailto:YOUR_EMAIL@example.com?subject=' + subject + '&body=' + body;

});
