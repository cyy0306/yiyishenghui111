
// 1. 移动端导航栏交互逻辑（修复小屏点击不开问题）
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    // 汉堡按钮点击切换菜单
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });

        // 点击菜单外区域关闭菜单
        document.addEventListener('click', function(e) {
            const isClickInsideMenu = navLinks.contains(e.target);
            const isClickOnBtn = mobileMenuBtn.contains(e.target);
            if (!isClickInsideMenu && !isClickOnBtn) {
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        });

        // 移动端点击菜单项后自动关闭菜单
        const navAnchor = document.querySelectorAll('.nav-links a');
        navAnchor.forEach(link => {
            link.addEventListener('click', function(e) {
                if (this.classList.contains('active')) {
                    e.preventDefault();
                }
                if (window.innerWidth <= 768) {
                    navLinks.classList.remove('active');
                    mobileMenuBtn.classList.remove('active');
                }
            });
        });
    }

    // 2. ECharts图表初始化逻辑（保留原有，无需修改）
    const mainChart = echarts.init(document.getElementById('mainChart'));
    
    function getChartOption() {
        const containerWidth = document.getElementById('mainChart').offsetWidth;
        const isSmallScreen = containerWidth < 768;

        return {
            title: {
                text: '非遗内容类型分布',
                left: 'center',
                textStyle: {
                    color: '#8C1C13',
                    fontSize: isSmallScreen ? 14 : 16 
                },
                top: isSmallScreen ? 10 : 10
            },
            tooltip: {
                trigger: 'item',
                textStyle: {
                    fontSize: 12
                }
            },
            legend: {
                top: isSmallScreen ? 'bottom' : 30, 
                left: 'center', 
                orient: isSmallScreen ? 'horizontal' : 'horizontal', 
                textStyle: {
                    color: '#666',
                    fontSize: isSmallScreen ? 12 : 14 
                },
                padding: [0, 0, 10, 0], 
                itemGap: isSmallScreen ? 8 : 15 
            },
            series: [{
                name: '类型占比',
                type: 'pie',
                radius: isSmallScreen ? ['30%', '60%'] : ['40%', '70%'],
                avoidLabelOverlap: true,
                label: {
                    show: false
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: isSmallScreen ? 12 : 14,
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: false
                },
                color: ['#8C1C13', '#D4AF37', '#8B4513', '#CD853F', '#DEB887'],
                data: [{
                        value: 45,
                        name: '手工艺'
                    },
                    {
                        value: 25,
                        name: '表演艺术'
                    },
                    {
                        value: 15,
                        name: '节庆习俗'
                    },
                    {
                        value: 10,
                        name: '传统饮食'
                    },
                    {
                        value: 5,
                        name: '其他'
                    }
                ]
            }]
        };
    }

    // 初始渲染图表
    mainChart.setOption(getChartOption());

    // 窗口大小变化时重绘图表
    window.addEventListener('resize', () => {
        mainChart.resize();
        mainChart.setOption(getChartOption()); 
    });
});
