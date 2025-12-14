document.addEventListener('DOMContentLoaded', () => {
    // 1. Tương tác với sản phẩm
    const interactiveElements = document.querySelectorAll('.product-item');

    interactiveElements.forEach(item => {
        item.addEventListener('click', () => {
            const soundId = item.getAttribute('data-sound');
            if (soundId) {
                const audio = document.getElementById(soundId + '-sound');
                if (audio) {
                    // Đảm bảo âm thanh phát lại từ đầu
                    audio.currentTime = 0;
                    audio.play().catch(error => {
                        console.error("Lỗi khi phát âm thanh:", error);
                        // Thông báo cho người dùng (tùy chọn)
                        alert(`Một âm thanh rùng rợn vừa vang lên! (${soundId})`);
                    });

                    // Thêm hiệu ứng hình ảnh (ví dụ: một hình ảnh ma quái hiện ra ngắn ngủi)
                    if (soundId === 'meow') {
                        // Hiện icon Mèo đen
                        showVisualEffect('cat'); 
                    } else if (soundId === 'screech') {
                        // Hiện icon Con Dơi
                        showVisualEffect('bat'); 
                    }
                }
            }
        });
    });

    // 2. Hàm hiển thị hiệu ứng hình ảnh ngắn ngủi (Cần thêm CSS cho #visual-overlay)
    function showVisualEffect(type) {
        const overlay = document.createElement('div');
        overlay.id = 'visual-overlay';
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.backgroundColor = 'rgba(0,0,0,0.5)';
        overlay.style.zIndex = '1000';
        overlay.style.display = 'flex';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';
        
        let content = '';
        if (type === 'cat') {
            content = '<h1>🐈‍⬛ MEOW!</h1>'; // Icon hoặc hình ảnh
        } else if (type === 'bat') {
            content = '<h1>🦇 SCREECH!</h1>'; // Icon hoặc hình ảnh
        }

        overlay.innerHTML = content;
        document.body.appendChild(overlay);

        // Tự động ẩn sau 1.5 giây
        setTimeout(() => {
            document.body.removeChild(overlay);
        }, 1500);
    }
});