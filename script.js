// ==========================================================================
// --- MASSIVE GLOBAL AIRPORT DATABASE (UMRAH TRAVELS UK ENGINE) ---
// ==========================================================================
const worldAirports = [
    // === UNITED KINGDOM (ALL CORES & REGIONALS) ===
    { code: "LHR", name: "London Heathrow Airport (United Kingdom)" },
    { code: "LGW", name: "London Gatwick Airport (United Kingdom)" },
    { code: "MAN", name: "Manchester Airport (United Kingdom)" },
    { code: "BHX", name: "Birmingham Airport (United Kingdom)" },
    { code: "STN", name: "London Stansted Airport (United Kingdom)" },
    { code: "LTN", name: "London Luton Airport (United Kingdom)" },
    { code: "EDI", name: "Edinburgh Airport (United Kingdom)" },
    { code: "GLA", name: "Glasgow Airport (United Kingdom)" },
    { code: "BRS", name: "Bristol Airport (United Kingdom)" },
    { code: "NCL", name: "Newcastle International Airport (United Kingdom)" },
    { code: "LPL", name: "Liverpool John Lennon Airport (United Kingdom)" },
    { code: "BFS", name: "Belfast International Airport (United Kingdom)" },
    { code: "BHD", name: "George Best Belfast City Airport (United Kingdom)" },
    { code: "ABZ", name: "Aberdeen International Airport (United Kingdom)" },
    { code: "LCY", name: "London City Airport (United Kingdom)" },
    { code: "EMA", name: "East Midlands Airport (United Kingdom)" },
    { code: "SOU", name: "Southampton Airport (United Kingdom)" },
    { code: "CWL", name: "Cardiff International Airport (United Kingdom)" },
    { code: "HUY", name: "Humberside Airport (United Kingdom)" },
    { code: "INV", name: "Inverness Airport (United Kingdom)" },

    // === PAKISTAN (ALL COMMERCIAL INTL HUBS) ===
    { code: "ISB", name: "Islamabad International Airport (Pakistan)" },
    { code: "LHE", name: "Allama Iqbal International Airport (Lahore, Pakistan)" },
    { code: "KHI", name: "Jinnah International Airport (Karachi, Pakistan)" },
    { code: "PEW", name: "Bacha Khan International Airport (Peshawar, Pakistan)" },
    { code: "MUX", name: "Multan International Airport (Pakistan)" },
    { code: "SKT", name: "Sialkot International Airport (Pakistan)" },
    { code: "LYP", name: "Faisalabad International Airport (Pakistan)" },
    { code: "UET", name: "Quetta International Airport (Pakistan)" },
    { code: "GWT", name: "Gwadar International Airport (Pakistan)" },
    { code: "SKZ", name: "Sukkur Airport (Pakistan)" },

    // === INDIA (ALL TIERS & HUBS) ===
    { code: "DEL", name: "Indira Gandhi International Airport (Delhi, India)" },
    { code: "BOM", name: "Chhatrapati Shivaji Maharaj International Airport (Mumbai, India)" },
    { code: "BLR", name: "Kempegowda International Airport (Bengaluru, India)" },
    { code: "MAA", name: "Chennai International Airport (India)" },
    { code: "CCU", name: "Netaji Subhash Chandra Bose International Airport (Kolkata, India)" },
    { code: "HYD", name: "Rajiv Gandhi International Airport (Hyderabad, India)" },
    { code: "COK", name: "Cochin International Airport (Kochi, India)" },
    { code: "ATQ", name: "Sri Guru Ram Dass Jee International Airport (Amritsar, India)" },
    { code: "AMD", name: "Sardar Vallabhbhai Patel International Airport (Ahmedabad, India)" },
    { code: "GOI", name: "Manohar International Airport (Mopa, Goa, India)" },
    { code: "TRV", name: "Trivandrum International Airport (India)" },
    { code: "CCJ", name: "Calicut International Airport (Kozhikode, India)" },

    // === BANGLADESH & SRI LANKA ===
    { code: "DAC", name: "Hazrat Shahjalal International Airport (Dhaka, Bangladesh)" },
    { code: "CGP", name: "Shah Amanat International Airport (Chittagong, Bangladesh)" },
    { code: "ZYL", name: "Osmani International Airport (Sylhet, Bangladesh)" },
    { code: "CMB", name: "Bandaranaike International Airport (Colombo, Sri Lanka)" },

    // === SAUDI ARABIA (PILGRIMAGE CORE) ===
    { code: "JED", name: "King Abdulaziz International Airport (Jeddah, Saudi Arabia)" },
    { code: "MED", name: "Prince Mohammad bin Abdulaziz Airport (Madinah, Saudi Arabia)" },
    { code: "RUH", name: "King Khalid International Airport (Riyadh, Saudi Arabia)" },
    { code: "DMM", name: "King Fahd International Airport (Dammam, Saudi Arabia)" },
    { code: "AHB", name: "Abha International Airport (Saudi Arabia)" },
    { code: "ELQ", name: "Prince Naif bin Abdulaziz International Airport (Gassim, Saudi Arabia)" },
    { code: "TUU", name: "Tabuk Regional Airport (Saudi Arabia)" },

    // === MIDDLE EAST & GULF REGION ===
    { code: "DXB", name: "Dubai International Airport (UAE)" },
    { code: "AUH", name: "Zayed International Airport (Abu Dhabi, UAE)" },
    { code: "SHJ", name: "Sharjah International Airport (UAE)" },
    { code: "DWC", name: "Al Maktoum International Airport (Dubai, UAE)" },
    { code: "DOH", name: "Hamad International Airport (Doha, Qatar)" },
    { code: "MCT", name: "Muscat International Airport (Oman)" },
    { code: "SLL", name: "Salalah International Airport (Oman)" },
    { code: "BAH", name: "Bahrain International Airport (Bahrain)" },
    { code: "KWI", name: "Kuwait International Airport (Kuwait)" },
    { code: "AMM", name: "Queen Alia International Airport (Amman, Jordan)" },
    { code: "BEY", name: "Beirut-Rafic Hariri International Airport (Lebanon)" },
    { code: "GYD", name: "Heydar Aliyev International Airport (Baku, Azerbaijan)" },

    // === USA (UNITED STATES HUBS) ===
    { code: "JFK", name: "John F. Kennedy International Airport (New York, USA)" },
    { code: "LGA", name: "LaGuardia Airport (New York, USA)" },
    { code: "EWR", name: "Newark Liberty International Airport (New Jersey, USA)" },
    { code: "LAX", name: "Los Angeles International Airport (California, USA)" },
    { code: "ORD", name: "O'Hare International Airport (Chicago, USA)" },
    { code: "DFW", name: "Dallas/Fort Worth International Airport (Texas, USA)" },
    { code: "MIA", name: "Miami International Airport (Florida, USA)" },
    { code: "ATL", name: "Hartsfield-Jackson Atlanta International Airport (Georgia, USA)" },
    { code: "SFO", name: "San Francisco International Airport (California, USA)" },
    { code: "IAD", name: "Dulles International Airport (Washington D.C., USA)" },
    { code: "BOS", name: "Boston Logan International Airport (Massachusetts, USA)" },
    { code: "SEA", name: "Seattle-Tacoma International Airport (Washington, USA)" },
    { code: "IAH", name: "George Bush Intercontinental Airport (Houston, Texas, USA)" },
    { code: "MCO", name: "Orlando International Airport (Florida, USA)" },
    { code: "LAS", name: "Harry Reid International Airport (Las Vegas, Nevada, USA)" },
    { code: "DEN", name: "Denver International Airport (Colorado, USA)" },
    { code: "PHX", name: "Phoenix Sky Harbor International Airport (Arizona, USA)" },
    { code: "DTW", name: "Detroit Metropolitan Airport (Michigan, USA)" },
    { code: "MSP", name: "Minneapolis-Saint Paul International Airport (Minnesota, USA)" },
    { code: "CLT", name: "Charlotte Douglas International Airport (North Carolina, USA)" },

    // === CANADA ===
    { code: "YYZ", name: "Toronto Pearson International Airport (Canada)" },
    { code: "YVR", name: "Vancouver International Airport (Canada)" },
    { code: "YUL", name: "Montréal-Trudeau International Airport (Canada)" },
    { code: "YYC", name: "Calgary International Airport (Canada)" },
    { code: "YEG", name: "Edmonton International Airport (Canada)" },
    { code: "YOW", name: "Ottawa Macdonald-Cartier Airport (Canada)" },

    // === CHINA & EAST ASIA ===
    { code: "PEK", name: "Beijing Capital International Airport (China)" },
    { code: "PKX", name: "Beijing Daxing International Airport (China)" },
    { code: "PVG", name: "Shanghai Pudong International Airport (China)" },
    { code: "CAN", name: "Guangzhou Baiyun International Airport (China)" },
    { code: "CTU", name: "Chengdu Shuangliu International Airport (China)" },
    { code: "SZX", name: "Shenzhen投入 International Airport (China)" },
    { code: "HKG", name: "Hong Kong International Airport (Hong Kong)" },
    { code: "NRT", name: "Narita International Airport (Tokyo, Japan)" },
    { code: "HND", name: "Haneda Airport (Tokyo, Japan)" },
    { code: "KIX", name: "Kansai International Airport (Osaka, Japan)" },
    { code: "ICN", name: "Incheon International Airport (Seoul, South Korea)" },
    { code: "TPE", name: "Taiwan Taoyuan International Airport (Taiwan)" },

    // === SOUTHEAST ASIA & HOLIDAY HOTSPOTS ===
    { code: "KUL", name: "Kuala Lumpur International Airport (Malaysia)" },
    { code: "SIN", name: "Singapore Changi Airport (Singapore)" },
    { code: "BKK", name: "Suvarnabhumi Airport (Bangkok, Thailand)" },
    { code: "HKT", name: "Phuket International Airport (Thailand)" },
    { code: "CGK", name: "Soekarno-Hatta International Airport (Jakarta, Indonesia)" },
    { code: "DPS", name: "Ngurah Rai International Airport (Bali, Indonesia)" },
    { code: "MLE", name: "Velana International Airport (Malé, Maldives)" },
    { code: "MNL", name: "Ninoy Aquino International Airport (Manila, Philippines)" },
    { code: "CEB", name: "Mactan-Cebu International Airport (Philippines)" },
    { code: "SGN", name: "Tan Son Nhat International Airport (Ho Chi Minh City, Vietnam)" },

    // === EUROPE (MAJOR ALLIES & HUBS) ===
    { code: "IST", name: "Istanbul Airport (Turkey)" },
    { code: "SAW", name: "Sabiha Gökçen International Airport (Istanbul, Turkey)" },
    { code: "ESB", name: "Esenboğa Airport (Ankara, Turkey)" },
    { code: "AYT", name: "Antalya Airport (Turkey)" },
    { code: "CDG", name: "Charles de Gaulle Airport (Paris, France)" },
    { code: "ORY", name: "Paris Orly Airport (France)" },
    { code: "AMS", name: "Amsterdam Airport Schiphol (Netherlands)" },
    { code: "FRA", name: "Frankfurt Airport (Germany)" },
    { code: "MUC", name: "Munich Airport (Germany)" },
    { code: "FCO", name: "Leonardo da Vinci–Fiumicino Airport (Rome, Italy)" },
    { code: "MXP", name: "Milan Malpensa Airport (Italy)" },
    { code: "MAD", name: "Adolfo Suárez Madrid–Barajas Airport (Spain)" },
    { code: "BCN", name: "Barcelona-El Prat Airport (Spain)" },
    { code: "ZRH", name: "Zurich Airport (Switzerland)" },
    { code: "VIE", name: "Vienna International Airport (Austria)" },
    { code: "BRU", name: "Brussels Airport (Belgium)" },
    { code: "DUB", name: "Dublin Airport (Ireland)" },
    { code: "CPH", name: "Copenhagen Airport (Denmark)" },
    { code: "ARN", name: "Stockholm Arlanda Airport (Sweden)" },
    { code: "OSL", name: "Oslo Airport Gardermoen (Norway)" },
    { code: "HEL", name: "Helsinki Airport (Finland)" },
    { code: "WAW", name: "Warsaw Chopin Airport (Poland)" },
    { code: "ATH", name: "Athens International Airport (Greece)" },
    { code: "LIS", name: "Lisbon Humberto Delgado Airport (Portugal)" },

    // === AUSTRALIA & NEW ZEALAND ===
    { code: "SYD", name: "Sydney Kingsford Smith Airport (Australia)" },
    { code: "MEL", name: "Melbourne Airport (Australia)" },
    { code: "BNE", name: "Brisbane Airport (Australia)" },
    { code: "PER", name: "Perth Airport (Australia)" },
    { code: "ADL", name: "Adelaide Airport (Australia)" },
    { code: "AKL", name: "Auckland Airport (New Zealand)" },
    { code: "WLG", name: "Wellington International Airport (New Zealand)" },
    { code: "CHC", name: "Christchurch International Airport (New Zealand)" },

    // === AFRICA ===
    { code: "CAI", name: "Cairo International Airport (Egypt)" },
    { code: "JNB", name: "O.R. Tambo International Airport (Johannesburg, South Africa)" },
    { code: "CPT", name: "Cape Town International Airport (South Africa)" },
    { code: "CMN", name: "Mohammed V International Airport (Casablanca, Morocco)" },
    { code: "ADD", name: "Addis Ababa Bole International Airport (Ethiopia)" },
    { code: "NBO", name: "Jomo Kenyatta International Airport (Nairobi, Kenya)" }
];

