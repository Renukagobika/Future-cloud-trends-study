const cloudTrends = [
    {
        id: 0,
        icon: '⚡',
        title: 'Edge Computing Evolution',
        description: 'Processing moves closer to the data source. Edge computing will reduce latency for IoT, autonomous vehicles, and real-time analytics, shifting the traditional centralized cloud model to a distributed architecture.',
        statValue: '3X Growth',
        statLabel: 'Edge Infrastructure Spend by 2028'
    },
    {
        id: 1,
        icon: '🧠',
        title: 'AI-Native Cloud Services',
        description: 'Cloud providers are integrating AI into their core fabric. We are moving from "Cloud hosting AI" to "AI managing the Cloud", leading to autonomous scaling, self-healing infrastructure, and AI-driven security operations.',
        statValue: '85%',
        statLabel: 'Enterprises using AI-managed cloud by 2027'
    },
    {
        id: 2,
        icon: '🌐',
        title: 'Seamless Multi-Cloud',
        description: 'Vendor lock-in is dissolving. The future is a fluid multi-cloud strategy where workloads dynamically shift between AWS, Azure, and GCP based on real-time cost, performance metrics, and carbon footprint.',
        statValue: '$100B+',
        statLabel: 'Multi-cloud orchestration market'
    },
    {
        id: 3,
        icon: '🔒',
        title: 'Zero Trust & Confidential Computing',
        description: 'As data privacy regulations tighten, confidential computing encrypts data not just at rest and in transit, but during execution. Zero-trust architectures will become the default standard for all cloud deployments.',
        statValue: '100%',
        statLabel: 'Default encryption in use by top providers'
    },
    {
        id: 4,
        icon: '🌱',
        title: 'Green Cloud Computing',
        description: 'Sustainability is no longer optional. Cloud architectures will be optimized for carbon efficiency. Providers will compete on "carbon-free energy" scores, and developers will build "carbon-aware" applications.',
        statValue: 'Zero',
        statLabel: 'Carbon Emission Targets by 2030'
    },
    {
        id: 5,
        icon: '⚛️',
        title: 'Quantum-as-a-Service (QaaS)',
        description: 'Quantum computing transitions from labs to commercial cloud availability. Early adopters will leverage QaaS for complex simulations in material science, financial modeling, and cryptographic breakthroughs.',
        statValue: 'Top 5',
        statLabel: 'Cloud providers offering QaaS by 2026'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const dashboardGrid = document.getElementById('dashboard-grid');

    cloudTrends.forEach((trend, index) => {
        // Create card element
        const card = document.createElement('article');
        card.className = 'trend-card';
        // Assign data-index for varied CSS gradient styling (0, 1, 2)
        card.setAttribute('data-index', index % 3);
        
        // Staggered fade-in animation inline styles
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease';
        
        // Inner HTML
        card.innerHTML = `
            <div class="trend-icon">${trend.icon}</div>
            <h2 class="trend-title">${trend.title}</h2>
            <p class="trend-desc">${trend.description}</p>
            <div class="trend-stat">
                <span class="stat-value">${trend.statValue}</span>
                <span class="stat-label">${trend.statLabel}</span>
            </div>
        `;

        dashboardGrid.appendChild(card);

        // Trigger animation after a slight delay based on index
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            
            // Remove the inline transition after entrance so hover works perfectly
            setTimeout(() => {
                card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease';
            }, 600);
        }, 100 * index + 100);
    });
});
