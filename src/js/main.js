// Book Bank Management System - Main JS

// Sample Book Data (In a real system, this would come from a backend)
const books = [
  {
    id: 1,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    category: "Fiction",
    status: "Available",
    coverImage: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1553383690i/2657.jpg"
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    category: "Science Fiction",
    status: "Available",
    coverImage: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1657781256i/61439040.jpg"
  },
  {
    id: 3,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "Fiction",
    status: "Not Available",
    coverImage: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1490528560i/4671.jpg"
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "Romance",
    status: "Available",
    coverImage: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1320399351i/1885.jpg"
  },
  {
    id: 5,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    category: "Fantasy",
    status: "Available",
    coverImage: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1546071216i/5907.jpg"
  },
  {
    id: 6,
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    category: "Fantasy",
    status: "Not Available",
    coverImage: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1474154022i/3.jpg"
  },
  {
    id: 7,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    category: "Fiction",
    status: "Available",
    coverImage: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1398034300i/5107.jpg"
  },
  {
    id: 8,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    status: "Available",
    coverImage: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1654371463i/18144590.jpg"
  }
];

// Sample Testimonials
const testimonials = [
  {
    text: "Books are a uniquely portable magic.",
    author: "Stephen King"
  },
  {
    text: "A reader lives a thousand lives before he dies. The man who never reads lives only one.",
    author: "George R.R. Martin"
  },
  {
    text: "Reading is essential for those who seek to rise above the ordinary.",
    author: "Jim Rohn"
  }
];

// Sample Categories
const categories = [
  { name: "Fiction", count: 342 },
  { name: "Non-Fiction", count: 223 },
  { name: "Science Fiction", count: 156 },
  { name: "Fantasy", count: 187 },
  { name: "Mystery", count: 129 },
  { name: "Romance", count: 201 },
  { name: "Biography", count: 98 },
  { name: "Self-Help", count: 112 }
];

// DOM loaded event listener
document.addEventListener('DOMContentLoaded', function() {
  // Mobile Menu Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
      navLinks.classList.toggle('active');
    });
  }

  // Dark Mode Toggle
  const darkModeToggle = document.querySelector('.dark-mode-toggle');

  if (darkModeToggle) {
    // Check if user has a preference saved in localStorage
    if (localStorage.getItem('darkMode') === 'enabled') {
      document.body.classList.add('dark-mode');
    }

    darkModeToggle.addEventListener('click', function() {
      document.body.classList.toggle('dark-mode');

      // Save user preference to localStorage
      if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
      } else {
        localStorage.setItem('darkMode', 'disabled');
      }
    });
  }

  // Render Book Catalog
  renderBookCatalog();

  // Render Testimonials
  renderTestimonials();

  // Render Categories
  renderCategories();

  // Set up Search & Filter Functionality
  setupSearch();

  // Set up Form Submissions
  setupForms();
});

// Function to render the book catalog
function renderBookCatalog() {
  const bookGrid = document.querySelector('.book-grid');

  if (!bookGrid) return;

  bookGrid.innerHTML = '';

  books.forEach(book => {
    const bookCard = document.createElement('div');
    bookCard.className = 'book-card';
    bookCard.setAttribute('data-category', book.category);
    bookCard.setAttribute('data-status', book.status);
    bookCard.onclick = () => {
  document.getElementById("request").scrollIntoView({
    behavior: "smooth"
  });
};
    bookCard.innerHTML = `
      <div class="book-card-img">
        <img src="${book.coverImage}" alt="${book.title}">
      </div>
      <div class="book-card-content">
        <h3>${book.title}</h3>
        <p><strong>Author:</strong> ${book.author}</p>
        <p><strong>Category:</strong> ${book.category}</p>
        <div class="book-status ${book.status === 'Available' ? 'status-available' : 'status-unavailable'}">
          ${book.status}
        </div>
      </div>
    `;

    bookGrid.appendChild(bookCard);
  });
}

