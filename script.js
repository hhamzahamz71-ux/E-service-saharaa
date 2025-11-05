//  page script.js
const enhancedSampleData = {
    users: [
        {
            id: 1,
            firstName: "Ahmed",
            lastName: "Benali",
            email: "ahmed@example.com",
            phone: "+212 600 111 222",
            description: "Plombier expérimenté avec 10 ans d'expérience dans la région du Sahara.",
            location: "Merzouga",
            rating: 4.8,
            image: "https://randomuser.me/api/portraits/men/32.jpg",
            role: "user"
        },
        {
            id: 2,
            firstName: "Fatima",
            lastName: "Zahra",
            email: "fatima@example.com",
            phone: "+212 600 333 444",
            description: "Artisane locale spécialisée dans l'artisanat traditionnel du Sahara.",
            location: "Zagora",
            rating: 4.6,
            image: "https://randomuser.me/api/portraits/women/44.jpg",
            role: "user"
        },
        {
            id: 3,
            firstName: "Mohamed",
            lastName: "El Amrani",
            email: "mohamed@example.com",
            phone: "+212 600 555 666",
            description: "Entrepreneur en construction expert en architecture désertique.",
            location: "Erfoud",
            rating: 4.9,
            image: "https://randomuser.me/api/portraits/men/22.jpg",
            role: "user"
        },
        {
            id: 4,
            firstName: "Admin",
            lastName: "Sahara",
            email: "admin@eservice.com",
            phone: "+212 600 000 000",
            description: "Administrateur de la plateforme E-Service Sahara",
            location: "Merzouga",
            rating: 5.0,
            image: "https://randomuser.me/api/portraits/men/75.jpg",
            role: "admin"
        }
    ],
    services: [
        {
            id: 1,
            userId: 1,
            title: "Réparation de Plomberie ",
            description: "Service de plomberie rapide et efficace pour toutes vos réparations. Fuites, éviers, toilettes, etc. Intervention sous 2 heures.",
            price: 200,
            location: "Merzouga",
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Plomberie"
        },
        {
            id: 2,
            userId: 2,
            title: "Installation Électrique Sécurisée",
            description: "Électricien professionnel pour installations et réparations électriques. Conformité aux normes, dépannage rapide.",
            price: 300,
            location: "Zagora",
            rating: 4.6,
            image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Électricité"
        },
        {
            id: 3,
            userId: 3,
            title: "Menuiserie sur Mesure",
            description: "Création de meubles et éléments en bois sur mesure. Portes, fenêtres, placards, mobilier traditionnel saharien.",
            price: 500,
            location: "Erfoud",
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Menuiserie"
        },
        {
            id: 4,
            userId: 1,
            title: "Service de Ménage Professionnel",
            description: "Nettoyage complet de votre maison ou bureau. Matériel professionnel, produits écologiques, résultat garanti.",
            price: 150,
            location: "Merzouga",
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Ménage"
        },
        {
            id: 5,
            userId: 2,
            title: "Jardinage et Entretien d'Oasis",
            description: "Entretien de jardins et palmeraies. Taille, irrigation, soins des plantes du désert, création d'espaces verts.",
            price: 180,
            location: "Zagora",
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Jardinage"
        },
        {
            id: 6,
            userId: 3,
            title: "Guide Touristique Sahara",
            description: "Expérience authentique du désert avec guide local. Randonnées, nuits sous les étoiles, culture bédouine.",
            price: 400,
            location: "Erfoud",
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Tourisme"
        },
        {
            id: 7,
            userId: 3,
            title: "Guide Touristique Sahara",
            description: "Expérience authentique du désert avec guide local. Randonnées, nuits sous les étoiles, culture bédouine.",
            price: 400,
            location: "Erfoud",
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Tourisme"
        },
        {
            id: 8,
            userId: 3,
            title: "Guide Touristique Sahara",
            description: "Expérience authentique du désert avec guide local. Randonnées, nuits sous les étoiles, culture bédouine.",
            price: 400,
            location: "Erfoud",
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Tourisme"
        },
        {
            id: 9,
            userId: 3,
            title: "Guide Touristique Sahara",
            description: "Expérience authentique du désert avec guide local. Randonnées, nuits sous les étoiles, culture bédouine.",
            price: 400,
            location: "Erfoud",
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Tourisme"
        }
    ],
    products: [
        {
            id: 1,
            userId: 2,
            title: "Miel Naturel du Sahara",
            description: "Miel 100% naturel récolté dans les oasis du Sahara. Goût unique, propriétés médicinales, production limitée.",
            price: 120,
            location: "Zagora",
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Miel Naturel"
        },
        {
            id: 2,
            userId: 1,
            title: "Lait de Chèvre Frais",
            description: "Lait de chèvre frais quotidiennement. Élevage traditionnel, sans additifs, riche en nutriments.",
            price: 25,
            location: "Merzouga",
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1546554137-f86b9593a222?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Lait Naturel"
        },
        {
            id: 3,
            userId: 3,
            title: "Dattes Medjool Premium",
            description: "Dattes Medjool de qualité premium. Récolte manuelle, calibre sélectionné, goût caramélisé exceptionnel.",
            price: 80,
            location: "Erfoud",
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1597871040916-4c8d47bb4e8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Dattes"
        },
        {
            id: 4,
            userId: 2,
            title: "Tapis Berber Main",
            description: "Tapis berbère tissé main. Laine naturelle, motifs traditionnels, pièce unique d'artisanat local.",
            price: 1200,
            location: "Zagora",
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1584305574647-469dc0c4c367?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Tapis"
        },
        {
            id: 5,
            userId: 1,
            title: "Huile d'Argan Biologique",
            description: "Huile d'argan 100% pure et biologique. Pressée à froid, propriétés cosmétiques et culinaires.",
            price: 200,
            location: "Merzouga",
            rating: 4.6,
            image: "https://images.unsplash.com/photo-1611854778586-ea37231e4474?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Huile d'Argan"
        },
        {
            id: 6,
            userId: 3,
            title: "Épices du Sahara",
            description: "Mélange d'épices traditionnelles du Sahara. Safran, cumin, paprika, préparation maison authentique.",
            price: 45,
            location: "Erfoud",
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Épices"
        }
    ],
    jobs: [
        {
            id: 1,
            userId: 1,
            title: "Assistant Plombier",
            description: "Recherche assistant plombier pour travaux de maintenance et installation. Formation fournie, permis requis.",
            price: 120,
            location: "Merzouga",
            peopleNeeded: 2,
            tasks: ["Assistance aux installations", "Maintenance préventive", "Service client"],
            category: "Plomberie"
        },
        {
            id: 2,
            userId: 3,
            title: "Ouvrier en Construction",
            description: "Ouvrier pour chantiers de construction dans le désert. Expérience appréciée mais formation possible.",
            price: 150,
            location: "Erfoud",
            peopleNeeded: 5,
            tasks: ["Travaux de maçonnerie", "Préparation des matériaux", "Nettoyage de chantier"],
            category: "Construction"
        },
        {
            id: 3,
            userId: 2,
            title: "Vendeur Produits Locaux",
            description: "Vendeur pour boutique de produits du terroir. Connaissance des produits locaux nécessaire.",
            price: 100,
            location: "Zagora",
            peopleNeeded: 3,
            tasks: ["Accueil clients", "Gestion stock", "Vente produits"],
            category: "Commerce"
        },
        {
            id: 4,
            userId: 1,
            title: "Guide Touristique",
            description: "Guide francophone/anglophone pour tours du désert. Connaissance région et culture bédouine requise.",
            price: 200,
            location: "Merzouga",
            peopleNeeded: 2,
            tasks: ["Accompagnement touristes", "Animation culturelle", "Logistique tours"],
            category: "Tourisme"
        }
    ]
};

