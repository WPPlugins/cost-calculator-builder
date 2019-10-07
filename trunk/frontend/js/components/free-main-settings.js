Vue.component('free-main-settings', {
    template: `
        <div class="ccb-modal-view" >
            <div class="ccb-modal-row ccb-settings-title">
                <h4 class="ccb-title">
                    <i class="fas fa-cogs"></i>
                    COST CALCULATOR SETTINGS
                </h4>
            </div>
            <main class="ccb-main-wrapper">
                <input id="ccb-form-radio" type="radio" name="ccb-tabs" checked>
                <input id="ccb-woocommerce-radio" type="radio" name="ccb-tabs">
                <input id="ccb-stripe-radio" type="radio" name="ccb-tabs">
                <input id="ccb-paypal-radio" type="radio" name="ccb-tabs">
                <input id="ccb-recaptcha-radio" type="radio" name="ccb-tabs">
                <div id="ccb-tabs-wrap">
                    <label id="ccb-form" for="ccb-form-radio"><i class="fas fa-envelope"></i>Send Form</label>
                    <label id="ccb-woocommerce" for="ccb-woocommerce-radio"><i class="fab fa-woocommerce"></i>WooCommerce</label>
                    <label id="ccb-stripe" for="ccb-stripe-radio"><i class="fab fa-cc-stripe"></i>Stripe</label>
                    <label id="ccb-paypal" for="ccb-paypal-radio"><i class="fab fa-paypal"></i>PayPal</label>
                    <label id="ccb-recaptcha" for="ccb-recaptcha-radio"><i class="fab fas-recaptcha"></i>reCAPTCHA</label>
                </div>
                <div id="ccb-content">
                    <section id="ccb-content-form">
                        <div class="ccb-locked-section">
                            <span>
                              <i class="fas fa-lock"></i>
                              <h4>This feature is part of Premium Add-on</h4>
                              <a href="https://stylemixthemes.com/plugins/cost-calculator-builder-pro/" target="_blank"
                                 class="ccb-plugin-buy-now-btn">Buy Now</a>
                            </span>
                        </div>        
                    </section>
                     <section id="ccb-content-woocommerce">
                        <div class="ccb-locked-section">
                            <span>
                              <i class="fas fa-lock"></i>
                              <h4>This feature is part of Premium Add-on</h4>
                              <a href="https://stylemixthemes.com/plugins/cost-calculator-builder-pro/" target="_blank"
                                 class="ccb-plugin-buy-now-btn">Buy Now</a>
                            </span>
                        </div>
                    </section>
                    <section id="ccb-content-stripe">
                         <div class="ccb-locked-section">
                            <span>
                              <i class="fas fa-lock"></i>
                              <h4>This feature is part of Premium Add-on</h4>
                              <a href="https://stylemixthemes.com/plugins/cost-calculator-builder-pro/" target="_blank"
                                 class="ccb-plugin-buy-now-btn">Buy Now</a>
                            </span>
                         </div>
                    </section>
                    <section id="ccb-content-paypal">
                        <div class="ccb-locked-section">
                            <span>
                              <i class="fas fa-lock"></i>
                              <h4>This feature is part of Premium Add-on</h4>
                              <a href="https://stylemixthemes.com/plugins/cost-calculator-builder-pro/" target="_blank"
                                 class="ccb-plugin-buy-now-btn">Buy Now</a>
                            </span>
                        </div>
                    </section>
                    <section id="ccb-content-recaptcha">
                        <div class="ccb-locked-section">
                            <span>
                              <i class="fas fa-lock"></i>
                              <h4>This feature is part of Premium Add-on</h4>
                              <a href="https://stylemixthemes.com/plugins/cost-calculator-builder-pro/" target="_blank"
                                 class="ccb-plugin-buy-now-btn">Buy Now</a>
                            </span>
                        </div> 
                    </section>
                </div>
            </main>
            <button v-on:click.prevent="$emit('click')" class="ccb-submit-button">Close</button>
        </div>
    `,
});