function details(button) {
    const index = button.getAttribute('data-index');
    const contactBox = document.getElementById(`contact-box-${index}`);
    const detailsBox = document.getElementById(`price-section-${index}`);
    if (contactBox) {
        const isVisible = contactBox.style.display === 'flex';
        if(isVisible){
            contactBox.style.display = 'none';
            detailsBox.style.display = 'flex';
        }
        else{
            contactBox.style.display = 'flex';
            detailsBox.style.display = 'none';
        }
    }    
}