// Initialize user data if not exists
function initializeUserData() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify(enhancedSampleData.users));
    }
    if (!localStorage.getItem('services')) {
        localStorage.setItem('services', JSON.stringify(enhancedSampleData.services));
    }
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify(enhancedSampleData.products));
    }
    if (!localStorage.getItem('jobs')) {
        localStorage.setItem('jobs', JSON.stringify(enhancedSampleData.jobs));
    }
    if (!localStorage.getItem('userServices')) {
        localStorage.setItem('userServices', JSON.stringify([]));
    }
    if (!localStorage.getItem('userProducts')) {
        localStorage.setItem('userProducts', JSON.stringify([]));
    }
    if (!localStorage.getItem('userJobs')) {
        localStorage.setItem('userJobs', JSON.stringify([]));
    }
    if (!localStorage.getItem('payments')) {
        localStorage.setItem('payments', JSON.stringify([]));
    }
}

// DOM Elements
const userMenu = document.getElementById('user-menu');
const authLink = document.getElementById('auth-link');
const adminLink = document.getElementById('admin-link');
const dashboard = document.getElementById('dashboard');
const userName = document.getElementById('user-name');
const userAvatar = document.getElementById('user-avatar');
const servicesGrid = document.getElementById('services-grid');
const productsGrid = document.getElementById('products-grid');
const jobsGrid = document.getElementById('jobs-grid');
const myServicesGrid = document.getElementById('my-services-grid');
const myProductsGrid = document.getElementById('my-products-grid');
const myJobsGrid = document.getElementById('my-jobs-grid');
const servicesCount = document.getElementById('services-count');
const productsCount = document.getElementById('products-count');
const jobsCount = document.getElementById('jobs-count');
const ratingAvg = document.getElementById('rating-avg');

// Modals
const serviceModal = document.getElementById('serviceModal');
const productModal = document.getElementById('productModal');
const jobModal = document.getElementById('jobModal');
const paymentModal = document.getElementById('paymentModal');
const profileModal = document.getElementById('profileModal');

// Buttons
const addServiceBtn = document.getElementById('add-service-btn');
const addProductBtn = document.getElementById('add-product-btn');
const addJobBtn = document.getElementById('add-job-btn');
const dashboardLink = document.getElementById('dashboard-link');
const profileLink = document.getElementById('profile-link');
const logoutLink = document.getElementById('logout-link');

// Check if user is logged in
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    if (isLoggedIn && currentUser) {
        // User is logged in
        authLink.style.display = 'none';
        userMenu.style.display = 'flex';
        dashboard.style.display = 'block';
        userName.textContent = `${currentUser.firstName} ${currentUser.lastName}`;
        userAvatar.src = currentUser.image;
        
        // Show admin link if user is admin
        if (currentUser.role === 'admin') {
            adminLink.style.display = 'block';
        }
        
        // Load user's data
        loadUserData();
    } else {
        // User is not logged in
        authLink.style.display = 'block';
        userMenu.style.display = 'none';
        dashboard.style.display = 'none';
        adminLink.style.display = 'none';
    }
}
// Ajouter ces fonctions au début de votre script.js

// Fonctions pour gérer les détails
function viewServiceDetails(serviceId) {
    window.location.href = `details.html?type=service&id=${serviceId}`;
}

function viewProductDetails(productId) {
    window.location.href = `details.html?type=product&id=${productId}`;
}

