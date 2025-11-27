document.addEventListener('DOMContentLoaded', () => {
    // 初始化背景效果
    const backgroundEffects = new BackgroundEffects('background-container');
    backgroundEffects.addInteractivity();
    
    // 初始化背景音乐
    window.backgroundMusic = new BackgroundMusic();
    
    // 使用卡片组件初始化卡片堆 - 使用60张卡片以形成更完美的心形
    const cardStackManager = new CardStackManager('card-stack', 60);
    
    // 添加双击重置所有卡片位置的功能
    document.getElementById('card-stack').addEventListener('dblclick', () => {
        const cards = document.querySelectorAll('.card-component');
        cards.forEach((cardElement) => {
            const cardId = parseInt(cardElement.dataset.id);
            const card = cardStackManager.cards.find(c => c.id === cardId);
            if (card) {
                card.reset();
            }
        });
    });
    
    // 添加单击卡片喷射效果 - 喷射所有卡片
    document.getElementById('card-stack').addEventListener('click', (e) => {
        // 只有点击容器背景（不是卡片）时才触发喷射
        if (e.target.id === 'card-stack') {
            cardStackManager.burstCards();
        }
    });
    
    // 添加按键事件 - 按空格键触发喷射
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            // 检查当前是否已喷射，如果是则重置，否则喷射
            const firstCard = document.querySelector('.card-component');
            if (firstCard) {
                const transform = window.getComputedStyle(firstCard).transform;
                // 检查卡片是否已经远离中心（已喷射）
                if (transform !== 'none' && transform !== 'matrix(1, 0, 0, 1, 0, 0)') {
                    const matrix = transform.match(/matrix.*\((.+)\)/)[1].split(', ');
                    const translateX = parseFloat(matrix[4]);
                    const translateY = parseFloat(matrix[5]);
                    
                    // 如果卡片移动距离大于100像素，认为已喷射，执行重置
                    if (Math.abs(translateX) > 100 || Math.abs(translateY) > 100) {
                        cardStackManager.resetCards();
                    } else {
                        cardStackManager.burstCards();
                    }
                } else {
                    cardStackManager.burstCards();
                }
            }
        }
        
        // 按H键直接形成心形
        if (e.code === 'KeyH') {
            e.preventDefault();
            cardStackManager.formHeart();
        }
    });
});