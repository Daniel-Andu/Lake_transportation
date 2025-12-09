
document.addEventListener('DOMContentLoaded', () => {

    // Data Models
    const destinations = [
        { name: 'Gorgora', type: 'distant', distanceFactor: 3 },
        { name: 'Kirkos', type: 'distant', distanceFactor: 2.5 },
        { name: 'Daga', type: 'distant', distanceFactor: 2.8 },
        { name: 'Zege', type: 'near', distanceFactor: 1 },
        { name: 'Deberemariyam', type: 'near', distanceFactor: 1.2 },
        { name: 'Kiburan', type: 'near', distanceFactor: 1.1 }
    ];

    const ships = [
        { name: 'Tananesh 1', type: 'large', baseRate: 100, suitableFor: ['distant', 'near'] },
        { name: 'Tananesh 2', type: 'large', baseRate: 100, suitableFor: ['distant', 'near'] },
        { name: 'Nigat', type: 'large', baseRate: 110, suitableFor: ['distant', 'near'] },
        { name: 'Small Boat 1', type: 'small', baseRate: 50, suitableFor: ['near'] },
        { name: 'Small Boat 2', type: 'small', baseRate: 50, suitableFor: ['near'] }
    ];

    // DOM Elements
    const destinationSelect = document.getElementById('destination');
    const shipSelect = document.getElementById('ship-type');
    const priceDisplay = document.getElementById('price-display');
    const navbar = document.getElementById('navbar');

    // Initialize Destinations
    destinations.forEach(dest => {
        const option = document.createElement('option');
        option.value = dest.name;
        option.textContent = dest.name + (dest.type === 'distant' ? ' (Distant)' : ' (Near)');
        option.dataset.type = dest.type;
        option.dataset.factor = dest.distanceFactor;
        destinationSelect.appendChild(option);
    });

    // Handle Destination Change
    destinationSelect.addEventListener('change', (e) => {
        const selectedOption = destinationSelect.selectedOptions[0];
        const destType = selectedOption.dataset.type;

        // Filter Ships
        shipSelect.innerHTML = '<option value="" disabled selected>Select ship type</option>';
        shipSelect.disabled = false;

        const availableShips = ships.filter(ship => ship.suitableFor.includes(destType));

        // Group by type for simpler selection or list individual ships? 
        // Let's list individual ships but grouped in UI logic if we wanted.
        // Requirement said: "large ships like tananesh1... small ships..."
        // Simplified Logic: User selects "Large Ship" or "Small Ship" category first? 
        // No, let's let them pick specific ship or category. 
        // Let's simplify to Ship Groups as per prompt implication vs specific ship instance booking.
        // "there are three large ships... there are also small ships"
        // Let's just show abstract 'Large Ship' and 'Small Ship' options for simplicity, 
        // or specific ships if they want a specific experience.
        // Prompt says "as the ship type and the distance... user pays money".

        let uniqueTypes = [...new Set(availableShips.map(s => s.type))];

        uniqueTypes.forEach(type => {
            const option = document.createElement('option');
            option.value = type; // 'large' or 'small'
            option.textContent = type.charAt(0).toUpperCase() + type.slice(1) + ' Ship';
            shipSelect.appendChild(option);
        });

        calculatePrice();
    });

    // Handle Ship Change
    shipSelect.addEventListener('change', calculatePrice);

    function calculatePrice() {
        const destOption = destinationSelect.selectedOptions[0];
        const shipType = shipSelect.value;

        if (!destOption || !shipType || shipSelect.disabled) {
            priceDisplay.textContent = 'Total Price: 0 ETB';
            return;
        }

        const distanceFactor = parseFloat(destOption.dataset.factor);

        // Get base rate for the type
        // finding average or min rate for the type
        const representativeShip = ships.find(s => s.type === shipType);
        const baseRate = representativeShip ? representativeShip.baseRate : 0;

        // Formula: BaseRate * DistanceFactor * Multiplier
        // Large ships cost "much money", Small ships "little money"
        // BaseRate accommodates this (100 vs 50).

        const total = Math.round(baseRate * distanceFactor * 10); // *10 for realistic currency scale

        priceDisplay.textContent = `Total Price: ${total} ETB`;
    }

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth Scroll for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