function viewJobDetails(jobId) {
    window.location.href = `details.html?type=job&id=${jobId}`;
}

function viewProviderProfile(userId) {
    window.location.href = `details.html?type=profile&id=${userId}`;
}

// Remplacer les fonctions existantes dans script.js
// Remplacez la fonction viewService existante par :
function viewService(serviceId) {
    viewServiceDetails(serviceId);
}

// Remplacez la fonction contactProvider existante par :
function contactProvider(userId) {
    viewProviderProfile(userId);
}

// Remplacez la fonction buyProduct existante par :
function buyProduct(productId) {
    viewProductDetails(productId);
}

// Remplacez la fonction contactSeller existante par :
function contactSeller(userId) {
    viewProviderProfile(userId);
}

// Remplacez la fonction applyForJob existante par :
function applyForJob(jobId) {
    viewJobDetails(jobId);
}

// Remplacez la fonction contactEmployer existante par :
function contactEmployer(userId) {
    viewProviderProfile(userId);
}

// Dans la fonction renderServices, remplacez les boutons pour utiliser les nouvelles fonctions :
// Dans la partie qui génère les cartes de services, remplacez :
// <button class="btn btn-primary" onclick="viewService(${service.id})">Voir Détails</button>
// par :
// <button class="btn btn-primary" onclick="viewServiceDetails(${service.id})">Voir Détails</button>

// Et remplacez :
// <button class="btn btn-secondary" onclick="contactProvider(${service.userId})">Contacter</button>
// par :
// <button class="btn btn-secondary" onclick="viewProviderProfile(${service.userId})">Contacter</button>

// Faites de même pour renderProducts et renderJobs
// Load user's services, products, and jobs
function loadUserData() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const userServices = JSON.parse(localStorage.getItem('userServices') || '[]');
    const userProducts = JSON.parse(localStorage.getItem('userProducts') || '[]');
    const userJobs = JSON.parse(localStorage.getItem('userJobs') || '[]');
    
    // Filter user's items
    const myServices = userServices.filter(service => service.userId === currentUser.id);
    const myProducts = userProducts.filter(product => product.userId === currentUser.id);
    const myJobs = userJobs.filter(job => job.userId === currentUser.id);
    
    // Update counts
    servicesCount.textContent = myServices.length;
    productsCount.textContent = myProducts.length;
    jobsCount.textContent = myJobs.length;
    
    // Calculate average rating
    const allRatings = [
        ...myServices.map(s => s.rating || 0),
        ...myProducts.map(p => p.rating || 0)
    ];
    const avgRating = allRatings.length > 0 
        ? (allRatings.reduce((a, b) => a + b, 0) / allRatings.length).toFixed(1)
        : '0.0';
    ratingAvg.textContent = avgRating;
    
    // Render user's items
    renderUserServices(myServices);
    renderUserProducts(myProducts);
    renderUserJobs(myJobs);
}

// Generate rating stars
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Render services
function renderServices() {
    const services = JSON.parse(localStorage.getItem('services') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    servicesGrid.innerHTML = '';
    
    if (services.length === 0) {
        servicesGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-concierge-bell"></i>
                <h3>Aucun Service Disponible</h3>
                <p>Soyez le premier à ajouter un service dans la région du Sahara!</p>
            </div>
        `;
        return;
    }
    
    services.forEach(service => {
        const user = users.find(u => u.id === service.userId);
        const serviceCard = document.createElement('div');
        serviceCard.className = 'card';
        serviceCard.innerHTML = `
            <img src="${service.image}" alt="${service.title}" class="card-img">
            <div class="card-content">
                <h3 class="card-title">${service.title}</h3>
                <p class="card-description">${service.description}</p>
                <div class="card-meta">
                    <span class="card-price">${service.price} MAD</span>
                    <span class="card-rating">${generateStars(service.rating)}</span>
                </div>
                <div class="card-location">
                    <i class="fas fa-map-marker-alt"></i> ${service.location} • ${service.category}
                </div>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="viewService(${service.id})">Voir Détails</button>
                    <button class="btn btn-secondary" onclick="contactProvider(${service.userId})">Contacter</button>
                </div>
            </div>
        `;
        servicesGrid.appendChild(serviceCard);
    });
}

// Render user's services
function renderUserServices(services) {
    myServicesGrid.innerHTML = '';
    
    if (services.length === 0) {
        myServicesGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-concierge-bell"></i>
                <h3>Aucun Service Ajouté</h3>
                <p>Commencez par ajouter votre premier service!</p>
                <button class="btn btn-primary" onclick="openServiceModal()">Ajouter un Service</button>
            </div>
        `;
        return;
    }
    
    services.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'card';
        serviceCard.innerHTML = `
            <img src="${service.image}" alt="${service.title}" class="card-img">
            <div class="card-content">
                <h3 class="card-title">${service.title}</h3>
                <p class="card-description">${service.description}</p>
                <div class="card-meta">
                    <span class="card-price">${service.price} MAD</span>
                    <span class="card-rating">${generateStars(service.rating)}</span>
                </div>
                <div class="card-location">
                    <i class="fas fa-map-marker-alt"></i> ${service.location} • ${service.category}
                </div>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="editService(${service.id})">Modifier</button>
                    <button class="btn btn-danger" onclick="deleteService(${service.id})">Supprimer</button>
                </div>
            </div>
        `;
        myServicesGrid.appendChild(serviceCard);
    });
}

