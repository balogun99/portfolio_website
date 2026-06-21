// ==================== PROJECT DATA ====================
const projects = [
    {
        title: "Healthcare Chatbot",
        image: "https://picsum.photos/id/201/1200/600",
        badge: "AI-Powered",
        badgeColor: "emerald",
        description: "Intelligent medical assistant that uses NLP and Machine Learning to analyze symptoms, provide preliminary diagnosis, and give health recommendations. This model predict the illness of a patient based on available diseases trained on the model.",
        technologies: ["Python", "Machine Learning", "Streamlit", "Hugging Face", "FAISS"],
        achievements: [
            "Reduced response time by 65%",
            "Achieved 91% user satisfaction",
            "Integrated multiple medical knowledge bases"
        ],
        github: "https://github.com/balogun99/ML_Healthcare-Chatbot",
        demo: "#"
    },
    {
        title: "CIFAR-10 (Face Mask) Image Classification",
        image: "https://picsum.photos/id/180/1200/600",
        badge: "Computer Vision",
        badgeColor: "violet",
        description: "High-performance Deep Convolutional Neural Network using ResNet architecture with transfer learning and advanced data augmentation.",
        technologies: ["Python", "Tensorflow", "CNN"],
        achievements: [
            "94.2% test accuracy",
            "FastAPI deployment on AWS",
            "Custom learning rate scheduler"
        ],
        github: "https://github.com",
        demo: "#"
    },
    
    {
        title: "Bank Marketing Predictive System",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "Predictive Analytics",
        badgeColor: "rose",
        description: "Machine learning solution to predict customer response to term deposit campaigns using ensemble methods and SHAP interpretability.",
        technologies: ["XGBoost", "SHAP", "Pandas", "Matplotlib", "Scikit-learn"],
        achievements: [
            "AUC Score: 0.91",
            "Reduced marketing costs by 32%",
            "Top 5 predictive features identified"
        ],
        github: "https://github.com/balogun99/bank_marketing_customer_deposit",
        demo: "#"
    },

    {
        title: "Kidney Disease API ML Web App",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "Predictive Analysis",
        badgeColor: "red",
        description: "Machine Learning Model and API for Kidney Disease",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/kidney_disease_api_web_app",
        demo: "#"
    },

    {
        title: "Kidney Disease Machine Learning Predictive System",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "Predictive Analysis",
        badgeColor: "red",
        description: "Machine Learning Model for predicting whether a patient has a Kidney Disease or not",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/Kidney-Disease-ML-Web-App",
        demo: "#"
    },

    {
        title: "Diabetes Prediction Machine Learning Predictive System",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "Predictive Analysis",
        badgeColor: "red",
        description: "Machine Learning Model for predicting whether a patient has a Diabetes Disease Disease or not",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/Diabetes-Prediction-ML-Web-App",
        demo: "#"
    },

    {
        title: "Customer Churn Machine Learning Predictive System",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "Predictive System",
        badgeColor: "red",
        description: "A ML project based on Telecommunications that a user inputs values, then predicts whether a customer is churned or not.",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/customer_churn_predictive_system",
        demo: "#"
    },

    {
        title: "Customer Segmentation for Marketing Strategy Predictive System",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "Predictive System",
        badgeColor: "red",
        description: "Machine Learning..............",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/Customer_Segmentation_ML",
        demo: "#"
    },

    {
        title: "Google Gemini AI Chatbot",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "AI",
        badgeColor: "blue",
        description: "Artificial Intelligence..............",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/Google-Generative-AI",
        demo: "#"
    },

    {
        title: "Machine Learning Multiple Diseases Predictive System",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "AI",
        badgeColor: "blue",
        description: "A Machine Learning Diseases Predictive Systems that consist of Diabetes Prediction, Heart Disease Prediction and Calorie Burn Prediction.",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/Public-Machine-Learning-Multiple-Predictive-Systems",
        demo: "#"
    },

    {
        title: "Spotify Churn Machine Learning Predictive System",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "AI",
        badgeColor: "blue",
        description: "This project demonstrates whether a Spotify User Customer is churned or not based on the spotify data.",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/spotify_churn_ml",
        demo: "#"
    },

    {
        title: "Fake News Detection using Machine Learning",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "AI",
        badgeColor: "blue",
        description: "______________________.",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/Fake-News-Detection-using-ML",
        demo: "#"
    },

    {
        title: "Machine Learning Diseases Predictive System",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "AI",
        badgeColor: "blue",
        description: "This is a full-fledged predictive systems that consists of calorie burn, diabetes, heart and kidney diseases using Machine Learning.",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/Diseases-Predictive-Systems",
        demo: "#"
    },

    {
        title: "Machine Learning Heart Disease Predictive System API using Flask",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "AI",
        badgeColor: "blue",
        description: "A Machine Learning Heart Disease model with API using Flask.",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/Heart-Disease-API-using-Flask",
        demo: "#"
    },

    {
        title: "End-to-End California Housing Machine Learning Predictive System",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "AI",
        badgeColor: "blue",
        description: "An end-to-end machine learning project with github CI/CD Pipeline.",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/California-Housing-End-to-End-Project",
        demo: "#"
    },

    {
        title: "End-to-End California Housing Machine Learning Predictive System",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "AI",
        badgeColor: "blue",
        description: "An end-to-end machine learning project with github CI/CD Pipeline.",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/California-Housing-End-to-End-Project",
        demo: "#"
    },

    {
        title: "Building Desktop Apps with Python PyQt5",
        image: "https://picsum.photos/id/251/1200/600",
        badge: "AI",
        badgeColor: "blue",
        description: "Building Python Desktop Apps using PyQt5 framework.",
        technologies: ["Python", "Scikit-learn", "FastAPI", "Uvicorn"],
        achievements: [
            "still on progress",
            "still on progress",
            "still on progress",
        ],
        github: "https://github.com/balogun99/Building-Apps-with-PyQt5-using-Python",
        demo: "#"
    },




    // {
    //     title: "Resume Screening System",
    //     image: "https://picsum.photos/id/64/1200/600",
    //     badge: "NLP",
    //     badgeColor: "sky",
    //     description: "AI-powered resume screening and candidate ranking system using BERT embeddings and semantic similarity.",
    //     technologies: ["BERT", "spaCy", "Streamlit", "TF-IDF", "Python"],
    //     achievements: [
    //         "85% ranking accuracy",
    //         "Processes resumes in under 2 seconds",
    //         "Bias mitigation techniques applied"
    //     ],
    //     github: "https://github.com",
    //     demo: "#"
    // }

    // {
    //     title: "Scholarship Recommendation System",
    //     image: "https://picsum.photos/id/237/1200/600",
    //     badge: "Recommendation",
    //     badgeColor: "amber",
    //     description: "Hybrid recommendation system combining collaborative filtering and content-based approaches to match students with suitable scholarships.",
    //     technologies: ["Python", "Scikit-learn", "Streamlit", "Pandas", "Surprise"],
    //     achievements: [
    //         "Improved match relevance by 47%",
    //         "Processed over 10,000 scholarships",
    //         "Beautiful interactive dashboard"
    //     ],
    //     github: "https://github.com",
    //     demo: "#"
    // },
];

