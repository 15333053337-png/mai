// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// 导航栏滚动效果
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(212, 175, 55, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(212, 175, 55, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// 滚动动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// 观察所有展区
document.querySelectorAll('.exhibition-zone').forEach(zone => {
    observer.observe(zone);
});

// 滚动触发动画 - 更精细的控制
const revealObserverOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            // 为不同的动画类型添加延迟
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
                entry.target.style.transitionDelay = '0s';
            }, delay);
        }
    });
}, revealObserverOptions);

// 观察所有需要滚动触发的元素
document.querySelectorAll('.scroll-reveal').forEach(element => {
    revealObserver.observe(element);
    // 为不同元素设置不同的延迟
    const index = Array.from(element.parentElement.children).indexOf(element);
    element.dataset.delay = index * 100;
});

// 知识详情数据
const knowledgeData = {
    'wheat-varieties': {
        title: '江苏小麦品种',
        content: `
            <h2>江苏小麦品种</h2>
            <p>江苏地区拥有丰富的小麦品种资源，经过长期的自然选择和人工培育，形成了多个具有地方特色的品种系列。</p>
            <h3>宁麦系列</h3>
            <p>宁麦系列是江苏省农业科学院选育的优质小麦品种，具有高产、抗病、适应性强的特点。主要包括宁麦13、宁麦14等品种，在江苏及周边地区广泛种植。</p>
            <h3>扬麦系列</h3>
            <p>扬麦系列由江苏里下河地区农业科学研究所选育，是江苏地区的主要小麦品种之一。扬麦系列品种具有早熟、抗倒伏、品质优良等特点，深受农民喜爱。</p>
            <h3>品种特点</h3>
            <p>江苏小麦品种普遍具有以下特点：适应性强，能够适应江苏地区的气候和土壤条件；产量稳定，具有良好的丰产性；品质优良，适合制作各种面食；抗病性好，能够抵抗常见的小麦病害。</p>
        `
    },
    'datong-site': {
        title: '盐城大同遗址',
        content: `
            <h2>盐城大同遗址</h2>
            <p>盐城大同铺遗址是江苏省重要的考古发现，为研究江苏地区早期麦作农业提供了珍贵的实物证据。</p>
            <h3>遗址概况</h3>
            <p>大同铺遗址位于江苏省盐城市，是一处西周至东周时期的古文化遗址。考古发掘中发现了大量麦作遗存，包括麦粒、麦秆等植物遗存，为研究江苏地区早期农业提供了重要证据。</p>
            <h3>历史意义</h3>
            <p>遗址的发现证明，早在西周至东周时期，麦类作物就已经传入江苏地区。这些遗存不仅证明了麦作在江苏的悠久历史，也揭示了早期农业文明的发展轨迹。</p>
            <h3>考古价值</h3>
            <p>大同铺遗址的麦作遗存为研究江苏地区农业起源、作物传播路径以及早期农业技术提供了重要资料，对于理解江苏农业文明的发展具有重要意义。</p>
        `
    },
    'poetry': {
        title: '诗文作品',
        content: `
            <h2>江苏麦类诗文作品</h2>
            <p>历代文人墨客以麦为题材，创作了大量优美的诗词歌赋，展现了麦作文化在文学中的深刻印记。</p>
            <h3>古代诗词</h3>
            <p>古代诗人常以麦田、麦收为题材，描绘田园风光和农事活动。如"麦浪翻风"、"麦穗金黄"等意象，成为诗词中的经典画面。</p>
            <h3>现代文学作品</h3>
            <p>现代作家也以麦作为背景，创作了许多反映农村生活、农业文明的文学作品，展现了麦作文化的时代内涵。</p>
            <h3>文化传承</h3>
            <p>这些诗文作品不仅是文学艺术的瑰宝，更是麦作文化传承的重要载体，通过文字记录和传播了麦作文化的深厚底蕴。</p>
        `
    },
    'literature': {
        title: '文献记载',
        content: `
            <h2>江苏麦类文献记载</h2>
            <p>江苏麦作文化在历史文献中有着丰富的记载，这些文献为我们了解麦作历史提供了珍贵资料。</p>
            <h3>《田家五行》</h3>
            <p>《田家五行》是明代重要的农书，详细记载了包括麦作在内的各种农事活动。书中关于"看天选时"的记载，反映了古代农民根据天象选择播种时机的智慧。</p>
            <h3>《便民图纂》</h3>
            <p>《便民图纂》是明代农书，其中详细记载了麦类的耕种技法，包括选种、播种、田间管理等各个环节，为研究传统麦作技术提供了重要参考。</p>
            <h3>《江苏省稻麦品种志》</h3>
            <p>《江苏省稻麦品种志》是现代重要的农业文献，系统记录了江苏地区稻麦品种的演变历程，是研究江苏麦作品种资源的重要资料。</p>
            <h3>其他文献</h3>
            <p>此外，《稻品》等古籍中也有关於麦类选种、留种的记载，这些文献共同构成了江苏麦作文化的文献宝库。</p>
        `
    },
    'jinshanbao': {
        title: '金善宝与小麦',
        content: `
            <h2>金善宝与小麦</h2>
            <p>金善宝（1895-1997）是中国著名的农学家、小麦育种专家，被誉为"中国小麦之父"，在小麦育种领域做出了卓越贡献。</p>
            <h3>学术成就</h3>
            <p>金善宝长期从事小麦育种研究，选育出多个优良小麦品种，为中国小麦生产做出了重要贡献。他的研究成果不仅提高了小麦产量，也改善了小麦品质。</p>
            <h3>江苏贡献</h3>
            <p>金善宝的研究工作对江苏地区的小麦育种产生了重要影响，为江苏小麦品种的改良和发展提供了科学指导。</p>
            <h3>学术传承</h3>
            <p>金善宝培养了大批农业科技人才，他的学术思想和研究方法至今仍对小麦育种工作具有重要指导意义。</p>
        `
    },
    'noodles': {
        title: '江苏面食',
        content: `
            <h2>江苏面食文化</h2>
            <p>江苏地区拥有丰富的面食文化，从传统制作工艺到现代创新美食，展现了麦作文化的饮食魅力。</p>
            <h3>传统面食</h3>
            <p>江苏传统面食种类繁多，包括面条、包子、饺子、馄饨等。这些面食不仅制作工艺精湛，而且口味独特，深受人们喜爱。</p>
            <h3>地方特色</h3>
            <p>不同地区形成了各具特色的面食文化，如苏南的细面、苏北的宽面等，体现了江苏面食文化的多样性。</p>
            <h3>现代创新</h3>
            <p>在传承传统工艺的基础上，江苏面食也在不断创新，结合现代烹饪技术和食材，开发出更多美味的面食产品。</p>
            <h3>文化价值</h3>
            <p>江苏面食不仅是日常饮食的重要组成部分，更是麦作文化在饮食领域的重要体现，承载着深厚的文化内涵。</p>
        `
    }
};

