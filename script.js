document.addEventListener("DOMContentLoaded", function() {
    const track = document.getElementById("track");
    let cards = document.querySelectorAll(".feature-card");

    const cardWidth = cards[0].offsetWidth + 20; // width + gap

    // Duplikasi semua kartu agar bisa loop mulus
    track.innerHTML += track.innerHTML; // clone all cards

    let position = 0;
    const totalWidth = cards.length * cardWidth;

    function animate() {
        position += 1; // speed, bisa ubah jadi 0.5 atau 2
        if (position >= totalWidth) {
            position = 0; // reset ke awal untuk loop mulus
        }
        track.style.transform = `translateX(-${position}px)`;
        requestAnimationFrame(animate);
    }

    animate();
});