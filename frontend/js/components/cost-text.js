Vue.component('cost-text', {
    props: ['args', 'id', 'styles', 'calc'],
    data: function(){
        return {
            label: '',
            classes: '',
            placeholder: '',
            description: '',
            additionalCss: '',
            id_for_label: 'text_area',
        }
    },

    mounted(){
        if(this.args){
            this.classes = this.args.additionalStyles;
            this.id_for_label = this.id_for_label + this.id + '_calc_id_' + this.calc;
            this.label = this.args.label ? this.args.label : '';
            this.description = this.args.hasOwnProperty('description') ? this.args.description : '';
            this.additionalCss = this.args.hasOwnProperty('additionalCss') ? this.args.additionalCss : '';
        }
    },

    template: `
                <div class="ccb-inner-wrapper">
                    <label :for="id_for_label" :style="styles.labels" v-if="styles">{{label}}:</label>
                    <textarea :style="styles['text-area']" :id="id_for_label" v:style="additionalCss" :placeholder="placeholder"></textarea>
                    <p class="ccb-inner-description" :style="styles['descriptions']"><small>{{description}}</small></p>
                </div>
              `,
});