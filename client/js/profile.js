// ==========================================
// PROFILE DASHBOARD LOGIC (profile.js)
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. ROUTE GUARD: Redirect if not logged in
        const user = Auth.getUser();
            if (!user) {
                    window.location.href = 'login.html';
                            return;
                                }

                                    // 2. Populate User Data
                                        document.getElementById('profile-name').innerText = user.name;
                                            document.getElementById('profile-email').innerText = user.email;
                                                document.getElementById('avatar-initial').innerText = user.name.charAt(0).toUpperCase();

                                                    // Populate Form
                                                        document.getElementById('edit-name').value = user.name;
                                                            document.getElementById('edit-email').value = user.email;

                                                                // 3. Update Form Handler (Mock for now, will connect to backend update route later)
                                                                    document.getElementById('profile-update-form').addEventListener('submit', (e) => {
                                                                            e.preventDefault();
                                                                                    const newName = document.getElementById('edit-name').value;
                                                                                            
                                                                                                    // Update local storage directly for instant UI feel
                                                                                                            const updatedUser = { ...user, name: newName };
                                                                                                                    localStorage.setItem('user', JSON.stringify(updatedUser));
                                                                                                                            
                                                                                                                                    // Update UI
                                                                                                                                            document.getElementById('profile-name').innerText = newName;
                                                                                                                                                    document.getElementById('avatar-initial').innerText = newName.charAt(0).toUpperCase();
                                                                                                                                                            
                                                                                                                                                                    // Update navbar dynamically if it exists
                                                                                                                                                                            const navProfile = document.querySelector('.nav-icons span');
                                                                                                                                                                                    if (navProfile) navProfile.innerText = `Hi, ${newName.split(' ')[0]}`;

                                                                                                                                                                                            alert('Profile updated successfully! ✅');
                                                                                                                                                                                                });
                                                                                                                                                                                                });
                                                                                                                                                                                                