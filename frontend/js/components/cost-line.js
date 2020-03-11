Vue.component('cost-line', {
    props: ['args'],

    data: function () {
        return {
            styles: {
                width: '',
                classes: '',
                borderWidth: '',
                borderStyle: '',
                additionalCss: '',
            }
        }
    },

    created() {
        if (this.args) {
            this.classes = this.args.additionalStyles;
            this.styles.width = this.args.len ? this.args.len : 0;
            this.styles.borderWidth = this.args.size ? this.args.size : 0;
            this.styles.borderStyle = this.args.style ? this.args.style : 0;
            this.additionalCss = this.args.hasOwnProperty('additionalCss') ? this.args.additionalCss : '';
        }
    },

    template: `
                <div class="ccb-inner-wrapper">
                    <hr class="ccb-hr" :style="styles['hr-line']" v-bind:style="additionalCss" :class="classes" :style="styles">
                </div>
              `,
});