// Render products
function renderProducts() {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    productsGrid.innerHTML = '';
    
    if (products.length === 0) {
        productsGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-bag"></i>
                <h3>Aucun Produit Disponible</h3>
                <p>Soyez le premier à ajouter un produit du Sahara!</p>
            </div>
        `;
        return;
    }
    
    products.forEach(product => {
        const user = users.find(u => u.id === product.userId);
        const productCard = document.createElement('div');
        productCard.className = 'card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="card-img">
            <div class="card-content">
                <h3 class="card-title">${product.title}</h3>
                <p class="card-description">${product.description}</p>
                <div class="card-meta">
                    <span class="card-price">${product.price} MAD</span>
                    <span class="card-rating">${generateStars(product.rating)}</span>
                </div>
                <div class="card-location">
                    <i class="fas fa-map-marker-alt"></i> ${product.location} • ${product.category}
                </div>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="buyProduct(${product.id})">Acheter Maintenant</button>
                    <button class="btn btn-secondary" onclick="contactSeller(${product.userId})">Contacter Vendeur</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Render user's products
function renderUserProducts(products) {
    myProductsGrid.innerHTML = '';
    
    if (products.length === 0) {
        myProductsGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-bag"></i>
                <h3>Aucun Produit Ajouté</h3>
                <p>Commencez par ajouter votre premier produit!</p>
                <button class="btn btn-primary" onclick="openProductModal()">Ajouter un Produit</button>
            </div>
        `;
        return;
    }
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="card-img">
            <div class="card-content">
                <h3 class="card-title">${product.title}</h3>
                <p class="card-description">${product.description}</p>
                <div class="card-meta">
                    <span class="card-price">${product.price} MAD</span>
                    <span class="card-rating">${generateStars(product.rating)}</span>
                </div>
                <div class="card-location">
                    <i class="fas fa-map-marker-alt"></i> ${product.location} • ${product.category}
                </div>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="editProduct(${product.id})">Modifier</button>
                    <button class="btn btn-danger" onclick="deleteProduct(${product.id})">Supprimer</button>
                </div>
            </div>
        `;
        myProductsGrid.appendChild(productCard);
    });
}

// Render jobs
function renderJobs() {
    const jobs = JSON.parse(localStorage.getItem('jobs') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    jobsGrid.innerHTML = '';
    
    if (jobs.length === 0) {
        jobsGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-briefcase"></i>
                <h3>Aucune Offre d'Emploi</h3>
                <p>Soyez le premier à poster une offre dans la région du Sahara!</p>
            </div>
        `;
        return;
    }
    
    jobs.forEach(job => {
        const user = users.find(u => u.id === job.userId);
        const jobCard = document.createElement('div');
        jobCard.className = 'card';
        jobCard.innerHTML = `
            <div class="card-content">
                <h3 class="card-title">${job.title}</h3>
                <p class="card-description">${job.description}</p>
                <div class="card-meta">
                    <span class="card-price">${job.price} MAD/jour</span>
                    <span>Personnes requises: ${job.peopleNeeded}</span>
                </div>
                <div class="card-location">
                    <i class="fas fa-map-marker-alt"></i> ${job.location} • ${job.category}
                </div>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="applyForJob(${job.id})">Postuler Maintenant</button>
                    <button class="btn btn-secondary" onclick="contactEmployer(${job.userId})">Contacter Employeur</button>
                </div>
            </div>
        `;
        jobsGrid.appendChild(jobCard);
    });
}

