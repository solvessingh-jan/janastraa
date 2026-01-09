## **2. app.js**

```javascript
// Tab Switching
function switchTab(tabName) {
  // Update tab buttons
  document.querySelectorAll('.tab').forEach(tab => {
    tab.classList.remove('active');
  });
  event.target.classList.add('active');
  
  // Update tab content
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
  });
  document.getElementById('tab-' + tabName).classList.add('active');
}

// Scroll to Features
function scrollToFeatures() {
  document.getElementById('features').scrollIntoView({ 
    behavior: 'smooth' 
  });
}

// Start Free Trial (you can customize this)
function startFreeTrial() {
  alert('🎉 Welcome! Your 7-day free trial starts now!\n\nNext steps:\n1. Create your account\n2. Set your location preferences\n3. Enable smart alerts\n\nYou won\'t be charged until after your trial ends.');
  
  // Here you would typically redirect to signup page
  // window.location.href = '/signup';
}

// Smooth scroll for all internal links
document.addEventListener('DOMContentLoaded', () => {
  // Add smooth scrolling to all links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
  
  // Animate stats on scroll (optional enhancement)
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe all value cards and feature items
  document.querySelectorAll('.value-card, .feature-item, .impact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
  });
});

// Add click tracking (optional - for analytics)
function trackClick(element) {
  console.log('Clicked:', element);
  // Here you would send to your analytics service
  // Example: gtag('event', 'click', { element: element });
}

// Price button handlers
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.price-btn').forEach(btn => {
    btn.addEventListener('click', startFreeTrial);
  });
});
