// Home Page JavaScript - Articles Display, Search, Filter, Pagination

let currentCategory = 'all';
let currentSearch = '';
let currentPage = 1;
const articlesPerPage = 6;

document.addEventListener('DOMContentLoaded', function() {
    // Check for category in URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
        currentCategory = categoryParam;
        // Activate the corresponding filter button
        const filterBtn = document.querySelector(`[data-category="${categoryParam}"]`);
        if (filterBtn) {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            filterBtn.classList.add('active');
        }
    }
    
    // Initialize
    displayArticles();
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            currentSearch = e.target.value.toLowerCase();
            currentPage = 1;
            displayArticles();
        });
    }
    
    // Category filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Update category
            currentCategory = this.getAttribute('data-category');
            currentPage = 1;
            displayArticles();
            
            // Scroll to articles
            document.querySelector('.main-content').scrollIntoView({ behavior: 'smooth' });
        });
    });
});

function filterArticles() {
    return articles.filter(article => {
        // Category filter
        const matchesCategory = currentCategory === 'all' || article.category === currentCategory;
        
        // Search filter
        const matchesSearch = currentSearch === '' || 
            article.title.toLowerCase().includes(currentSearch) ||
            article.excerpt.toLowerCase().includes(currentSearch) ||
            article.categoryName.toLowerCase().includes(currentSearch);
        
        return matchesCategory && matchesSearch;
    });
}

function displayArticles() {
    const filteredArticles = filterArticles();
    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
    
    // Calculate pagination
    const startIndex = (currentPage - 1) * articlesPerPage;
    const endIndex = startIndex + articlesPerPage;
    const articlesToShow = filteredArticles.slice(startIndex, endIndex);
    
    // Display articles
    const container = document.getElementById('articlesContainer');
    if (articlesToShow.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <h3>No articles found</h3>
                <p>Try adjusting your search or filter criteria.</p>
            </div>
        `;
    } else {
        container.innerHTML = articlesToShow.map(article => createArticleCard(article)).join('');
        
        // Add click handlers
        container.querySelectorAll('.article-card').forEach(card => {
            card.addEventListener('click', function() {
                const articleId = this.getAttribute('data-id');
                window.location.href = `article.html?id=${articleId}`;
            });
        });
    }
    
    // Display pagination
    displayPagination(totalPages);
}

function createArticleCard(article) {
    const date = new Date(article.date);
    const formattedDate = date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
    
    return `
        <div class="article-card" data-id="${article.id}">
            <img src="${article.featuredImage}" alt="${article.title}" class="article-card-image">
            <div class="article-card-content">
                <span class="article-card-category ${article.category}">${article.categoryName}</span>
                <h3 class="article-card-title">${article.title}</h3>
                <p class="article-card-excerpt">${article.excerpt}</p>
                <div class="article-card-meta">
                    <span class="article-card-date">
                        <i class="far fa-calendar"></i> ${formattedDate}
                    </span>
                    <span class="article-card-read-more">Read More →</span>
                </div>
            </div>
        </div>
    `;
}

function displayPagination(totalPages) {
    const paginationContainer = document.getElementById('pagination');
    
    if (totalPages <= 1) {
        paginationContainer.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <button class="pagination-btn ${currentPage === 1 ? 'disabled' : ''}" 
                onclick="changePage(${currentPage - 1})" 
                ${currentPage === 1 ? 'disabled' : ''}>
            <i class="fas fa-chevron-left"></i>
        </button>
    `;
    
    // Page numbers
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    if (startPage > 1) {
        paginationHTML += `<button class="pagination-btn" onclick="changePage(1)">1</button>`;
        if (startPage > 2) {
            paginationHTML += `<span class="pagination-ellipsis">...</span>`;
        }
    }
    
    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <button class="pagination-btn ${i === currentPage ? 'active' : ''}" 
                    onclick="changePage(${i})">
                ${i}
            </button>
        `;
    }
    
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            paginationHTML += `<span class="pagination-ellipsis">...</span>`;
        }
        paginationHTML += `<button class="pagination-btn" onclick="changePage(${totalPages})">${totalPages}</button>`;
    }
    
    // Next button
    paginationHTML += `
        <button class="pagination-btn ${currentPage === totalPages ? 'disabled' : ''}" 
                onclick="changePage(${currentPage + 1})" 
                ${currentPage === totalPages ? 'disabled' : ''}>
            <i class="fas fa-chevron-right"></i>
        </button>
    `;
    
    paginationContainer.innerHTML = paginationHTML;
}

function changePage(page) {
    const filteredArticles = filterArticles();
    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
    
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        displayArticles();
        
        // Scroll to top of articles
        document.querySelector('.main-content').scrollIntoView({ behavior: 'smooth' });
    }
}