// Render user's jobs
function renderUserJobs(jobs) {
    myJobsGrid.innerHTML = '';
    
    if (jobs.length === 0) {
        myJobsGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-briefcase"></i>
                <h3>Aucune Offre d'Emploi</h3>
                <p>Commencez par poster votre première offre!</p>
                <button class="btn btn-primary" onclick="openJobModal()">Poster une Offre</button>
            </div>
        `;
        return;
    }
    
    jobs.forEach(job => {
        const jobCard = document.createElement('div');
        jobCard.className = 'card';
        jobCard.innerHTML = `
            <div class="card-content">
                <h3 class="card-title">${job.title}</h3>
                <p class="card-description">${job.description}</p>
                <div class="card-meta">
                    <span class="card-price">${job.price} MAD/jour</span>
                    <span>Personnes requises: ${job.peopleNeeded}</span>
                </div>
                <div class="card-location">
                    <i class="fas fa-map-marker-alt"></i> ${job.location} • ${job.category}
                </div>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="editJob(${job.id})">Modifier</button>
                    <button class="btn btn-danger" onclick="deleteJob(${job.id})">Supprimer</button>
                </div>
            </div>
        `;
        myJobsGrid.appendChild(jobCard);
    });
}

// Open service modal
function openServiceModal(serviceId = null) {
    const serviceForm = document.getElementById('serviceForm');
    const modalTitle = document.getElementById('service-modal-title');
    
    if (serviceId) {
        // Edit mode
        modalTitle.textContent = 'Modifier le Service';
        const services = JSON.parse(localStorage.getItem('userServices') || '[]');
        const service = services.find(s => s.id === serviceId);
        
        if (service) {
            document.getElementById('service-id').value = service.id;
            document.getElementById('service-title').value = service.title;
            document.getElementById('service-description').value = service.description;
            document.getElementById('service-price').value = service.price;
            document.getElementById('service-category-modal').value = service.category;
            document.getElementById('service-location-modal').value = service.location;
            document.getElementById('service-image').value = service.image;
        }
    } else {
        // Add mode
        modalTitle.textContent = 'Ajouter un Nouveau Service';
        serviceForm.reset();
        document.getElementById('service-id').value = '';
    }
    
    serviceModal.style.display = 'flex';
}

// Open product modal
function openProductModal(productId = null) {
    const productForm = document.getElementById('productForm');
    const modalTitle = document.getElementById('product-modal-title');
    
    if (productId) {
        // Edit mode
        modalTitle.textContent = 'Modifier le Produit';
        const products = JSON.parse(localStorage.getItem('userProducts') || '[]');
        const product = products.find(p => p.id === productId);
        
        if (product) {
            document.getElementById('product-id').value = product.id;
            document.getElementById('product-title').value = product.title;
            document.getElementById('product-description').value = product.description;
            document.getElementById('product-price').value = product.price;
            document.getElementById('product-category-modal').value = product.category;
            document.getElementById('product-location-modal').value = product.location;
            document.getElementById('product-image').value = product.image;
        }
    } else {
        // Add mode
        modalTitle.textContent = 'Ajouter un Nouveau Produit';
        productForm.reset();
        document.getElementById('product-id').value = '';
    }
    
    productModal.style.display = 'flex';
}

// Open job modal
function openJobModal(jobId = null) {
    const jobForm = document.getElementById('jobForm');
    const modalTitle = document.getElementById('job-modal-title');
    
    if (jobId) {
        // Edit mode
        modalTitle.textContent = 'Modifier l\'Offre d\'Emploi';
        const jobs = JSON.parse(localStorage.getItem('userJobs') || '[]');
        const job = jobs.find(j => j.id === jobId);
        
        if (job) {
            document.getElementById('job-id').value = job.id;
            document.getElementById('job-title').value = job.title;
            document.getElementById('job-description').value = job.description;
            document.getElementById('job-price').value = job.price;
            document.getElementById('job-people').value = job.peopleNeeded;
            document.getElementById('job-tasks').value = job.tasks.join(', ');
            document.getElementById('job-category-modal').value = job.category;
            document.getElementById('job-location-modal').value = job.location;
        }
    } else {
        // Add mode
        modalTitle.textContent = 'Poster une Offre d\'Emploi';
        jobForm.reset();
        document.getElementById('job-id').value = '';
    }
    
    jobModal.style.display = 'flex';
}

// Open profile modal
function openProfileModal() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    document.getElementById('profile-first-name').value = currentUser.firstName || '';
    document.getElementById('profile-last-name').value = currentUser.lastName || '';
    document.getElementById('profile-email').value = currentUser.email || '';
    document.getElementById('profile-phone').value = currentUser.phone || '';
    document.getElementById('profile-description').value = currentUser.description || '';
    document.getElementById('profile-location').value = currentUser.location || '';
    document.getElementById('profile-image').value = currentUser.image || '';
    
    profileModal.style.display = 'flex';
}

// Save service
function saveService(event) {
    event.preventDefault();
    
    const serviceId = document.getElementById('service-id').value;
    const title = document.getElementById('service-title').value;
    const description = document.getElementById('service-description').value;
    const price = parseInt(document.getElementById('service-price').value);
    const category = document.getElementById('service-category-modal').value;
    const location = document.getElementById('service-location-modal').value;
    const image = document.getElementById('service-image').value || 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const userServices = JSON.parse(localStorage.getItem('userServices') || '[]');
    
    if (serviceId) {
        // Update existing service
        const index = userServices.findIndex(s => s.id === parseInt(serviceId));
        if (index !== -1) {
            userServices[index] = {
                ...userServices[index],
                title,
                description,
                price,
                category,
                location,
                image
            };
        }
    } else {
        // Add new service
        const newService = {
            id: Date.now(),
            userId: currentUser.id,
            title,
            description,
            price,
            category,
            location,
            image,
            rating: 0
        };
        userServices.push(newService);
        
        // Also add to public services
        const publicServices = JSON.parse(localStorage.getItem('services') || '[]');
        publicServices.push(newService);
        localStorage.setItem('services', JSON.stringify(publicServices));
    }
    
    localStorage.setItem('userServices', JSON.stringify(userServices));
    serviceModal.style.display = 'none';
    loadUserData();
    renderServices();
    
    // Show payment modal for new services
    if (!serviceId) {
        showPaymentModal('service', title, price);
    }
}

// Save product
function saveProduct(event) {
    event.preventDefault();
    
    const productId = document.getElementById('product-id').value;
    const title = document.getElementById('product-title').value;
    const description = document.getElementById('product-description').value;
    const price = parseInt(document.getElementById('product-price').value);
    const category = document.getElementById('product-category-modal').value;
    const location = document.getElementById('product-location-modal').value;
    const image = document.getElementById('product-image').value || 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const userProducts = JSON.parse(localStorage.getItem('userProducts') || '[]');
    
    if (productId) {
        // Update existing product
        const index = userProducts.findIndex(p => p.id === parseInt(productId));
        if (index !== -1) {
            userProducts[index] = {
                ...userProducts[index],
                title,
                description,
                price,
                category,
                location,
                image
            };
        }
    } else {
        // Add new product
        const newProduct = {
            id: Date.now(),
            userId: currentUser.id,
            title,
            description,
            price,
            category,
            location,
            image,
            rating: 0
        };
        userProducts.push(newProduct);
        
        // Also add to public products
        const publicProducts = JSON.parse(localStorage.getItem('products') || '[]');
        publicProducts.push(newProduct);
        localStorage.setItem('products', JSON.stringify(publicProducts));
    }
    
    localStorage.setItem('userProducts', JSON.stringify(userProducts));
    productModal.style.display = 'none';
    loadUserData();
    renderProducts();
    
    // Show payment modal for new products
    if (!productId) {
        showPaymentModal('product', title, price);
    }
}

// Save job
function saveJob(event) {
    event.preventDefault();
    
    const jobId = document.getElementById('job-id').value;
    const title = document.getElementById('job-title').value;
    const description = document.getElementById('job-description').value;
    const price = parseInt(document.getElementById('job-price').value);
    const peopleNeeded = parseInt(document.getElementById('job-people').value);
    const tasks = document.getElementById('job-tasks').value.split(',').map(task => task.trim());
    const category = document.getElementById('job-category-modal').value;
    const location = document.getElementById('job-location-modal').value;
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const userJobs = JSON.parse(localStorage.getItem('userJobs') || '[]');
    
    if (jobId) {
        // Update existing job
        const index = userJobs.findIndex(j => j.id === parseInt(jobId));
        if (index !== -1) {
            userJobs[index] = {
                ...userJobs[index],
                title,
                description,
                price,
                peopleNeeded,
                tasks,
                category,
                location
            };
        }
    } else {
        // Add new job
        const newJob = {
            id: Date.now(),
            userId: currentUser.id,
            title,
            description,
            price,
            peopleNeeded,
            tasks,
            category,
            location
        };
        userJobs.push(newJob);
        
        // Also add to public jobs
        const publicJobs = JSON.parse(localStorage.getItem('jobs') || '[]');
        publicJobs.push(newJob);
        localStorage.setItem('jobs', JSON.stringify(publicJobs));
    }
    
    localStorage.setItem('userJobs', JSON.stringify(userJobs));
    jobModal.style.display = 'none';
    loadUserData();
    renderJobs();
    
    // Show payment modal for new jobs
    if (!jobId) {
        showPaymentModal('job', title, price);
    }
}

// Save profile
function saveProfile(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('profile-first-name').value;
    const lastName = document.getElementById('profile-last-name').value;
    const email = document.getElementById('profile-email').value;
    const phone = document.getElementById('profile-phone').value;
    const description = document.getElementById('profile-description').value;
    const location = document.getElementById('profile-location').value;
    const image = document.getElementById('profile-image').value || 'https://randomuser.me/api/portraits/men/32.jpg';
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const updatedUser = {
        ...currentUser,
        firstName,
        lastName,
        email,
        phone,
        description,
        location,
        image
    };
    
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    
    // Update user in users list
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = updatedUser;
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    profileModal.style.display = 'none';
    checkLoginStatus();
}

// Show payment modal
function showPaymentModal(type, item, amount) {
    document.getElementById('payment-item-type').textContent = type.charAt(0).toUpperCase() + type.slice(1);
    document.getElementById('payment-item-name').textContent = item;
    document.getElementById('payment-amount').textContent = amount;
    document.getElementById('pay-amount').textContent = amount;
    paymentModal.style.display = 'flex';
    
    // Store current payment info for processing
    localStorage.setItem('currentPayment', JSON.stringify({
        type,
        item,
        amount,
        date: new Date().toISOString()
    }));
}

// Process payment
function processPayment(event) {
    event.preventDefault();
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const currentPayment = JSON.parse(localStorage.getItem('currentPayment') || '{}');
    
    // Create payment record
    const payment = {
        id: Date.now(),
        userId: currentUser.id,
        type: currentPayment.type,
        itemName: currentPayment.item,
        amount: currentPayment.amount,
        date: new Date().toISOString(),
        status: 'completed'
    };
    
    // Save payment
    const payments = JSON.parse(localStorage.getItem('payments') || '[]');
    payments.push(payment);
    localStorage.setItem('payments', JSON.stringify(payments));
    
    // Show success message
    alert('Paiement traité avec succès! Votre publication est maintenant active.');
    paymentModal.style.display = 'none';
    
    // Clear current payment
    localStorage.removeItem('currentPayment');
}

// Delete service
function deleteService(serviceId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce service?')) {
        let userServices = JSON.parse(localStorage.getItem('userServices') || '[]');
        userServices = userServices.filter(s => s.id !== serviceId);
        localStorage.setItem('userServices', JSON.stringify(userServices));
        
        let publicServices = JSON.parse(localStorage.getItem('services') || '[]');
        publicServices = publicServices.filter(s => s.id !== serviceId);
        localStorage.setItem('services', JSON.stringify(publicServices));
        
        loadUserData();
        renderServices();
    }
}

// Delete product
function deleteProduct(productId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit?')) {
        let userProducts = JSON.parse(localStorage.getItem('userProducts') || '[]');
        userProducts = userProducts.filter(p => p.id !== productId);
        localStorage.setItem('userProducts', JSON.stringify(userProducts));
        
        let publicProducts = JSON.parse(localStorage.getItem('products') || '[]');
        publicProducts = publicProducts.filter(p => p.id !== productId);
        localStorage.setItem('products', JSON.stringify(publicProducts));
        
        loadUserData();
        renderProducts();
    }
}

// Delete job
function deleteJob(jobId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette offre d\'emploi?')) {
        let userJobs = JSON.parse(localStorage.getItem('userJobs') || '[]');
        userJobs = userJobs.filter(j => j.id !== jobId);
        localStorage.setItem('userJobs', JSON.stringify(userJobs));
        
        let publicJobs = JSON.parse(localStorage.getItem('jobs') || '[]');
        publicJobs = publicJobs.filter(j => j.id !== jobId);
        localStorage.setItem('jobs', JSON.stringify(publicJobs));
        
        loadUserData();
        renderJobs();
    }
}

// Edit service
function editService(serviceId) {
    openServiceModal(serviceId);
}

// Edit product
function editProduct(productId) {
    openProductModal(productId);
}

// Edit job
function editJob(jobId) {
    openJobModal(jobId);
}

// View service details
function viewService(serviceId) {
    const services = JSON.parse(localStorage.getItem('services') || '[]');
    const service = services.find(s => s.id === serviceId);
    
    if (service) {
        alert(`Détails du Service:\n\nTitre: ${service.title}\nDescription: ${service.description}\nPrix: ${service.price} MAD\nVille: ${service.location}\nCatégorie: ${service.category}\nNote: ${service.rating}/5`);
    }
}

// Contact provider
function contactProvider(userId) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.id === userId);
    
    if (user) {
        alert(`Informations de Contact:\n\nNom: ${user.firstName} ${user.lastName}\nTéléphone: ${user.phone}\nEmail: ${user.email}\nVille: ${user.location}\nDescription: ${user.description}`);
    }
}

// Buy product
function buyProduct(productId) {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const product = products.find(p => p.id === productId);
    
    if (product) {
        showPaymentModal('product', product.title, product.price);
    }
}

// Contact seller
function contactSeller(userId) {
    contactProvider(userId);
}

// Apply for job
function applyForJob(jobId) {
    const jobs = JSON.parse(localStorage.getItem('jobs') || '[]');
    const job = jobs.find(j => j.id === jobId);
    
    if (job) {
        alert(`Candidature Envoyée!\n\nPoste: ${job.title}\nSalaire Journalier: ${job.price} MAD\nVille: ${job.location}\n\nNous avons notifié l'employeur de votre intérêt.`);
    }
}

