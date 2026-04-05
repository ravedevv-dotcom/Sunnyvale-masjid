
// Firebase Configuration
const firebaseConfig = {
  projectId: "gen-lang-client-0490173530",
  appId: "1:824408439144:web:1572dffbb628494f28fedd",
  apiKey: "AIzaSyBhLhR4-yqBBo2jlRfV6xGWIjUjz_7l7b0",
  authDomain: "gen-lang-client-0490173530.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-d105face-2ae3-456c-a75a-c929944b6195",
  storageBucket: "gen-lang-client-0490173530.firebasestorage.app",
  messagingSenderId: "824408439144",
  measurementId: ""
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Constants
const BANK_DETAILS = [
  { bank: "ZENITH BANK", accountNumber: "1012828460", accountName: "Sunnyvale Homes Muslim Community Masjid" },
  { bank: "JAIZ BANK", accountNumber: "0001788527", accountName: "Sunnyvale Homes Muslim Community Masjid" },
  { bank: "AEDC (Electricity Credit)", accountNumber: "0195130015108", accountName: "Meter Number" }
];
const CONTACT_PHONES = ["08034135325", "08032873089"];
const MOSQUE_EMAIL = "sunnyvalemosque@gmail.com";

// State
let currentUser = null;
let currentTheme = localStorage.getItem('theme') || 'light';
let currentPage = 'home';
let isMobileMenuOpen = false;

// Theme Management
function setTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
    render();
}

function toggleTheme() {
    setTheme(currentTheme === 'light' ? 'dark' : 'light');
}

// Routing
function navigate(page) {
    currentPage = page;
    isMobileMenuOpen = false;
    window.scrollTo(0, 0);
    render();
}

// Auth Listeners
auth.onAuthStateChanged(user => {
    currentUser = user;
    if (user) {
        const localUser = JSON.parse(localStorage.getItem('user_data') || '{}');
        currentUser.name = localUser.name || user.displayName || 'Member';
    }
    render();
});

// Components
const Navbar = () => `
    <nav class="bg-primary text-white sticky top-0 z-50 shadow-md transition-colors duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <div class="flex items-center">
                    <a href="#" onclick="navigate('home')" class="flex-shrink-0 flex items-center gap-2">
                        <div class="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-primary font-bold text-xl">S</div>
                        <span class="font-bold text-lg hidden sm:block">Sunnyvale Masjid</span>
                    </a>
                </div>
                <div class="hidden md:flex items-center space-x-4">
                    <a href="#" onclick="navigate('home')" class="px-3 py-2 rounded-md text-sm font-medium hover:bg-white/10">Home</a>
                    <a href="#" onclick="navigate('about')" class="px-3 py-2 rounded-md text-sm font-medium hover:bg-white/10">About</a>
                    <a href="#" onclick="navigate('school')" class="px-3 py-2 rounded-md text-sm font-medium hover:bg-white/10">School</a>
                    <a href="#" onclick="navigate('donate')" class="px-3 py-2 rounded-md text-sm font-medium hover:bg-white/10">Donate</a>
                    
                    <button onclick="toggleTheme()" class="p-2 rounded-full hover:bg-white/10 ml-2">
                        ${currentTheme === 'light' ? '<i data-lucide="moon"></i>' : '<i data-lucide="sun"></i>'}
                    </button>

                    ${currentUser ? `
                        <div class="flex items-center gap-4 ml-4 pl-4 border-l border-white/20">
                            <a href="#" onclick="navigate('profile')" class="flex items-center gap-2 text-sm font-medium hover:text-accent">
                                <i data-lucide="user"></i> ${currentUser.name}
                            </a>
                            <button onclick="handleLogout()" class="p-2 rounded-full hover:bg-white/10"><i data-lucide="log-out"></i></button>
                        </div>
                    ` : `
                        <a href="#" onclick="navigate('auth')" class="ml-4 bg-accent text-primary px-4 py-2 rounded-md text-sm font-bold hover:bg-opacity-90">Login / Sign Up</a>
                    `}
                </div>
                <div class="md:hidden flex items-center gap-2">
                    <button onclick="toggleTheme()" class="p-2 rounded-md hover:bg-white/10">
                        ${currentTheme === 'light' ? '<i data-lucide="moon"></i>' : '<i data-lucide="sun"></i>'}
                    </button>
                    <button onclick="toggleMobileMenu()" class="p-2 rounded-md hover:bg-white/10">
                        ${isMobileMenuOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>'}
                    </button>
                </div>
            </div>
        </div>
        ${isMobileMenuOpen ? `
            <div class="md:hidden bg-primary border-t border-white/10 px-2 pt-2 pb-3 space-y-1">
                <a href="#" onclick="navigate('home')" class="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10">Home</a>
                <a href="#" onclick="navigate('about')" class="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10">About</a>
                <a href="#" onclick="navigate('school')" class="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10">School</a>
                <a href="#" onclick="navigate('donate')" class="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10">Donate</a>
                ${currentUser ? `
                    <a href="#" onclick="navigate('dashboard')" class="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10">Dashboard</a>
                    <a href="#" onclick="handleLogout()" class="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10">Logout</a>
                ` : `
                    <a href="#" onclick="navigate('auth')" class="block px-3 py-2 rounded-md text-base font-medium bg-accent text-primary">Login / Sign Up</a>
                `}
            </div>
        ` : ''}
    </nav>
`;

