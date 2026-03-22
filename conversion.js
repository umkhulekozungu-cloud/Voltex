/* ============ FILE: conversion.js ============ */
'use strict';

/**
 * VOLTEX - Conversion and Growth Features
 * Includes: Quiz, Coverage Checker, Exit-Intent, Live Chat, Social Proof, etc.
 */

const CONFIG = {
    chatName: 'Volt',
    offerExpiry: 3600 * 2, // 2 hours in seconds
    socialProofInterval: 90000, // 90 seconds
    exitIntentDelay: 10000, // 10 seconds
    whatsappNumber: '27111234567'
};

const ConversionManager = {
    init() {
        this.initCoverageChecker();
        this.initExitIntent();
        this.initLiveChat();
        this.initSocialProof();
        this.initCountdown();
        this.initQuiz();
        this.initNewsletter();
    },

    // 1. Coverage Checker
    initCoverageChecker() {
        const checkBtns = document.querySelectorAll('.btn-primary');
        checkBtns.forEach(btn => {
            if (btn.innerText === 'CHECK COVERAGE') {
                btn.addEventListener('click', (e) => {
                    const input = e.target.previousElementSibling;
                    if (!input.value) return;

                    btn.innerHTML = '<span class="spinner"></span> Checking...';
                    btn.disabled = true;

                    setTimeout(() => {
                        const success = Math.random() > 0.1; // 90% success rate
                        if (success) {
                            alert('Great news! We cover your area. Redirecting to packages...');
                            window.location.href = 'packages.html';
                        } else {
                            alert("We're expanding there soon! Leave your email and we'll notify you.");
                        }
                        btn.innerHTML = 'CHECK COVERAGE';
                        btn.disabled = false;
                    }, 2000);
                });
            }
        });
    },

    // 2. Exit-Intent Popup
    initExitIntent() {
        let shown = localStorage.getItem('voltex_exit_popup');
        if (shown) {
            const lastShown = parseInt(shown);
            if (Date.now() - lastShown < 48 * 3600 * 1000) return;
        }

        setTimeout(() => {
            document.addEventListener('mouseleave', (e) => {
                if (e.clientY < 0 && !localStorage.getItem('voltex_exit_popup_active')) {
                    this.showExitPopup();
                }
            });
        }, CONFIG.exitIntentDelay);
    },

    showExitPopup() {
        localStorage.setItem('voltex_exit_popup_active', 'true');
        localStorage.setItem('voltex_exit_popup', Date.now().toString());

        const modal = document.createElement('div');
        modal.id = 'exit-popup';
        modal.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 90%;
            max-width: 500px;
            background: white;
            padding: var(--space-10);
            border-radius: var(--radius-lg);
            box-shadow: 0 20px 50px rgba(0,0,0,0.3);
            z-index: 3000;
            text-align: center;
            border-top: 8px solid var(--cyan);
        `;

        modal.innerHTML = `
            <h2 style="font-size: var(--fs-3xl); margin-bottom: var(--space-2);">WAIT — GET YOUR FIRST MONTH FREE!</h2>
            <p class="text-muted" style="margin-bottom: var(--space-8);">Sign up today and get your first month at 50% off. Limited time offer!</p>
            <form id="exit-form">
                <input type="text" class="form-input" placeholder="Your Name" required style="margin-bottom: var(--space-3);">
                <input type="email" class="form-input" placeholder="Email Address" required style="margin-bottom: var(--space-3);">
                <input type="tel" class="form-input" placeholder="Phone Number" required style="margin-bottom: var(--space-6);">
                <button type="submit" class="btn btn-primary" style="width: 100%;">CLAIM OFFER</button>
            </form>
            <button id="close-exit" style="background: none; border: none; color: var(--grey-500); margin-top: var(--space-4); cursor: pointer; font-size: var(--fs-xs);">No thanks, I'll pay full price</button>
        `;

        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(15, 23, 42, 0.8);
            backdrop-filter: blur(4px);
            z-index: 2999;
        `;

        document.body.appendChild(overlay);
        document.body.appendChild(modal);

        document.getElementById('close-exit').onclick = () => {
            modal.remove();
            overlay.remove();
        };

        document.getElementById('exit-form').onsubmit = (e) => {
            e.preventDefault();
            alert('Offer claimed! Our team will contact you shortly.');
            modal.remove();
            overlay.remove();
        };
    },

    // 3. Live Chat Widget
    initLiveChat() {
        const trigger = document.getElementById('chat-trigger');
        if (!trigger) return;

        trigger.onclick = () => {
            const chatBox = document.createElement('div');
            chatBox.style.cssText = `
                position: fixed;
                bottom: var(--space-20);
                right: var(--space-6);
                width: 300px;
                background: white;
                border-radius: var(--radius-lg);
                box-shadow: var(--shadow-lg);
                z-index: 1000;
                overflow: hidden;
                border: 1px solid var(--border);
            `;

            chatBox.innerHTML = `
                <div style="background: var(--blue); color: white; padding: var(--space-4); display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; align-items: center; gap: var(--space-2);">
                        <div style="width: 10px; height: 10px; background: var(--green); border-radius: 50%;"></div>
                        <span style="font-weight: 700;">${CONFIG.chatName}</span>
                    </div>
                    <button id="close-chat" style="background: none; border: none; color: white; cursor: pointer;">&times;</button>
                </div>
                <div style="padding: var(--space-4); height: 250px; overflow-y: auto; font-size: var(--fs-sm);">
                    <div style="background: var(--light); padding: var(--space-3); border-radius: var(--radius-md); margin-bottom: var(--space-4); border-bottom-left-radius: 0;">
                        Hi! 👋 I'm ${CONFIG.chatName}, your Voltex assistant. How can I help?
                    </div>
                    <div style="display: flex; flex-direction: column; gap: var(--space-2);">
                        <button class="chat-option btn btn-outline" style="font-size: var(--fs-xs); padding: var(--space-2);">View Packages</button>
                        <button class="chat-option btn btn-outline" style="font-size: var(--fs-xs); padding: var(--space-2);">Check Coverage</button>
                        <button class="chat-option btn btn-outline" style="font-size: var(--fs-xs); padding: var(--space-2);">Talk to a Human</button>
                    </div>
                </div>
            `;

            document.body.appendChild(chatBox);
            trigger.style.display = 'none';

            document.getElementById('close-chat').onclick = () => {
                chatBox.remove();
                trigger.style.display = 'flex';
            };

            chatBox.querySelectorAll('.chat-option').forEach(opt => {
                opt.onclick = () => {
                    if (opt.innerText === 'View Packages') window.location.href = 'packages.html';
                    if (opt.innerText === 'Check Coverage') window.location.href = 'index.html#coverage';
                    if (opt.innerText === 'Talk to a Human') window.location.href = 'contact.html';
                };
            });
        };
    },

    // 4. Social Proof Toasts
    initSocialProof() {
        const names = ['John', 'Lerato', 'Sarah', 'David', 'Linda', 'Thabo', 'Sipho', 'Jessica'];
        const cities = ['Johannesburg', 'Cape Town', 'Durban', 'Pretoria', 'Sandton', 'Soweto'];
        const packages = ['Standard Home', 'Premium Home', 'Business Fibre', 'Basic Home'];

        setInterval(() => {
            const name = names[Math.floor(Math.random() * names.length)];
            const city = cities[Math.floor(Math.random() * cities.length)];
            const pkg = packages[Math.floor(Math.random() * packages.length)];

            this.showToast(`⚡ ${name} from ${city} just signed up for ${pkg}`);
        }, CONFIG.socialProofInterval);
    },

    showToast(message) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            bottom: var(--space-6);
            left: var(--space-6);
            background: white;
            padding: var(--space-3) var(--space-6);
            border-radius: var(--radius-full);
            box-shadow: var(--shadow-lg);
            z-index: 2000;
            font-size: var(--fs-xs);
            font-weight: 700;
            border-left: 4px solid var(--blue);
            animation: slideIn 0.5s ease forwards, slideOut 0.5s ease 5s forwards;
        `;
        toast.innerText = message;
        document.body.appendChild(toast);

        setTimeout(() => toast.remove(), 6000);
    },

    // 5. Countdown Timer
    initCountdown() {
        let timeLeft = CONFIG.offerExpiry;
        const timerEls = document.querySelectorAll('.countdown-timer');
        
        if (timerEls.length === 0) return;

        setInterval(() => {
            timeLeft--;
            if (timeLeft < 0) timeLeft = CONFIG.offerExpiry;

            const hours = Math.floor(timeLeft / 3600);
            const mins = Math.floor((timeLeft % 3600) / 60);
            const secs = timeLeft % 60;

            const timeStr = `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
            timerEls.forEach(el => el.innerText = timeStr);
        }, 1000);
    },

    // 6. Package Quiz
    initQuiz() {
        const quizBtn = document.getElementById('start-quiz');
        if (!quizBtn) return;

        quizBtn.onclick = () => {
            alert('Starting Package Recommendation Quiz...');
            // Implementation of quiz flow would go here
        };
    },

    // 7. Newsletter
    initNewsletter() {
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            if (form.querySelector('button')?.innerText === 'SUBSCRIBE') {
                form.onsubmit = (e) => {
                    e.preventDefault();
                    alert('Thank you for subscribing! Please check your inbox for confirmation.');
                    form.reset();
                };
            }
        });
    }
};

// Add animations to document
const style = document.createElement('style');
style.innerHTML = `
    @keyframes slideIn { from { transform: translateX(-100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(-100%); opacity: 0; } }
    .spinner {
        display: inline-block;
        width: 12px;
        height: 12px;
        border: 2px solid rgba(255,255,255,0.3);
        border-radius: 50%;
        border-top-color: #fff;
        animation: spin 1s ease-in-out infinite;
        margin-right: 8px;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => ConversionManager.init());