document.addEventListener('DOMContentLoaded', () => {
    const airportSearch = document.getElementById('airportSearch');
    const airportResults = document.getElementById('airportResults');
    const destinationSearch = document.getElementById('destinationSearch');
    const destinationResults = document.getElementById('destinationResults');
    const btnSwapAirports = document.getElementById('btnSwapAirports');
    
    const departureDateInput = document.getElementById('departureDate');
    const returnDateInput = document.getElementById('returnDate');
    const returnDateContainer = document.getElementById('returnDateContainer');
    
    const btnReturn = document.getElementById('btnReturn');
    const btnOneWay = document.getElementById('btnOneWay');
    const btnExecuteSearch = document.getElementById('btnExecuteSearch');

    // --- 1. Date Controls Logic Configuration ---
    const today = new Date();
    const formatDate = (dateObj) => dateObj.toISOString().split('T')[0];
    departureDateInput.min = formatDate(today);
    
    const defaultDeparture = new Date();
    defaultDeparture.setDate(today.getDate() + 1); // Tomorrow
    const defaultReturn = new Date();
    defaultReturn.setDate(today.getDate() + 8); // 1 Week later
    
    departureDateInput.value = formatDate(defaultDeparture);
    returnDateInput.value = formatDate(defaultReturn);
    returnDateInput.min = departureDateInput.value;

    departureDateInput.addEventListener('change', function() {
        returnDateInput.min = this.value;
        if (returnDateInput.value < this.value) {
            returnDateInput.value = this.value;
        }
    });

    // --- 2. Tab Selection Actions ---
    btnOneWay.addEventListener('click', () => {
        btnOneWay.classList.add('active');
        btnReturn.classList.remove('active');
        returnDateContainer.classList.add('hidden-element');
    });

    btnReturn.addEventListener('click', () => {
        btnReturn.classList.add('active');
        btnOneWay.classList.remove('active');
        returnDateContainer.classList.remove('hidden-element');
    });

    // --- 3. Robust Search Autocomplete Engine ---
    function configureAutocomplete(inputElement, dropdownElement) {
        inputElement.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();
            dropdownElement.innerHTML = '';
            if (query.length < 1) return;

            // Search matches codes, airport names, or full country strings
            const matches = worldAirports.filter(airport => 
                airport.name.toLowerCase().includes(query) || 
                airport.code.toLowerCase().includes(query)
            );

            matches.forEach(airport => {
                const item = document.createElement('div');
                item.classList.add('airport-item');
                item.innerHTML = `<strong>${airport.code}</strong> - ${airport.name}`;
                
                item.addEventListener('click', function() {
                    inputElement.value = `${airport.name} (${airport.code})`;
                    dropdownElement.innerHTML = '';
                });
                dropdownElement.appendChild(item);
            });
        });
    }

    configureAutocomplete(airportSearch, airportResults);
    configureAutocomplete(destinationSearch, destinationResults);

    // Close Dropdowns on background clicks
    document.addEventListener('click', (e) => {
        if (e.target !== airportSearch) airportResults.innerHTML = '';
        if (e.target !== destinationSearch) destinationResults.innerHTML = '';
    });

    // --- 4. Inter-change Field Swapper ---
    btnSwapAirports.addEventListener('click', () => {
        const temp = airportSearch.value;
        airportSearch.value = destinationSearch.value;
        destinationSearch.value = temp;
    });

    // --- 5. Message Transmitter ---
    btnExecuteSearch.addEventListener('click', () => {
        const from = airportSearch.value.trim() || "Unspecified Departure";
        const to = destinationSearch.value.trim() || "Unspecified Destination";
        const deptDate = departureDateInput.value;
        const isReturn = btnReturn.classList.contains('active');
        const retDate = isReturn ? returnDateInput.value : "One-Way Itinerary";

        const messageText = `✨ *Flight Package Inquiry | Umrah Travels UK* ✨\n\n` +
                            `🛫 *From:* ${from}\n` +
                            `🛬 *To:* ${to}\n` +
                            `📅 *Departure:* ${deptDate}\n` +
                            `📅 *Return:* ${retDate}`;

        const businessPhone = "442070000000";
        window.open(`https://wa.me/${businessPhone}?text=${encodeURIComponent(messageText)}`, '_blank');
    });
});
// Database of 196 Global Nations for Nationality Dropdowns
const lookupNationsList = [
    "United Kingdom", "Pakistan", "Saudi Arabia", "India", "Bangladesh", "United States", "Canada", "Australia", "New Zealand", "United Arab Emirates",
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua & Barbuda", "Argentina", "Armenia", "Austria", "Azerbaijan",
    "Bahamas", "Bahrain", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi",
    "Cabo Verde", "Cambodia", "Cameroon", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic",
    "Denmark", "Djibouti", "Dominica", "Dominican Republic", "East Timor", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia",
    "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana",
    "Haiti", "Honduras", "Hungary", "Iceland", "Indonesia", "Iran", "Iraq", "Ireland", "Italy", "Ivory Coast",
    "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
    "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar",
    "Namibia", "Nauru", "Nepal", "Netherlands", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway",
    "Oman", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal",
    "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts & Nevis", "Saint Lucia", "Samoa", "San Marino", "Sao Tome & Principe", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria",
    "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Togo", "Tonga", "Trinidad & Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
    "Uganda", "Ukraine", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

document.addEventListener('DOMContentLoaded', () => {
    const glassForm = document.getElementById('luxuryQuoteForm');
    if (!glassForm) return;

    // Interface Elements Interlocking Links
    const numPassengers = document.getElementById('numPassengers');
    const numChildren = document.getElementById('numChildren');
    const childAgesContainer = document.getElementById('childAgesContainer');
    
    const quoteAirport = document.getElementById('quoteAirport');
    const quoteAirportDropdown = document.getElementById('quoteAirportDropdown');
    
    const stayNightsSelect = document.getElementById('stayNights');
    const quoteDate = document.getElementById('quoteDate');
    const nationalityFieldWrapper = document.getElementById('nationalityFieldWrapper');

    let bulkNationalitiesData = [];

    // --- 1. Dynamic Nights Builder Array Generator (1 to 30 Nights) ---
    for (let i = 1; i <= 30; i++) {
        const optionNode = document.createElement('option');
        optionNode.value = `${i} Night${i > 1 ? 's' : ''}`;
        optionNode.textContent = `${i} Night${i > 1 ? 's' : ''}`;
        if (i === 7) optionNode.selected = true; // Default to 7 nights
        stayNightsSelect.appendChild(optionNode);
    }

    // Restrict calendar selector to today or later dates
    quoteDate.min = new Date().toISOString().split('T')[0];

    // --- 2. Dynamic Child Age Selector Generation Engine ---
    numChildren.addEventListener('change', function() {
        const totalChildren = parseInt(this.value);
        childAgesContainer.innerHTML = '';
        
        if (totalChildren > 0) {
            childAgesContainer.classList.remove('hidden-element');
            for (let i = 1; i <= totalChildren; i++) {
                const itemWrapper = document.createElement('div');
                itemWrapper.innerHTML = `
                    <select class="child-age-item" required>
                        <option value="" disabled selected>Child ${i} Age</option>
                        <option value="Infant (Under 1 Year)">Infant (&lt;1)</option>
                        ${Array.from({length: 11}, (_, index) => `<option value="${index + 1} Years Old">${index + 1} Years</option>`).join('')}
                    </select>
                `;
                childAgesContainer.appendChild(itemWrapper.children[0]);
            }
        } else {
            childAgesContainer.classList.add('hidden-element');
        }
    });

    // --- 3. Airport Autocomplete Dropdown (With Flexible Default) ---
    const localAirportsSource = typeof worldAirports !== 'undefined' ? worldAirports : [
        { code: "LHR", name: "London Heathrow Airport (United Kingdom)" },
        { code: "LGW", name: "London Gatwick Airport (United Kingdom)" },
        { code: "MAN", name: "Manchester Airport (United Kingdom)" },
        { code: "BHX", name: "Birmingham Airport (United Kingdom)" },
        { code: "ISB", name: "Islamabad International Airport (Pakistan)" },
        { code: "JED", name: "King Abdulaziz International Airport (Jeddah, Saudi Arabia)" }
    ];

    quoteAirport.addEventListener('input', function() {
        const queryTerm = this.value.toLowerCase().trim();
        quoteAirportDropdown.innerHTML = '';
        
        // Permanent top choice entry element shortcut pathway
        const flexShortcut = document.createElement('div');
        flexShortcut.className = 'glass-dropdown-item';
        flexShortcut.innerHTML = `✨ <strong>Flexible / Any UK Airport</strong>`;
        flexShortcut.addEventListener('click', () => {
            quoteAirport.value = "Flexible / Any UK Airport";
            quoteAirportDropdown.innerHTML = '';
        });
        quoteAirportDropdown.appendChild(flexShortcut);

        if (queryTerm.length < 1) return;

        const dynamicMatches = localAirportsSource.filter(item => 
            item.name.toLowerCase().includes(queryTerm) || 
            item.code.toLowerCase().includes(queryTerm)
        );

        dynamicMatches.forEach(item => {
            const rowDiv = document.createElement('div');
            rowDiv.className = 'glass-dropdown-item';
            rowDiv.innerHTML = `✈️ <strong>${item.code}</strong> - ${item.name}`;
            rowDiv.addEventListener('click', () => {
                quoteAirport.value = `${item.name} (${item.code})`;
                quoteAirportDropdown.innerHTML = '';
            });
            quoteAirportDropdown.appendChild(rowDiv);
        });
    });

    // --- 4. Dynamic Multi-Nationality System Wrapper (Activates at 3+ PAX) ---
    function balanceNationalitiesUI() {
        // Checking passenger count selection
        const valText = numPassengers.value || "";
        const totalPax = parseInt(valText) || 0;
        
        // If "5+ Passengers" or a number 3 or greater is chosen
        if (totalPax >= 3 || valText.includes('5+')) {
            nationalityFieldWrapper.innerHTML = `
                <div class="multi-nat-container-box">
                    <select id="bulkNatSelector">
                        <option value="" disabled selected>Add Nationalities...</option>
                        ${lookupNationsList.map(item => `<option value="${item}">${item}</option>`).join('')}
                    </select>
                    <div id="pillsDisplayRow" class="pills-display-row"></div>
                </div>
            `;
            
            const bulkNatSelector = document.getElementById('bulkNatSelector');
            const pillsDisplayRow = document.getElementById('pillsDisplayRow');
            
            refreshPillsUI(pillsDisplayRow);

            bulkNatSelector.addEventListener('change', function() {
                if (this.value && !bulkNationalitiesData.includes(this.value)) {
                    bulkNationalitiesData.push(this.value);
                    refreshPillsUI(pillsDisplayRow);
                }
                this.value = "";
            });
        } else {
            // Falls back to standard single select layout if passengers are 1 or 2
            nationalityFieldWrapper.innerHTML = `
                <select id="passengerNationality" required>
                    <option value="" disabled selected>Passenger Nationality</option>
                    ${lookupNationsList.map(item => `<option value="${item}" ${bulkNationalitiesData[0] === item ? 'selected' : ''}>${item}</option>`).join('')}
                </select>
            `;
        }
    }

    function refreshPillsUI(containerElement) {
        containerElement.innerHTML = bulkNationalitiesData.length === 0 
            ? `<span style="color:#999; font-size:0.82rem;">Select multiple nationalities above...</span>` 
            : '';
            
        bulkNationalitiesData.forEach((nation, positionIndex) => {
            const pillSpan = document.createElement('div');
            pillSpan.className = 'country-tag-pill';
            pillSpan.innerHTML = `${nation} <b data-id="${positionIndex}">✕</b>`;
            
            pillSpan.querySelector('b').addEventListener('click', function() {
                const indexToRemove = parseInt(this.getAttribute('data-id'));
                bulkNationalitiesData.splice(indexToRemove, 1);
                refreshPillsUI(containerElement);
            });
            containerElement.appendChild(pillSpan);
        });
    }

    numPassengers.addEventListener('change', balanceNationalitiesUI);
    balanceNationalitiesUI(); // Run setup initial configuration baseline state

    // Close flyout panel if clicking elsewhere on screen
    document.addEventListener('click', (event) => {
        if (event.target !== quoteAirport) quoteAirportDropdown.innerHTML = '';
    });

    // --- 5. Final WhatsApp Message Dispatch Engine ---
    glassForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Accumulate child age dropdown configurations
        const childAgesPickers = document.querySelectorAll('.child-age-item');
        let parsedAges = [];
        childAgesPickers.forEach(el => { if (el.value) parsedAges.push(el.value); });

        // Evaluate nationality text data
        let finalNationalitySummary = "";
        const standardDropdown = document.getElementById('passengerNationality');
        
        if (standardDropdown) {
            finalNationalitySummary = standardDropdown.value || "Not Indicated";
        } else {
            finalNationalitySummary = bulkNationalitiesData.length > 0 ? bulkNationalitiesData.join(', ') : "None Provided";
            if (bulkNationalitiesData.length === 0) {
                alert("Please select at least one passenger nationality profile country tag.");
                return;
            }
        }

        // Format clean data log text structure
        const compiledMessageText = 
            `🕌 *UMRAH TRAVELS UK | CUSTOM QUOTE INQUIRY* 🕌\n` +
            `--------------------------------------------------\n` +
            `👥 *Total Passengers:* ${numPassengers.value}\n` +
            `👶 *Children Count:* ${numChildren.value} ${parsedAges.length > 0 ? `(Ages: ${parsedAges.join(', ')})` : ''}\n` +
            `🛫 *Departure Hub:* ${quoteAirport.value}\n` +
            `📍 *Destination:* ${document.getElementById('quoteDestination').value}\n` +
            `📅 *Departure Date:* ${quoteDate.value}\n` +
            `🌙 *Length of Stay:* ${stayNightsSelect.value}\n` +
            `🌍 *Nationalities:* ${finalNationalitySummary}\n` +
            `📞 *Contact Number:* ${document.getElementById('customerPhone').value}\n` +
            `📧 *Email Address:* ${document.getElementById('customerEmail').value}\n` +
            `🕒 *Callback Window:* ${document.getElementById('preferredTime').value}`;

        const dynamicTargetPhone = "442070000000"; // Your actual business phone number link line
        window.open(`https://wa.me/${dynamicTargetPhone}?text=${encodeURIComponent(compiledMessageText)}`, '_blank');
    });
});
// ==========================================================================
// --- INTERACTIVE STEP-BY-STEP UMRAH GUIDE ACCORDION ---
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // 1. Select all the accordion buttons exactly from your HTML classes
    const accordionHeaders = document.querySelectorAll(".accordion-header");

    accordionHeaders.forEach(button => {
        button.addEventListener("click", (e) => {
            // Prevent standard button behavior from glitching the layout
            e.preventDefault(); 
            
            const accordionItem = button.parentElement; // The container .accordion-item
            const contentBlock = accordionItem.querySelector(".accordion-content"); // The text section
            const arrowIcon = button.querySelector(".icon-chevron"); // The tiny arrow

            // 2. Clear out any other open panels so only one stays open at a time
            document.querySelectorAll(".accordion-item").forEach(item => {
                if (item !== accordionItem && item.classList.contains("active")) {
                    item.classList.remove("active");
                    item.querySelector(".accordion-content").style.maxHeight = null;
                    item.querySelector(".icon-chevron").style.transform = "rotate(0deg)";
                }
            });

            // 3. Toggle the panel visibility smoothly
            accordionItem.classList.toggle("active");

            if (accordionItem.classList.contains("active")) {
                // Read the actual inner content size and smoothly slide it open
                contentBlock.style.maxHeight = contentBlock.scrollHeight + "px";
                arrowIcon.style.transform = "rotate(180deg)"; // Turns the arrow upside down
            } else {
                contentBlock.style.maxHeight = null;
                arrowIcon.style.transform = "rotate(0deg)";
            }
        });
    });
});