document.addEventListener("DOMContentLoaded", function () {
    
    /* =========================================
       1. GLOBAL SETTINGS (Runs on all pages)
       ========================================= */
    // Add active class handling for sidebar (optional dynamic highlighting)
    const currentLocation = location.href;
    const menuItem = document.querySelectorAll('.sidebar nav ul li a');
    const menuLength = menuItem.length;
    for (let i = 0; i < menuLength; i++) {
        if (menuItem[i].href === currentLocation) {
            menuItem[i].parentElement.classList.add("active");
        }
    }

    /* =========================================
       2. DASHBOARD PAGE LOGIC
       ========================================= */
    // We check if 'revenueChart' exists before running this code
    if (document.getElementById('revenueChart')) {
        
        Chart.defaults.color = '#8b9bb4';
        Chart.defaults.borderColor = '#232d3f';

        // Line Chart: Revenue
        const ctxRevenue = document.getElementById('revenueChart').getContext('2d');
        new Chart(ctxRevenue, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
                datasets: [{
                    label: 'Revenue',
                    data: [20, 22, 40, 30, 55, 45, 80, 100],
                    borderColor: '#00e0ff',
                    backgroundColor: 'rgba(0, 224, 255, 0.1)',
                    tension: 0.3,
                    fill: true,
                    pointBackgroundColor: '#00e0ff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { display: false },
                    x: { grid: { display: false } }
                }
            }
        });

        // Bar Chart: Top Consumers
        const ctxConsumers = document.getElementById('consumersChart').getContext('2d');
        new Chart(ctxConsumers, {
            type: 'bar',
            data: {
                labels: ['Ind A', 'Hosp B', 'Mall', 'Apt', 'Fact'],
                datasets: [
                    { label: 'Water', data: [100, 300, 150, 400, 200], backgroundColor: '#2d6cdf' },
                    { label: 'Elec', data: [80, 450, 200, 350, 420], backgroundColor: '#00e0ff' }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { x: { grid: { display: false } }, y: { beginAtZero: true } }
            }
        });

        // Doughnut Chart: Usage
        const ctxUsage = document.getElementById('usageChart').getContext('2d');
        new Chart(ctxUsage, {
            type: 'doughnut',
            data: {
                labels: ['Water', 'Elec', 'Gas'],
                datasets: [{
                    data: [30, 20, 50],
                    backgroundColor: ['#2d6cdf', '#00e0ff', '#161b28'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: { legend: { display: false } }
            }
        });
    }

    /* =========================================
       3. CUSTOMERS PAGE LOGIC
       ========================================= */
    // Handle the "Active/Inactive" toggle buttons
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    if (toggleBtns.length > 0) {
        toggleBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all siblings
                toggleBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                // Optional: Filter table rows logic could go here
                console.log("Filter switched to: " + this.innerText);
            });
        });
    }

    /* =========================================
       4. REPORTS PAGE LOGIC
       ========================================= */
    const generateBtn = document.querySelector('.btn-generate');
    if (generateBtn) {
        generateBtn.addEventListener('click', function() {
            // Simulate report generation
            const originalText = this.innerText;
            this.innerText = "Generating...";
            this.style.opacity = "0.7";
            
            setTimeout(() => {
                alert("Report Generated Successfully! (Simulation)");
                this.innerText = originalText;
                this.style.opacity = "1";
            }, 1500);
        });
    }

    /* =========================================
       5. ADMIN PAGE LOGIC
       ========================================= */
    const addUserBtn = document.querySelector('.btn-add-user');
    if (addUserBtn) {
        addUserBtn.addEventListener('click', function() {
            alert("Open 'Add User' Modal");
        });
    }
});