// 显示详情
function showDetail(topic) {
    const modal = document.getElementById('detailModal');
    const content = document.getElementById('detailContent');
    
    if (knowledgeData[topic]) {
        content.innerHTML = knowledgeData[topic].content;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// 关闭详情
function closeDetail() {
    const modal = document.getElementById('detailModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// 点击模态框外部关闭
window.onclick = function(event) {
    const modal = document.getElementById('detailModal');
    if (event.target == modal) {
        closeDetail();
    }
}

// 表单提交
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // 获取表单数据
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // 这里可以添加实际的提交逻辑
    alert('预约提交成功！我们会在24小时内与您联系确认预约信息。');
    
    // 重置表单
    this.reset();
});

// 轮播图功能
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator');
const totalSlides = slides.length;

function showSlide(index) {
    // 移除所有活动状态
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // 添加当前活动状态
    if (slides[index]) {
        slides[index].classList.add('active');
    }
    if (indicators[index]) {
        indicators[index].classList.add('active');
    }
}

function changeSlide(direction) {
    currentSlideIndex += direction;
    
    if (currentSlideIndex >= totalSlides) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = totalSlides - 1;
    }
    
    showSlide(currentSlideIndex);
}

function currentSlide(index) {
    currentSlideIndex = index - 1;
    showSlide(currentSlideIndex);
}

// 自动轮播
let autoSlideInterval = setInterval(() => {
    changeSlide(1);
}, 5000);

// 鼠标悬停时暂停自动轮播
const carouselContainer = document.querySelector('.carousel-container');
if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', () => {
        clearInterval(autoSlideInterval);
    });
    
    carouselContainer.addEventListener('mouseleave', () => {
        autoSlideInterval = setInterval(() => {
            changeSlide(1);
        }, 5000);
    });
}

// 初始化轮播
showSlide(0);

// 页面加载动画
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