const Home = () => `
    <div class="flex flex-col">
        <section class="relative h-[80vh] flex items-center justify-center overflow-hidden bg-primary">
            <div class="absolute inset-0 z-0">
                <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2070" class="w-full h-full object-cover opacity-40" />
                <div class="absolute inset-0 bg-gradient-to-b from-primary/60 to-primary/90"></div>
                <div class="absolute inset-0 islamic-pattern"></div>
            </div>
            <div class="relative z-10 max-w-4xl mx-auto px-4 text-center">
                <h1 class="text-4xl md:text-6xl font-bold text-white mb-6">Welcome to <span class="text-accent">Sunnyvale Masjid</span></h1>
                <p class="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">Inspired by the philosophy of Islam, believing in the oneness of Almighty Allah.</p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <button onclick="navigate('donate')" class="bg-accent text-primary px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2">Donate Now <i data-lucide="heart"></i></button>
                    <button onclick="navigate('about')" class="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 flex items-center justify-center gap-2">Learn More <i data-lucide="arrow-right"></i></button>
                </div>
            </div>
        </section>
    </div>
`;

const About = () => `
    <div class="min-h-screen py-12 px-4 bg-background">
        <div class="max-w-4xl mx-auto">
            <h1 class="text-4xl font-bold text-primary dark:text-accent mb-8 text-center">About Sunnyvale Masjid</h1>
            <div class="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-800 space-y-6">
                <p class="text-lg leading-relaxed">We, the Ummah of SUNNYVALE HOMES MUSLIM COMMUNITY collectively and severally inspired by the philosophy of Islam, believing in the oneness of Almighty Allah and the prophet-hood of Muhammad (PBUH).</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                    <div class="p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl">
                        <h3 class="text-xl font-bold text-primary dark:text-accent mb-4">Our Mission</h3>
                        <p class="text-sm">To foster unity among Muslims and non-Muslims within the Sunnyvale Homes Estate and provide Islamic worship and education.</p>
                    </div>
                    <div class="p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl">
                        <h3 class="text-xl font-bold text-primary dark:text-accent mb-4">Our Vision</h3>
                        <p class="text-sm">To build a vibrant, inclusive community grounded in Islamic values and service to humanity.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

const School = () => `
    <div class="min-h-screen py-12 px-4 bg-background">
        <div class="max-w-4xl mx-auto">
            <h1 class="text-4xl font-bold text-primary dark:text-accent mb-8 text-center">Expansion of School</h1>
            <div class="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-800">
                <div class="prose prose-lg dark:prose-invert max-w-none">
                    <h2 class="text-2xl font-bold text-primary dark:text-accent mb-6">A Message from the EXCO</h2>
                    <p class="italic mb-6">"Asalamuallaykum muslim brothers and sisters, we the EXCO members announce the construction of the school as seen when entering the masjid."</p>
                    <p>Building the future of our community through the Alhamideen Academy and the new Islamic Learning Center.</p>
                    <div class="bg-primary/5 dark:bg-accent/5 border-l-4 border-accent p-6 my-8 rounded-r-2xl">
                        <p class="font-bold mb-2">Sadaqah Jariyah</p>
                        <p class="text-sm">"Whoever builds a Mosque in the Duniya, Allah will also build and keep a house for him in the Here After."</p>
                    </div>
                    <button onclick="navigate('donate')" class="bg-accent text-primary px-10 py-4 rounded-xl font-bold hover:scale-105 transition-transform">Donate to Construction</button>
                </div>
            </div>
        </div>
    </div>
