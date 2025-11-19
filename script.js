// Tab switching functionality
document.addEventListener('DOMContentLoaded', function() {
    // Tab switching
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(tc => tc.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Show corresponding content
            const tabId = tab.getAttribute('data-tab');
            document.getElementById(`${tabId}-content`).classList.add('active');
        });
    });
    
    // Quantity buttons
    const qtyButtons = document.querySelectorAll('.qty-btn');
    qtyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const container = this.closest('.quantity-price');
            const quantityElement = container.querySelector('.quantity');
            let quantity = parseInt(quantityElement.textContent);
            
            if (this.textContent === '+') {
                quantity++;
            } else if (this.textContent === '-' && quantity > 1) {
                quantity--;
            }
            
            quantityElement.textContent = quantity;
            updateCartTotal();
        });
    });
    
    // Payment method selection
    const walletButtons = document.querySelectorAll('.wallet-btn, .local-btn');
    walletButtons.forEach(button => {
        button.addEventListener('click', function() {
            const methodName = this.textContent.trim();
            alert(`You selected ${methodName}. In a real implementation, this would redirect to the payment provider.`);
        });
    });
    
    // Pay now button
    const payButton = document.querySelector('.pay-now-btn');
    if (payButton) {
        payButton.addEventListener('click', function() {
            // Form validation would go here
            const cardNumber = document.getElementById('card-number');
            const expiry = document.getElementById('expiry');
            const cvv = document.getElementById('cvv');
            const cardName = document.getElementById('card-name');
            
            // Simple validation
            if (cardNumber && expiry && cvv && cardName) {
                if (!cardNumber.value || !expiry.value || !cvv.value || !cardName.value) {
                    alert('Please fill in all card details.');
                    return;
                }
            }
            
            // In a real implementation, this would process the payment
            alert('Processing payment... This is a demo. In a real application, this would connect to a payment gateway.');
            
            // Simulate payment processing
            setTimeout(() => {
                alert('Payment successful! You will receive a confirmation email shortly.');
            }, 1500);
        });
    }
    
    // Delivery option selection
    const deliveryOptions = document.querySelectorAll('input[name="delivery"]');
    deliveryOptions.forEach(option => {
        option.addEventListener('change', function() {
            console.log(`Selected delivery option: ${this.value}`);
        });
    });
});

// Function to update cart total (simplified)
function updateCartTotal() {
    // In a real implementation, this would recalculate the total based on quantities
    console.log('Cart updated');
}

// Form validation helper
function validateForm() {
    const requiredFields = document.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = '#e74c3c';
        } else {
            field.style.borderColor = '#ddd';
        }
    });
    
    return isValid;
}

// Expiry date formatting
const expiryInput = document.getElementById('expiry');
if (expiryInput) {
    expiryInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value;
    });
}

// Card number formatting
const cardNumberInput = document.getElementById('card-number');
if (cardNumberInput) {
    cardNumberInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        let formattedValue = '';
        
        for (let i = 0; i < value.length; i++) {
            if (i > 0 && i % 4 === 0) {
                formattedValue += ' ';
            }
            formattedValue += value[i];
        }
        
        e.target.value = formattedValue;
    });
}