/* ============ FILE: cart.js ============ */
'use strict';

/**
 * VOLTEX - Package Signup and Cart Flow
 * Handles the selection of packages and the signup drawer.
 */

const CartManager = {
    selectedPackage: null,
    selectedAddons: [],
    
    init() {
        this.createDrawer();
        this.bindEvents();
    },

    createDrawer() {
        const drawer = document.createElement('div');
        drawer.id = 'signup-drawer';
        drawer.style.cssText = `
            position: fixed;
            top: 0;
            right: -100%;
            width: 100%;
            max-width: 450px;
            height: 100vh;
            background: white;
            box-shadow: -10px 0 30px rgba(0,0,0,0.1);
            z-index: 2000;
            transition: right 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            overflow-y: auto;
            padding: var(--space-8);
        `;

        drawer.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-8);">
                <h2 style="margin: 0;">Complete Signup</h2>
                <button id="close-drawer" style="background: none; border: none; cursor: pointer; font-size: 24px;">&times;</button>
            </div>
            
            <div id="drawer-content">
                <div class="card" style="background: var(--light); border: 1px solid var(--blue-light); margin-bottom: var(--space-6);">
                    <h3 id="drawer-package-name" style="margin-bottom: var(--space-1);">Package Name</h3>
                    <div id="drawer-package-price" style="font-size: var(--fs-2xl); font-weight: 800; color: var(--blue);">R0</div>
                </div>

                <div style="margin-bottom: var(--space-6);">
                    <h4 style="margin-bottom: var(--space-4);">Personalise Your Plan</h4>
                    <div class="addon-item" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-3);">
                        <span>Static IP Address (+R99/m)</span>
                        <input type="checkbox" class="addon-toggle" data-addon="Static IP" data-price="99">
                    </div>
                    <div class="addon-item" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-3);">
                        <span>Extra Mesh Node (+R149/m)</span>
                        <input type="checkbox" class="addon-toggle" data-addon="Extra Mesh Node" data-price="149">
                    </div>
                    <div class="addon-item" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-3);">
                        <span>Priority Support (+R199/m)</span>
                        <input type="checkbox" class="addon-toggle" data-addon="Priority Support" data-price="199">
                    </div>
                </div>

                <form id="drawer-signup-form">
                    <h4 style="margin-bottom: var(--space-4);">Your Details</h4>
                    <div class="form-group">
                        <input type="text" class="form-input" placeholder="Full Name" required>
                    </div>
                    <div class="form-group">
                        <input type="tel" class="form-input" placeholder="Phone Number" required>
                    </div>
                    <div class="form-group">
                        <input type="email" class="form-input" placeholder="Email Address" required>
                    </div>
                    <div class="form-group">
                        <input type="text" class="form-input" placeholder="Installation Address" required>
                    </div>
                    <div class="form-group">
                        <select class="form-select" required>
                            <option value="">Select Province</option>
                            <option>Gauteng</option>
                            <option>Western Cape</option>
                            <option>KwaZulu-Natal</option>
                            <option>Free State</option>
                            <option>Eastern Cape</option>
                            <option>Limpopo</option>
                            <option>Mpumalanga</option>
                            <option>North West</option>
                            <option>Northern Cape</option>
                        </select>
                    </div>

                    <div style="background: var(--grey-50); padding: var(--space-4); border-radius: var(--radius-md); margin: var(--space-6) 0;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-2);">
                            <span>Monthly Total:</span>
                            <span id="drawer-total-price" style="font-weight: 800; font-size: var(--fs-xl);">R0</span>
                        </div>
                        <p style="font-size: var(--fs-xs); opacity: 0.6; text-align: right;">VAT Included · No Contract</p>
                    </div>

                    <button type="submit" class="btn btn-primary" style="width: 100%;">COMPLETE SIGNUP</button>
                </form>

                <div style="margin-top: var(--space-8); padding-top: var(--space-8); border-top: 1px solid var(--border);">
                    <h4 style="margin-bottom: var(--space-4);">You might also need...</h4>
                    <div class="card" style="padding: var(--space-4); margin-bottom: var(--space-4); display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <div style="font-weight: 700;">CCTV Starter Kit</div>
                            <div style="font-size: var(--fs-xs); opacity: 0.7;">R499/m</div>
                        </div>
                        <button class="btn btn-outline" style="padding: var(--space-2) var(--space-4); font-size: var(--fs-xs);">Add</button>
                    </div>
                </div>
            </div>

            <div id="success-state" style="display: none; text-align: center; padding: var(--space-12) 0;">
                <div style="width: 80px; height: 80px; background: var(--green-light); color: var(--green); border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; margin: 0 auto var(--space-6);">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h2>YOU'RE ALL SET!</h2>
                <p class="text-muted">Thank you for choosing VOLTEX. Our team will contact you within 2 hours to arrange your installation.</p>
                <button id="close-success" class="btn btn-primary" style="margin-top: var(--space-8);">BACK TO SITE</button>
            </div>
        `;

        document.body.appendChild(drawer);

        // Overlay
        const overlay = document.createElement('div');
        overlay.id = 'drawer-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(15, 23, 42, 0.5);
            backdrop-filter: blur(4px);
            z-index: 1999;
            display: none;
            opacity: 0;
            transition: opacity 0.4s ease;
        `;
        document.body.appendChild(overlay);
    },

    bindEvents() {
        const drawer = document.getElementById('signup-drawer');
        const overlay = document.getElementById('drawer-overlay');
        const closeBtn = document.getElementById('close-drawer');
        const signupForm = document.getElementById('drawer-signup-form');
        const addonToggles = document.querySelectorAll('.addon-toggle');

        // Open Drawer
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const pkg = e.target.dataset.package;
                const price = parseInt(e.target.dataset.price);
                this.openDrawer(pkg, price);
            });
        });

        // Close Drawer
        closeBtn.addEventListener('click', () => this.closeDrawer());
        overlay.addEventListener('click', () => this.closeDrawer());
        document.getElementById('close-success').addEventListener('click', () => this.closeDrawer());

        // Addon Toggles
        addonToggles.forEach(toggle => {
            toggle.addEventListener('change', () => this.updatePrice());
        });

        // Form Submit
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.showSuccess();
        });
    },

    openDrawer(pkgName, pkgPrice) {
        this.selectedPackage = { name: pkgName, price: pkgPrice };
        
        document.getElementById('drawer-package-name').innerText = pkgName;
        document.getElementById('drawer-package-price').innerText = `R${pkgPrice}`;
        
        // Reset form and state
        document.getElementById('drawer-content').style.display = 'block';
        document.getElementById('success-state').style.display = 'none';
        document.querySelectorAll('.addon-toggle').forEach(t => t.checked = false);
        
        this.updatePrice();

        const drawer = document.getElementById('signup-drawer');
        const overlay = document.getElementById('drawer-overlay');
        
        overlay.style.display = 'block';
        setTimeout(() => {
            overlay.style.opacity = '1';
            drawer.style.right = '0';
        }, 10);
        
        document.body.style.overflow = 'hidden';
    },

    closeDrawer() {
        const drawer = document.getElementById('signup-drawer');
        const overlay = document.getElementById('drawer-overlay');
        
        drawer.style.right = '-100%';
        overlay.style.opacity = '0';
        
        setTimeout(() => {
            overlay.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 400);
    },

    updatePrice() {
        let total = this.selectedPackage.price;
        const addonToggles = document.querySelectorAll('.addon-toggle');
        
        addonToggles.forEach(toggle => {
            if (toggle.checked) {
                total += parseInt(toggle.dataset.price);
            }
        });

        document.getElementById('drawer-total-price').innerText = `R${total}`;
    },

    showSuccess() {
        document.getElementById('drawer-content').style.display = 'none';
        document.getElementById('success-state').style.display = 'block';
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => CartManager.init());
