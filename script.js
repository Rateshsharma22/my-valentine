function nextPage() {
    window.location.href = "yes.html";
}

function moveButton() {
    var noBtn = document.getElementById('noButton');
    if (!noBtn) return;
    
    // Add padding to keep button away from edges
    var padding = 20;
    var maxX = window.innerWidth - noBtn.offsetWidth - padding;
    var maxY = window.innerHeight - noBtn.offsetHeight - padding;
    
    // Ensure minimum position is also padded
    var x = padding + Math.random() * Math.max(0, maxX - padding);
    var y = padding + Math.random() * Math.max(0, maxY - padding);
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}