// Contact employer
function contactEmployer(userId) {
    contactProvider(userId);
}

// Logout
function logout() {
    localStorage.setItem('isLoggedIn', 'false');
    localStorage.removeItem('currentUser');
    window.location.reload();
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeUserData();
    checkLoginStatus();
    renderServices();
    renderProducts();
    renderJobs();
    
    // Tab functionality
    const tabs = document.querySelectorAll('.tab[data-tab]');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            
            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Update active content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Modal close functionality
    document.querySelectorAll('.close-modal').forEach(closeBtn => {
        closeBtn.addEventListener('click', () => {
            closeBtn.closest('.modal').style.display = 'none';
        });
    });
    
    // Button event listeners
    addServiceBtn.addEventListener('click', () => openServiceModal());
    addProductBtn.addEventListener('click', () => openProductModal());
    addJobBtn.addEventListener('click', () => openJobModal());
    dashboardLink.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
    });
    profileLink.addEventListener('click', (e) => {
        e.preventDefault();
        openProfileModal();
    });
    logoutLink.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });
    
    // Form submissions
    document.getElementById('serviceForm').addEventListener('submit', saveService);
    document.getElementById('productForm').addEventListener('submit', saveProduct);
    document.getElementById('jobForm').addEventListener('submit', saveJob);
    document.getElementById('profileForm').addEventListener('submit', saveProfile);
    document.getElementById('paymentForm').addEventListener('submit', processPayment);
    
    // Cancel buttons
    document.getElementById('cancel-service').addEventListener('click', () => {
        serviceModal.style.display = 'none';
    });
    document.getElementById('cancel-product').addEventListener('click', () => {
        productModal.style.display = 'none';
    });
    document.getElementById('cancel-job').addEventListener('click', () => {
        jobModal.style.display = 'none';
    });
    document.getElementById('cancel-profile').addEventListener('click', () => {
        profileModal.style.display = 'none';
    });
    document.getElementById('cancel-payment').addEventListener('click', () => {
        paymentModal.style.display = 'none';
        localStorage.removeItem('currentPayment');
    });
    
    // Payment method tabs
    document.querySelectorAll('.method-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const method = tab.getAttribute('data-method');
            
            // Update active tab
            document.querySelectorAll('.method-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Update active content
            document.querySelectorAll('.method-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${method}-method`).classList.add('active');
        });
    });
    
    // Search functionality
    document.getElementById('search-btn').addEventListener('click', () => {
        const searchTerm = document.getElementById('global-search').value.toLowerCase();
        
        if (searchTerm) {
            // Filter services
            const services = JSON.parse(localStorage.getItem('services') || '[]');
            const filteredServices = services.filter(service => 
                service.title.toLowerCase().includes(searchTerm) || 
                service.description.toLowerCase().includes(searchTerm) ||
                service.category.toLowerCase().includes(searchTerm)
            );
            
            // Filter products
            const products = JSON.parse(localStorage.getItem('products') || '[]');
            const filteredProducts = products.filter(product => 
                product.title.toLowerCase().includes(searchTerm) || 
                product.description.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm)
            );
            
            // Filter jobs
            const jobs = JSON.parse(localStorage.getItem('jobs') || '[]');
            const filteredJobs = jobs.filter(job => 
                job.title.toLowerCase().includes(searchTerm) || 
                job.description.toLowerCase().includes(searchTerm) ||
                job.category.toLowerCase().includes(searchTerm)
            );
            
            // Display results
            if (filteredServices.length > 0 || filteredProducts.length > 0 || filteredJobs.length > 0) {
                let resultsMessage = `Résultats de recherche pour "${searchTerm}":\n\n`;
                
                if (filteredServices.length > 0) {
                    resultsMessage += `Services (${filteredServices.length}):\n`;
                    filteredServices.forEach(service => {
                        resultsMessage += `- ${service.title} (${service.price} MAD)\n`;
                    });
                    resultsMessage += '\n';
                }
                
                if (filteredProducts.length > 0) {
                    resultsMessage += `Produits (${filteredProducts.length}):\n`;
                    filteredProducts.forEach(product => {
                        resultsMessage += `- ${product.title} (${product.price} MAD)\n`;
                    });
                    resultsMessage += '\n';
                }
                
                if (filteredJobs.length > 0) {
                    resultsMessage += `Emplois (${filteredJobs.length}):\n`;
                    filteredJobs.forEach(job => {
                        resultsMessage += `- ${job.title} (${job.price} MAD/jour)\n`;
                    });
                }
                
                alert(resultsMessage);
            } else {
                alert(`Aucun résultat trouvé pour "${searchTerm}"`);
            }
        }
    });
    
    // Filter functionality
    document.getElementById('service-category').addEventListener('change', filterServices);
    document.getElementById('service-location').addEventListener('change', filterServices);
    document.getElementById('service-sort').addEventListener('change', filterServices);
    
    document.getElementById('product-category').addEventListener('change', filterProducts);
    document.getElementById('product-location').addEventListener('change', filterProducts);
    document.getElementById('product-sort').addEventListener('change', filterProducts);
    
    document.getElementById('job-category').addEventListener('change', filterJobs);
    document.getElementById('job-location').addEventListener('change', filterJobs);
});

