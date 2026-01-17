// 导航栏滚动效果
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 轮播图功能
const carouselItems = document.querySelectorAll('.carousel-item');
const indicators = document.querySelectorAll('.indicator');
const prevBtn = document.querySelector('.carousel-prev');
const nextBtn = document.querySelector('.carousel-next');
let currentIndex = 0;
let slideInterval;

// 初始化轮播
function initCarousel() {
    showSlide(0);
    startSlideInterval();
}

// 显示指定的轮播项
function showSlide(index) {
    // 隐藏所有轮播项
    carouselItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // 重置所有指示器
    indicators.forEach(indicator => {
        indicator.classList.remove('active');
    });
    
    // 显示当前轮播项和指示器
    carouselItems[index].classList.add('active');
    indicators[index].classList.add('active');
    currentIndex = index;
}

// 下一张轮播图
function nextSlide() {
    let nextIndex = currentIndex + 1;
    if (nextIndex >= carouselItems.length) {
        nextIndex = 0;
    }
    showSlide(nextIndex);
}

// 上一张轮播图
function prevSlide() {
    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) {
        prevIndex = carouselItems.length - 1;
    }
    showSlide(prevIndex);
}

// 开始轮播定时器
function startSlideInterval() {
    slideInterval = setInterval(nextSlide, 5000);
}

// 停止轮播定时器
function stopSlideInterval() {
    clearInterval(slideInterval);
}

// 事件监听
prevBtn.addEventListener('click', function() {
    stopSlideInterval();
    prevSlide();
    startSlideInterval();
});

nextBtn.addEventListener('click', function() {
    stopSlideInterval();
    nextSlide();
    startSlideInterval();
});

// 点击指示器切换轮播图
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', function() {
        stopSlideInterval();
        showSlide(index);
        startSlideInterval();
    });
});

// 鼠标悬停在轮播图上时停止自动轮播
const carousel = document.querySelector('.carousel');
carousel.addEventListener('mouseenter', stopSlideInterval);
carousel.addEventListener('mouseleave', startSlideInterval);

// 移动端菜单
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    
    // 汉堡菜单图标动画
    const bars = document.querySelectorAll('.bar');
    bars[0].classList.toggle('rotate-45');
    bars[1].classList.toggle('opacity-0');
    bars[2].classList.toggle('-rotate-45');
});

// 滚动时元素淡入
const fadeElements = document.querySelectorAll('.intro-section, .quick-nav');

function checkFade() {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        // 元素进入视口一半时开始淡入
        if (elementTop < window.innerHeight * 0.8 && elementBottom > 0) {
            element.classList.add('fade-in');
        }
    });
}

window.addEventListener('scroll', checkFade);

