 document.addEventListener('DOMContentLoaded', function () {
            // 筛选功能
            const filterButtons = document.querySelectorAll('.filter-btn');
            const workItems = document.querySelectorAll('.work-item');

            filterButtons.forEach(button => {
                button.addEventListener('click', function () {
                    // 移除所有按钮的active类
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    // 给当前按钮添加active类
                    this.classList.add('active');

                    const filterValue = this.getAttribute('data-filter');

                    // 筛选作品
                    workItems.forEach(item => {
                        if (filterValue === 'all' || item.getAttribute('data-type') === filterValue) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    });
                });
            });

            // 大图模态框功能
            const modal = document.getElementById('workModal');
            const modalImage = document.getElementById('modalImage');
            const modalTitle = document.getElementById('modalTitle');
            const modalType = document.getElementById('modalType');
            const modalYear = document.getElementById('modalYear');
            const modalDescription = document.getElementById('modalDescription');
            const closeModal = document.querySelector('.close-modal');
            const modalPrev = document.querySelector('.modal-prev');
            const modalNext = document.querySelector('.modal-next');

            let currentWorkIndex = 0;
            let filteredWorks = Array.from(workItems);

            // 打开模态框
            workItems.forEach((item, index) => {
                item.addEventListener('click', function () {
                    currentWorkIndex = filteredWorks.findIndex(work => work === item);
                    openModal(item);
                });
            });

            // 筛选按钮点击时更新过滤后的作品列表
            filterButtons.forEach(button => {
                button.addEventListener('click', function () {
                    const filterValue = this.getAttribute('data-filter');

                    filteredWorks = Array.from(workItems).filter(item => {
                        return filterValue === 'all' || item.getAttribute('data-type') === filterValue;
                    });
                });
            });

            // 打开模态框函数
            function openModal(item) {
                const imgSrc = item.querySelector('.work-image').src;
                const title = item.querySelector('h3').textContent;
                const type = item.querySelector('.work-type').textContent;
                const year = item.querySelector('.work-year').textContent;
                const description = item.querySelector('p').textContent;

                modalImage.src = imgSrc;
                modalTitle.textContent = title;
                modalType.textContent = type;
                modalYear.textContent = year;
                modalDescription.textContent = description;

                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden'; // 禁止背景滚动
            }

            // 关闭模态框
            closeModal.addEventListener('click', function () {
                modal.style.display = 'none';
                document.body.style.overflow = ''; // 恢复背景滚动
            });

            // 点击模态框外部关闭
            modal.addEventListener('click', function (event) {
                if (event.target === modal) {
                    modal.style.display = 'none';
                    document.body.style.overflow = '';
                }
            });

            // 上一个作品
            modalPrev.addEventListener('click', function (event) {
                event.stopPropagation();
                currentWorkIndex = (currentWorkIndex - 1 + filteredWorks.length) % filteredWorks.length;
                openModal(filteredWorks[currentWorkIndex]);
            });

            // 下一个作品
            modalNext.addEventListener('click', function (event) {
                event.stopPropagation();
                currentWorkIndex = (currentWorkIndex + 1) % filteredWorks.length;
                openModal(filteredWorks[currentWorkIndex]);
            });

            // 键盘导航
            document.addEventListener('keydown', function (event) {
                if (modal.style.display === 'flex') {
                    if (event.key === 'Escape') {
                        modal.style.display = 'none';
                        document.body.style.overflow = '';
                    } else if (event.key === 'ArrowLeft') {
                        currentWorkIndex = (currentWorkIndex - 1 + filteredWorks.length) % filteredWorks.length;
                        openModal(filteredWorks[currentWorkIndex]);
                    } else if (event.key === 'ArrowRight') {
                        currentWorkIndex = (currentWorkIndex + 1) % filteredWorks.length;
                        openModal(filteredWorks[currentWorkIndex]);
                    }
                }
            });
        });