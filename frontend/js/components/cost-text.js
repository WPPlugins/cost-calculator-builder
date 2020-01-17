Vue.component('cost-text', {
    props: ['args', 'id', 'labels', 'calc'],
    data: function(){
        return {
            label: '',
            classes: '',
            placeholder: '',
            description: '',
            id_for_label: 'text_area',
        }
    },

    created(){
        if(this.args){
            this.classes = this.args.additionalStyles;
            this.id_for_label = this.id_for_label + this.id + '_calc_id_' + this.calc;
            this.label = this.args.label ? this.args.label : '';
            this.description = this.args.hasOwnProperty('description') ? this.args.description : '';
        }
    },

    template: `
                <div class="ccb-inner-wrapper">
                    <label :style="labels" :class="classes" :for="id_for_label">{{label}}:</label>
                    <textarea :id="id_for_label" :placeholder="placeholder"></textarea>
                    <p class="ccb-inner-description"><small>{{description}}</small></p>
                </div>
              `,
});