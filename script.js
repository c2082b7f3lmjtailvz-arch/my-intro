document.addEventListener("DOMContentLoaded", () => {
    // スクロール時にアニメーションを発火させるためのIntersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const animateOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // 一度表示されたら監視を終了する（毎回アニメーションさせたい場合はコメントアウト）
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const targetElements = document.querySelectorAll('.scroll-anim');
    targetElements.forEach(el => animateOnScroll.observe(el));
});
