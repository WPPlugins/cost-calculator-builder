Vue.component('ccb-condition-free', {
    methods: {
        saveConditionSettings() {
            this.$emit('save', [], true);
        },
    },

    template: `
        
        <div class="ccb-c-container">
                <div class="ccb-locked-section">
                    <span>
                      <i class="fas fa-lock"></i>
                      <h4>This feature is part of Premium Add-on</h4>
                      <a href="https://stylemixthemes.com/cost-calculator-plugin/" target="_blank"
                         class="ccb-plugin-buy-now-btn">Buy Now</a>
                    </span>
                </div>
              <div class="footer-wrap">
                 <footer>
                    <div class="forward-actions">
                         <button @click.prevent="saveConditionSettings" class="accent save save-condition">Close</button>
                    </div>
                 </footer>
            </div>
        </div>
    `
});
