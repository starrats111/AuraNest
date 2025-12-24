// Article Detail Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Get article ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const articleId = parseInt(urlParams.get('id'));
    
    if (articleId && typeof articles !== 'undefined') {
        const article = articles.find(a => a.id === articleId);
        
        if (article) {
            displayArticle(article);
        } else {
            document.getElementById('articleDetail').innerHTML = 
                '<div class="error-message"><h2>Article not found</h2><p><a href="index.html">Return to homepage</a></p></div>';
        }
    } else {
        document.getElementById('articleDetail').innerHTML = 
            '<div class="error-message"><h2>Invalid article</h2><p><a href="index.html">Return to homepage</a></p></div>';
    }
});

function displayArticle(article) {
    const articleDetail = document.getElementById('articleDetail');
    
    // Format date
    const date = new Date(article.date);
    const formattedDate = date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Category color class
    const categoryClass = article.category;
    
    let productsHTML = '';
    if (article.products && article.products.length > 0) {
        productsHTML = `
            <div class="product-section">
                <h2>Featured Products</h2>
                <div class="product-grid">
                    ${article.products.map(product => `
                        <div class="product-card">
                            <img src="${product.image}" alt="${product.name}">
                            <h4>${product.name}</h4>
                            <p>${product.description}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    articleDetail.innerHTML = `
        <article class="article-detail-content">
            <div class="article-header">
                <span class="article-category ${categoryClass}">${article.categoryName}</span>
                <h1 class="article-title">${article.title}</h1>
                <div class="article-meta">
                    <span><i class="far fa-calendar"></i> ${formattedDate}</span>
                    <span><i class="far fa-folder"></i> ${article.categoryName}</span>
                </div>
            </div>
            
            <img src="${article.featuredImage}" alt="${article.title}" class="article-featured-image">
            
            <div class="article-content">
                ${article.content}
                ${productsHTML}
            </div>
        </article>
    `;
    
    // Update page title
    document.title = `${article.title} - AuraNest`;
}

