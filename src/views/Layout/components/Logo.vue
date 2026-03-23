<script>
  document.addEventListener('DOMContentLoaded', () => {
        const textElement = document.getElementById('logoText');
        const originalText = "Word-Net";
        
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

        originalText.split('').forEach(char => {
            const span = document.createElement('span');
            span.innerHTML = char === ' ' ? '&nbsp;' : char;
            textElement.appendChild(span);
        });

        const letters = Array.from(textElement.children);

        function createDecoderAnimation() {
            const tl = gsap.timeline({
                onComplete: () => {
                    gsap.delayedCall(1, () => tl.restart());
                }
            });

            letters.forEach((letter, i) => {
                const originalChar = letter.innerHTML;
                if (originalChar === '&nbsp;') return;

                let proxy = { charIndex: 0 };
                
                tl.to(proxy, {
                    charIndex: chars.length - 1,
                    duration: 0.5,
                    ease: "power2.inOut",
                    onUpdate: () => {
                        const randomIndex = Math.floor(Math.random() * chars.length);
                        letter.textContent = chars[randomIndex];
                    },
                    onComplete: () => {
                        letter.textContent = originalChar;
                    }
                }, i * 0.1);
            });
            
            tl.to({}, { duration: 10 });
        }
        
        createDecoderAnimation();
    });
</script>

<template>
  <div class="logo-text" id="logoText"></div>
</template>

<style>

.logo-text {
    width: 300px;
    height: 100px;
    left: 0px;
    font-weight: 1000;
    font-size: 65px;
    font-style: italic;
    transform: scaleX(0.7);
    position: absolute;
    left: -40px;
    display: flex;
    color: #ffffff;
    text-shadow: 0 0 5px #00ff1e, 0 0 15px #00ff1e, 0 0 30px #00ff1e;
    cursor: default;
    /* text-transform: uppercase; */
    white-space: nowrap;
}

.logo-text span {
    display: inline-block;
    position: relative;
    min-width: 0.5ch;
    will-change: contents;
    /* margin-right: 25px;  */
}
</style>