// 刺绣涂色功能
function initColoringFeature() {
    const coloringCanvas = document.getElementById('coloringCanvas');
    if (!coloringCanvas) return;
    
    const coloringImage = coloringCanvas.querySelector('.coloring-image');
    const colorOptions = document.querySelectorAll('.color-option');
    const resetBtn = document.getElementById('resetColor');
    const saveBtn = document.getElementById('saveColor');
    const shareBtn = document.getElementById('shareColor');
    const brushSizeSlider = document.getElementById('brushSize');
    const brushSizeValue = document.getElementById('brushSizeValue');
    
    let currentColor = '#8C1C13';
    let currentBrushSize = 15;
    let isDrawing = false;
    
    // 为颜色选项添加点击事件
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            // 移除之前选中的颜色的active状态
            document.querySelector('.color-option.active')?.classList.remove('active');
            // 添加当前选中的颜色的active状态
            this.classList.add('active');
            // 获取当前选中的颜色
            currentColor = this.style.backgroundColor;
        });
    });
    
    // 初始化时选中第一个颜色
    if (colorOptions.length > 0) {
        colorOptions[0].classList.add('active');
        currentColor = colorOptions[0].style.backgroundColor;
    }
    
    // 画笔大小调整事件
    if (brushSizeSlider && brushSizeValue) {
        brushSizeSlider.addEventListener('input', function() {
            currentBrushSize = parseInt(this.value);
            brushSizeValue.textContent = currentBrushSize;
        });
    }
    
    // 创建Canvas元素用于涂色
    function createCanvasForColoring() {
        if (!coloringImage.complete) {
            // 如果图片尚未加载完成，等待加载完成后再创建Canvas
            coloringImage.addEventListener('load', createCanvasForColoring);
            return;
        }
        
        // 获取图片的自然尺寸
        const imgWidth = coloringImage.naturalWidth;
        const imgHeight = coloringImage.naturalHeight;
        
        // 设置Canvas的尺寸
        const canvas = document.createElement('canvas');
        canvas.width = imgWidth;
        canvas.height = imgHeight;
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.pointerEvents = 'auto';
        canvas.style.zIndex = '1';
        
        // 将Canvas添加到涂色区域
        coloringCanvas.appendChild(canvas);
        
        // 获取Canvas的2D上下文
        const ctx = canvas.getContext('2d');
        
        // 设置线条样式
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        // 在Canvas上绘制透明的图像（用于检测点击位置是否在图像上）
        ctx.drawImage(coloringImage, 0, 0);
        
        // 获取鼠标在Canvas上的坐标
        function getMousePos(e) {
            const rect = canvas.getBoundingClientRect();
            const scaleX = canvas.width / rect.width;
            const scaleY = canvas.height / rect.height;
            return {
                x: (e.clientX - rect.left) * scaleX,
                y: (e.clientY - rect.top) * scaleY
            };
        }
        
        // 鼠标按下事件
        canvas.addEventListener('mousedown', function(e) {
            isDrawing = true;
            const pos = getMousePos(e);
            draw(pos);
        });
        
        // 鼠标移动事件（拖动涂色）
        canvas.addEventListener('mousemove', function(e) {
            if (!isDrawing) return;
            const pos = getMousePos(e);
            draw(pos);
        });
        
        // 鼠标松开事件
        window.addEventListener('mouseup', function() {
            isDrawing = false;
            ctx.beginPath(); // 重置路径
        });
        
        // 鼠标离开Canvas事件
        canvas.addEventListener('mouseout', function() {
            isDrawing = false;
            ctx.beginPath(); // 重置路径
        });
        
        // 涂色函数
        function draw(pos) {
            const pixel = ctx.getImageData(pos.x, pos.y, 1, 1).data;
            if (pixel[3] > 0) { // 如果alpha通道值大于0，表示在图像上
                ctx.lineWidth = currentBrushSize;
                ctx.strokeStyle = currentColor;
                ctx.globalCompositeOperation = 'source-atop'; // 仅在图像上涂色
                ctx.lineTo(pos.x, pos.y);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, currentBrushSize / 2, 0, 2 * Math.PI);
                ctx.fill();
                ctx.beginPath();
                ctx.moveTo(pos.x, pos.y);
                ctx.globalCompositeOperation = 'source-over'; // 恢复默认的合成模式
            }
        }
        
        // 实现重置功能
        resetBtn.addEventListener('click', function() {
            if (confirm('确定要重置当前的涂色作品吗？这将清除所有已涂色的部分。')) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(coloringImage, 0, 0);
            }
        });
        
        // 实现保存功能
        saveBtn.addEventListener('click', function() {
            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = imgWidth;
            tempCanvas.height = imgHeight;
            const tempCtx = tempCanvas.getContext('2d');
            
            // 添加传统中国风背景
            tempCtx.fillStyle = '#f5f0e6';
            tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
            
            // 先绘制原始图像
            tempCtx.drawImage(coloringImage, 0, 0);
            // 再绘制涂色内容
            tempCtx.drawImage(canvas, 0, 0);
            
            // 添加水印
            tempCtx.font = '20px Microsoft YaHei';
            tempCtx.fillStyle = 'rgba(140, 28, 19, 0.5)';
            tempCtx.textAlign = 'center';
            tempCtx.fillText('中国刺绣文化', tempCanvas.width / 2, tempCanvas.height - 30);
            
            // 将Canvas转换为图片并下载
            const link = document.createElement('a');
            link.download = '我的刺绣作品.png';
            link.href = tempCanvas.toDataURL('image/png');
            link.click();
        });
        
        // 实现分享功能
        shareBtn.addEventListener('click', function() {
            // 创建带水印的临时Canvas
            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = imgWidth;
            tempCanvas.height = imgHeight;
            const tempCtx = tempCanvas.getContext('2d');
            
            // 添加传统中国风背景
            tempCtx.fillStyle = '#f5f0e6';
            tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
            
            // 先绘制原始图像
            tempCtx.drawImage(coloringImage, 0, 0);
            // 再绘制涂色内容
            tempCtx.drawImage(canvas, 0, 0);
            
            // 添加分享水印
            tempCtx.font = '20px Microsoft YaHei';
            tempCtx.fillStyle = 'rgba(140, 28, 19, 0.5)';
            tempCtx.textAlign = 'center';
            tempCtx.fillText('中国刺绣文化 - 我的创意作品', tempCanvas.width / 2, tempCanvas.height - 30);
            
            // 复制到剪贴板
            tempCanvas.toBlob(blob => {
                try {
                    navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).then(() => {
                        alert('您的作品已复制到剪贴板，可以粘贴分享给朋友了！');
                    }).catch(err => {
                        console.error('无法复制到剪贴板:', err);
                        alert('您的作品已准备好，点击确定后将打开图片预览。');
                        const imgWindow = window.open('', '_blank');
                        imgWindow.document.write('<img src="' + tempCanvas.toDataURL('image/png') + '" alt="我的刺绣作品" style="max-width: 100%; max-height: 100%;">');
                    });
                } catch (e) {
                    console.error('剪贴板API不可用:', e);
                    alert('您的作品已准备好，点击确定后将打开图片预览。');
                    const imgWindow = window.open('', '_blank');
                    imgWindow.document.write('<img src="' + tempCanvas.toDataURL('image/png') + '" alt="我的刺绣作品" style="max-width: 100%; max-height: 100%;">');
                }
            });
        });
    }
    
    // 初始化涂色功能
    if (coloringImage.complete) {
        createCanvasForColoring();
    } else {
        coloringImage.addEventListener('load', createCanvasForColoring);
    }
}