// Filter services
function filterServices() {
    const category = document.getElementById('service-category').value;
    const location = document.getElementById('service-location').value;
    const sort = document.getElementById('service-sort').value;
    
    let services = JSON.parse(localStorage.getItem('services') || '[]');
    
    // Apply filters
    if (category) {
        services = services.filter(service => service.category === category);
    }
    
    if (location) {
        services = services.filter(service => service.location === location);
    }
    
    // Apply sorting
    if (sort === 'price-low') {
        services.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
        services.sort((a, b) => b.price - a.price);
    } else {
        // Default: sort by rating
        services.sort((a, b) => b.rating - a.rating);
    }
    
    // Re-render services
    servicesGrid.innerHTML = '';
    services.forEach(service => {
        const user = JSON.parse(localStorage.getItem('users') || '[]').find(u => u.id === service.userId);
        const serviceCard = document.createElement('div');
        serviceCard.className = 'card';
        serviceCard.innerHTML = `
            <img src="${service.image}" alt="${service.title}" class="card-img">
            <div class="card-content">
                <h3 class="card-title">${service.title}</h3>
                <p class="card-description">${service.description}</p>
                <div class="card-meta">
                    <span class="card-price">${service.price} MAD</span>
                    <span class="card-rating">${generateStars(service.rating)}</span>
                </div>
                <div class="card-location">
                    <i class="fas fa-map-marker-alt"></i> ${service.location} • ${service.category}
                </div>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="viewService(${service.id})">Voir Détails</button>
                    <button class="btn btn-secondary" onclick="contactProvider(${service.userId})">Contacter</button>
                </div>
            </div>
        `;
        servicesGrid.appendChild(serviceCard);
    });
}