// Function to set up search and filter functionality
function setupSearch() {
  const searchInput = document.querySelector('#search-input');
  const categoryFilter = document.querySelector('#category-filter');
  const statusFilter = document.querySelector('#status-filter');

  if (!searchInput || !categoryFilter || !statusFilter) return;

  // Populate category filter
  const categories = [...new Set(books.map(book => book.category))];
  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });

  // Search functionality
  searchInput.addEventListener('input', filterBooks);
  categoryFilter.addEventListener('change', filterBooks);
  statusFilter.addEventListener('change', filterBooks);

  function filterBooks() {
    const searchTerm = searchInput.value.toLowerCase();
    const categoryValue = categoryFilter.value;
    const statusValue = statusFilter.value;

    const bookCards = document.querySelectorAll('.book-card');

    bookCards.forEach(card => {
      const title = card.querySelector('h3').textContent.toLowerCase();
      const author = card.querySelector('p:nth-of-type(1)').textContent.toLowerCase();
      const category = card.getAttribute('data-category');
      const status = card.getAttribute('data-status');

      const matchesSearch = title.includes(searchTerm) || author.includes(searchTerm);
      const matchesCategory = categoryValue === 'all' || category === categoryValue;
      const matchesStatus = statusValue === 'all' || status === statusValue;

      if (matchesSearch && matchesCategory && matchesStatus) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }
}

// Function to render testimonials
function renderTestimonials() {
  const testimonialSlider = document.querySelector('.testimonial-slider');

  if (!testimonialSlider) return;

  let currentIndex = 0;

  function showTestimonial(index) {
    testimonialSlider.innerHTML = `
      <div class="testimonial-card">
        <p>"${testimonials[index].text}"</p>
        <div class="author">- ${testimonials[index].author}</div>
      </div>
    `;
  }

  // Show first testimonial
  showTestimonial(currentIndex);

  // Rotate testimonials every 5 seconds
  setInterval(() => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
  }, 5000);
}

// Function to render categories
function renderCategories() {
  const categorySlider = document.querySelector('.category-slider');

  if (!categorySlider) return;

  categories.forEach(category => {
    const card = document.createElement('div');
    card.className = 'category-card';
    card.innerHTML = `
      <h3>${category.name}</h3>
      <p>${category.count} books</p>
    `;
    categorySlider.appendChild(card);
  });

  // Optional: Add scroll buttons for the category slider
  const scrollAmount = 200;

  document.querySelector('.scroll-left')?.addEventListener('click', () => {
    categorySlider.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    });
  });

  document.querySelector('.scroll-right')?.addEventListener('click', () => {
    categorySlider.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  });
}

// Function to set up forms
function setupForms() {
  // Request Form
  const requestForm = document.querySelector('#request-form');
  if (requestForm) {
    requestForm.addEventListener('submit', function(event) {
      event.preventDefault();

      // Form validation
      const name = document.querySelector('#request-name').value;
      const bookTitle = document.querySelector('#request-book').value;
      const date = document.querySelector('#request-date').value;

      if (!name || !bookTitle || !date) {
        showFormMessage('request-message', 'Please fill in all fields.', 'error');
        return;
      }

      // Simulate form submission
      // In a real application, this would send data to a server
      const requestData = {
        name,
        bookTitle,
        date
      };

      // Store in localStorage
      fetch("https://book-bank-management.onrender.com", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(requestData)
})
.then(res => res.json())
.then(data => {
  console.log(data);
});
      // Clear form
      requestForm.reset();

      // Show success message
      showFormMessage('request-message', 'Request Submitted!', 'success');
    });
  }

  // Donation Form
  const donationForm = document.querySelector('#donation-form');
  if (donationForm) {
    donationForm.addEventListener('submit', function(event) {
      event.preventDefault();

      // Form validation
      const name = document.querySelector('#donation-name').value;
      const bookTitle = document.querySelector('#donation-book').value;
      const author = document.querySelector('#donation-author').value;
      const category = document.querySelector('#donation-category').value;

      if (!name || !bookTitle || !author || !category) {
        showFormMessage('donation-message', 'Please fill in all fields.', 'error');
        return;
      }

      // Simulate form submission
      const donationData = {
        name,
        bookTitle,
        author,
        category
      };

      // Store in localStorage
      const donations = JSON.parse(localStorage.getItem('bookDonations') || '[]');
      donations.push(donationData);
      localStorage.setItem('bookDonations', JSON.stringify(donations));

      // Clear form
      donationForm.reset();

      // Show success message
      showFormMessage('donation-message', 'Thank you for your donation!', 'success');
    });
  }

  // Contact Form
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
      event.preventDefault();

      // Form validation
      const name = document.querySelector('#contact-name').value;
      const email = document.querySelector('#contact-email').value;
      const message = document.querySelector('#contact-message').value;

      if (!name || !email || !message) {
        showFormMessage('contact-message', 'Please fill in all fields.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showFormMessage('contact-message', 'Please enter a valid email address.', 'error');
        return;
      }

      // Simulate form submission
      // Clear form
      contactForm.reset();

      // Show success message
      showFormMessage('contact-message', 'Your message has been sent!', 'success');
    });
  }
}

// Helper function to show form messages
function showFormMessage(id, message, type) {
  const messageElement = document.getElementById(id);
  if (!messageElement) return;

  messageElement.textContent = message;
  messageElement.className = `form-message ${type === 'success' ? 'success-message' : 'error-message'}`;
  messageElement.style.display = 'block';

  // Hide message after 3 seconds
  setTimeout(() => {
    messageElement.style.display = 'none';
  }, 3000);
}

// Helper function to validate email
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth'
      });

      // Close mobile menu if open
      const navLinks = document.querySelector('.nav-links');
      if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
      }
    }
  });
});
