// ==========================================
// UPDATED NAVBAR LOGIC (navbar.js)
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');

        // 1. Sticky Shadow Effect on Scroll
            window.addEventListener('scroll', () => {
                    if (window.scrollY > 20) {
                                navbar.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.05)';
                                        } else {
                                                    navbar.style.boxShadow = 'none';
                                                            }
                                                                });

                                                                    // 2. Profile Link Smart Routing
                                                                        // Agar user logged in hai, toh Profile par click karne se profile.html khulega.
                                                                            // Agar logged out hai, toh login.html khulega.
                                                                                const user = Auth.getUser();
                                                                                    const profileLink = document.getElementById('nav-profile-link');
                                                                                        
                                                                                            if (profileLink) {
                                                                                                    if (user) {
                                                                                                                profileLink.href = 'profile.html';
                                                                                                                        } else {
                                                                                                                                    profileLink.href = 'login.html';
                                                                                                                                            }
                                                                                                                                                }
                                                                                                                                                });
                                                                                                                                                