`;

const Donate = () => `
    <div class="min-h-screen py-12 px-4 bg-background transition-colors duration-300">
        <div class="max-w-4xl mx-auto">
            <div class="text-center mb-12">
                <h1 class="text-4xl font-bold text-primary dark:text-accent mb-4">Support Sunnyvale Masjid</h1>
                <p class="text-gray-600 dark:text-gray-400">Your generous donations sustain our community.</p>
            </div>
            <div class="bg-red-50 dark:bg-red-900/10 border-2 border-red-100 dark:border-red-900/20 rounded-2xl p-6 mb-10 flex items-start gap-4">
                <i data-lucide="alert-triangle" class="text-red-600"></i>
                <div>
                    <h3 class="text-red-800 dark:text-red-400 font-bold uppercase">Important Notice</h3>
                    <p class="text-red-700 dark:text-red-300">Please transfer manually using the bank details below and then submit a confirmation form.</p>
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                ${BANK_DETAILS.map((item, idx) => `
                    <div class="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 relative group">
                        <h3 class="text-accent font-bold text-sm mb-2 uppercase">${item.bank}</h3>
                        <div class="mb-6">
                            <p class="text-gray-400 text-xs mb-1">Account Number</p>
                            <div class="flex items-center justify-between gap-4">
                                <span class="text-2xl font-bold text-primary dark:text-white font-mono">${item.accountNumber}</span>
                                <button onclick="copyText('${item.accountNumber}')" class="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-accent"><i data-lucide="copy"></i></button>
                            </div>
                        </div>
                        <div>
                            <p class="text-gray-400 text-xs mb-1">Account Name</p>
                            <p class="text-primary dark:text-gray-300 font-medium">${item.accountName}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="text-center">
                <button onclick="navigate('confirm')" class="bg-accent text-primary px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform">Submit Confirmation Form</button>
            </div>
        </div>
    </div>
`;

const Confirm = () => `
    <div class="min-h-screen py-12 px-4 bg-background">
        <div class="max-w-2xl mx-auto">
            <h1 class="text-3xl font-bold text-primary dark:text-accent mb-4 text-center">Confirm Your Donation</h1>
            <div class="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-800">
                <form onsubmit="handleConfirmSubmit(event)" class="space-y-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium mb-1">Full Name</label>
                            <input type="text" id="confirm-name" required class="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-xl outline-none" value="${currentUser?.name || ''}">
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1">Amount (₦)</label>
                            <input type="number" id="confirm-amount" required min="5000" class="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-xl outline-none" placeholder="Min. 5000">
                        </div>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-1">Purpose</label>
                        <select id="confirm-purpose" required class="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-xl outline-none">
                            <option value="">Select Purpose</option>
                            <option value="Monthly Contribution">Monthly Contribution</option>
                            <option value="Masjid Maintenance">Masjid Maintenance</option>
                            <option value="School Construction">School Construction</option>
                        </select>
                    </div>
                    <button type="submit" class="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-opacity-95">Submit Confirmation</button>
                </form>
            </div>
        </div>
    </div>
`;

const Auth = () => `
    <div class="min-h-screen flex items-center justify-center p-4">
        <div class="max-w-md w-full bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-800">
            <h2 class="text-2xl font-bold text-primary dark:text-accent mb-6 text-center">Join Our Community</h2>
            <form onsubmit="handleAuth(event)" class="space-y-4">
                <input type="email" id="auth-email" placeholder="Email" required class="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-xl outline-none">
                <input type="password" id="auth-password" placeholder="Password" required class="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-xl outline-none">
                <button type="submit" class="w-full bg-primary text-white py-4 rounded-xl font-bold">Login / Sign Up</button>
            </form>
        </div>
    </div>
`;

const Profile = () => `
    <div class="min-h-screen py-12 px-4 bg-background">
        <div class="max-w-2xl mx-auto">
            <h1 class="text-3xl font-bold text-primary dark:text-accent mb-8">Your Profile</h1>
            <div class="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-800">
                <form onsubmit="handleProfileUpdate(event)" class="space-y-6">
                    <div>
                        <label class="block text-sm font-medium mb-1">Full Name</label>
                        <input type="text" id="profile-name" class="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-xl outline-none" value="${currentUser?.name || ''}">
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-1">Phone Number</label>
                        <input type="tel" id="profile-phone" class="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-xl outline-none" placeholder="For reminders">
                    </div>
                    <button type="submit" class="w-full bg-primary text-white py-4 rounded-xl font-bold">Save Changes</button>
                </form>
            </div>
        </div>
    </div>
`;

const Dashboard = () => {
    const history = JSON.parse(localStorage.getItem('donation_history') || '[]').filter(d => d.userEmail === currentUser?.email);
    return `
        <div class="min-h-screen py-12 px-4 bg-background">
            <div class="max-w-4xl mx-auto">
                <h1 class="text-3xl font-bold text-primary dark:text-accent mb-8">Welcome, ${currentUser?.name}</h1>
                <div class="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-800">
                    <h2 class="text-xl font-bold mb-6 flex items-center gap-2"><i data-lucide="history"></i> Donation History</h2>
                    ${history.length === 0 ? '<p class="text-gray-500">No donations recorded yet.</p>' : `
                        <div class="space-y-4">
                            ${history.map(d => `
                                <div class="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                    <div>
                                        <p class="font-bold text-primary dark:text-accent">${d.purpose}</p>
                                        <p class="text-xs text-gray-500">${new Date(d.timestamp).toLocaleDateString()}</p>
                                    </div>
                                    <p class="font-bold">₦${Number(d.amount).toLocaleString()}</p>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
            </div>
        </div>
    `;
};

const Footer = () => `
    <footer class="bg-primary text-white pt-12 pb-6 mt-auto">
        <div class="max-w-7xl mx-auto px-4 text-center">
            <h3 class="text-xl font-bold mb-4 text-accent">Sunnyvale Masjid</h3>
            <p class="text-white/70 text-sm mb-6">Sunnyvale Homes Estate, Abuja, Nigeria</p>
            <div class="border-t border-white/10 pt-6">
                <p class="text-xs text-white/50">&copy; ${new Date().getFullYear()} Sunnyvale Homes Muslim Community Association.</p>
            </div>
        </div>
    </footer>
`;

// Handlers
function handleLogout() {
    auth.signOut().then(() => {
        currentUser = null;
        navigate('home');
    });
}

function handleAuth(e) {
    e.preventDefault();
    const email = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-password').value;
    
    auth.signInWithEmailAndPassword(email, password)
        .catch(() => auth.createUserWithEmailAndPassword(email, password))
        .then(() => navigate('home'))
        .catch(err => alert(err.message));
}

function handleConfirmSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('confirm-name').value;
    const amount = document.getElementById('confirm-amount').value;
    const purpose = document.getElementById('confirm-purpose').value;

    if (amount < 5000) {
        alert('Minimum donation is ₦5,000');
        return;
    }

    const history = JSON.parse(localStorage.getItem('donation_history') || '[]');
    const newDonation = {
        id: Date.now().toString(),
        name,
        amount,
        purpose,
        timestamp: new Date().toISOString(),
        userEmail: currentUser?.email
    };
    localStorage.setItem('donation_history', JSON.stringify([newDonation, ...history]));
    
    alert('Donation record saved! Please ensure you have made the transfer.');
    navigate('dashboard');
}

function handleProfileUpdate(e) {
    e.preventDefault();
    const name = document.getElementById('profile-name').value;
    const phone = document.getElementById('profile-phone').value;
    
    localStorage.setItem('user_data', JSON.stringify({ name, phone }));
    if (currentUser) {
        db.collection('reminders').doc(currentUser.email).set({
            email: currentUser.email,
            phone: phone,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
    }
    alert('Profile updated!');
    render();
}

function copyText(text) {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
}

function toggleMobileMenu() {
    isMobileMenuOpen = !isMobileMenuOpen;
    render();
}

// Render Function
function render() {
    const root = document.getElementById('root');
    let content = '';

    switch(currentPage) {
        case 'home': content = Home(); break;
        case 'about': content = About(); break;
        case 'school': content = School(); break;
        case 'donate': content = Donate(); break;
        case 'confirm': content = Confirm(); break;
        case 'auth': content = Auth(); break;
        case 'profile': content = Profile(); break;
        case 'dashboard': content = Dashboard(); break;
        default: content = Home();
    }

    root.innerHTML = `
        <div class="min-h-screen flex flex-col transition-colors duration-300">
            ${Navbar()}
            <main class="flex-grow">${content}</main>
            ${Footer()}
        </div>
    `;

    // Initialize Lucide icons
    lucide.createIcons();
}

// Initial Render
setTheme(currentTheme);
render();