// Filter products
function filterProducts() {
    const category = document.getElementById('product-category').value;
    const location = document.getElementById('product-location').value;
    const sort = document.getElementById('product-sort').value;
    
    let products = JSON.parse(localStorage.getItem('products') || '[]');
    
    // Apply filters
    if (category) {
        products = products.filter(product => product.category === category);
    }
    
    if (location) {
        products = products.filter(product => product.location === location);
    }
    
    // Apply sorting
    if (sort === 'price-low') {
        products.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
        products.sort((a, b) => b.price - a.price);
    } else {
        // Default: sort by rating
        products.sort((a, b) => b.rating - a.rating);
    }
    
    // Re-render products
    productsGrid.innerHTML = '';
    products.forEach(product => {
        const user = JSON.parse(localStorage.getItem('users') || '[]').find(u => u.id === product.userId);
        const productCard = document.createElement('div');
        productCard.className = 'card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="card-img">
            <div class="card-content">
                <h3 class="card-title">${product.title}</h3>
                <p class="card-description">${product.description}</p>
                <div class="card-meta">
                    <span class="card-price">${product.price} MAD</span>
                    <span class="card-rating">${generateStars(product.rating)}</span>
                </div>
                <div class="card-location">
                    <i class="fas fa-map-marker-alt"></i> ${product.location} • ${product.category}
                </div>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="buyProduct(${product.id})">Acheter Maintenant</button>
                    <button class="btn btn-secondary" onclick="contactSeller(${product.userId})">Contacter Vendeur</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Filter jobs
function filterJobs() {
    const category = document.getElementById('job-category').value;
    const location = document.getElementById('job-location').value;
    
    let jobs = JSON.parse(localStorage.getItem('jobs') || '[]');
    
    // Apply filters
    if (category) {
        jobs = jobs.filter(job => job.category === category);
    }
    
    if (location) {
        jobs = jobs.filter(job => job.location === location);
    }
    
    // Re-render jobs
    jobsGrid.innerHTML = '';
    jobs.forEach(job => {
        const user = JSON.parse(localStorage.getItem('users') || '[]').find(u => u.id === job.userId);
        const jobCard = document.createElement('div');
        jobCard.className = 'card';
        jobCard.innerHTML = `
            <div class="card-content">
                <h3 class="card-title">${job.title}</h3>
                <p class="card-description">${job.description}</p>
                <div class="card-meta">
                    <span class="card-price">${job.price} MAD/jour</span>
                    <span>Personnes requises: ${job.peopleNeeded}</span>
                </div>
                <div class="card-location">
                    <i class="fas fa-map-marker-alt"></i> ${job.location} • ${job.category}
                </div>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="applyForJob(${job.id})">Postuler Maintenant</button>
                    <button class="btn btn-secondary" onclick="contactEmployer(${job.userId})">Contacter Employeur</button>
                </div>
            </div>
        `;
        jobsGrid.appendChild(jobCard);
    });
}