// 在DOM加载完成后初始化所有功能
document.addEventListener('DOMContentLoaded', function() {
    // 添加页面淡入效果
    document.body.classList.add('fade-in');
    
    // 初始化轮播图
    initCarousel();
    
    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // 如果移动菜单是打开的，则关闭它
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    const bars = document.querySelectorAll('.bar');
                    bars[0].classList.remove('rotate-45');
                    bars[1].classList.remove('opacity-0');
                    bars[2].classList.remove('-rotate-45');
                }
            }
        });
    });
    
    // 图片加载动画
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.classList.add('loading');
        
        img.addEventListener('load', function() {
            this.classList.remove('loading');
            this.classList.add('loaded');
        });
        
        // 如果图片已经加载完成
        if (img.complete) {
            img.classList.remove('loading');
            img.classList.add('loaded');
        }
    });
    
    // 初始化涂色功能
    initColoringFeature();
    
    // 初始化留言板功能
    const messageForm = document.getElementById('messageForm');
    const messageList = document.querySelector('.message-list');
    
    if (messageForm && messageList) {
        messageForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // 获取表单数据
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const messageContent = document.getElementById('message').value;
            
            // 验证表单数据
            if (!name || !email || !messageContent) {
                alert('请填写完整的留言信息！');
                return;
            }
            
            // 简单的邮箱格式验证
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('请输入有效的电子邮箱地址！');
                return;
            }
            
            // 获取当前时间并格式化
            const now = new Date();
            const year = now.getFullYear();
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const day = String(now.getDate()).padStart(2, '0');
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const formattedTime = `${year}-${month}-${day} ${hours}:${minutes}`;
            
            // 创建新留言元素
            const newMessage = document.createElement('div');
            newMessage.className = 'message-item';
            newMessage.innerHTML = `
                <div class="message-header">
                    <div class="message-author">${name}</div>
                    <div class="message-time">${formattedTime}</div>
                </div>
                <div class="message-content">
                    ${messageContent}
                </div>
            `;
            
            // 添加简单的动画效果
            newMessage.style.opacity = '0';
            newMessage.style.transform = 'translateY(20px)';
            newMessage.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            // 将新留言添加到最新留言区域的顶部（在"最新留言"标题的下方）
            const latestMessagesHeader = messageList.querySelector('h4');
            if (latestMessagesHeader) {
                // 在"最新留言"标题后面插入新留言
                messageList.insertBefore(newMessage, latestMessagesHeader.nextSibling);
            } else {
                // 如果没有找到标题，仍然添加到留言列表的顶部
                const firstMessage = messageList.querySelector('.message-item');
                if (firstMessage) {
                    messageList.insertBefore(newMessage, firstMessage);
                } else {
                    // 如果没有留言，直接添加
                    messageList.appendChild(newMessage);
                }
            }
            
            // 触发动画
            setTimeout(() => {
                newMessage.style.opacity = '1';
                newMessage.style.transform = 'translateY(0)';
            }, 10);
            
            // 清空表单
            messageForm.reset();
            
            // 显示提交成功提示
            alert('您的留言已成功提交！');
        });
    }
    
    // 触发初始淡入检查
    checkFade();
});