// ==================== SLIDER + MODAL LOGIC ====================
let currentSlide = 0;
let autoPlayInterval = 3000;
let isAutoPlaying = true;

function renderProjects() {
    const slider = document.getElementById('projects-slider');
    slider.innerHTML = '';

    projects.forEach((project, index) => {
        const cardHTML = `
            <div onclick="showProjectModal(${index})" 
                 class="project-card group min-w-[380px] snap-center cursor-pointer bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden hover:border-blue-500 transition-all duration-500">
                <div class="relative h-56">
                    <img src="${project.image}" alt="${project.title}" 
                         class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    <div class="absolute top-4 right-4 bg-${project.badgeColor}-500 text-${project.badgeColor}-950 text-xs font-semibold px-4 py-1.5 rounded-2xl">
                        ${project.badge}
                    </div>
                </div>
                <div class="p-8">
                    <h3 class="text-2xl font-semibold mb-3">${project.title}</h3>
                    <p class="text-slate-400 line-clamp-3 mb-6">${project.description}</p>
                    <button class="text-blue-400 text-sm font-medium flex items-center gap-2 hover:text-blue-300">
                        View Details <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;
        slider.innerHTML += cardHTML;
    });
    renderDots();
}

function renderDots() {
    const container = document.getElementById('slider-dots');
    container.innerHTML = '';
    projects.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = `w-3 h-3 rounded-full transition-all ${i === currentSlide ? 'bg-blue-500 scale-125' : 'bg-slate-600 hover:bg-slate-400'}`;
        dot.onclick = () => goToSlide(i);
        container.appendChild(dot);
    });
}

function updateCurrentSlide() {
    const slider = document.getElementById('projects-slider');
    const cardWidth = 380 + 32;
    slider.scrollTo({ left: currentSlide * cardWidth, behavior: 'smooth' });
    renderDots();
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % projects.length;
    updateCurrentSlide();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + projects.length) % projects.length;
    updateCurrentSlide();
}

function goToSlide(index) {
    currentSlide = index;
    updateCurrentSlide();
}

// ==================== MODAL FUNCTIONS ====================
function showProjectModal(index) {
    const p = projects[index];
    if (!p) return;

    document.getElementById('modal-image').src = p.image;
    document.getElementById('modal-title').textContent = p.title;
    
    document.getElementById('modal-badge').innerHTML = 
        `<span class="bg-${p.badgeColor}-500 text-${p.badgeColor}-950 px-4 py-1 text-xs font-semibold rounded-2xl">${p.badge}</span>`;

    document.getElementById('modal-description').textContent = p.description;

    // Technologies
    const techDiv = document.getElementById('modal-tech');
    techDiv.innerHTML = p.technologies.map(t => 
        `<span class="text-xs px-4 py-2 bg-slate-800 rounded-2xl">${t}</span>`
    ).join('');

    // Achievements
    const achDiv = document.getElementById('modal-achievements');
    achDiv.innerHTML = p.achievements.map(a => 
        `<li class="flex items-start gap-3"><span class="text-emerald-400 mt-1">•</span> ${a}</li>`
    ).join('');

    document.getElementById('modal-github').href = p.github;
    document.getElementById('modal-demo').href = p.demo;

    const modal = document.getElementById('project-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// ==================== AUTO PLAY ====================
function startAutoPlay() {
    if (autoPlayInterval) clearInterval(autoPlayInterval);
    autoPlayInterval = setInterval(nextSlide, 4000);
    isAutoPlaying = true;
    document.getElementById('autoplay-btn').innerHTML = '⏸️';
}

function stopAutoPlay() {
    if (autoPlayInterval) clearInterval(autoPlayInterval);
    autoPlayInterval = null;
    isAutoPlaying = false;
    document.getElementById('autoplay-btn').innerHTML = '▶️';
}

function toggleAutoPlay() {
    isAutoPlaying ? stopAutoPlay() : startAutoPlay();
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    startAutoPlay();

    // Pause autoplay on hover
    const sliderSection = document.getElementById('projects-slider').parentElement.parentElement;
    sliderSection.addEventListener('mouseenter', stopAutoPlay);
    sliderSection.addEventListener('mouseleave', () => {
        if (isAutoPlaying) startAutoPlay();
    });

    // Close modal when clicking outside
    document.getElementById('project-modal').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape") closeModal();
        if (e.key === "ArrowRight") nextSlide();
        if (e.key === "ArrowLeft") prevSlide();
    });
});

// ends here