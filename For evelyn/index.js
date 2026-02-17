
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');



noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = 'absolute';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
});


noBtn.addEventListener('click', () => {
    yesBtn.style.transform = 'scale(1.5)';
    yesBtn.style.transition = 'transform 0.3s ease';
});


yesBtn.addEventListener('click', () => {
    alert("Finally you clicked yes evelyn we are going to din tai fung🤪🥟");
});

