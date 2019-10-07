Vue.component('cost-quantity', {
    props: ['args', 'total', 'id', 'labels', 'fields'],

    data: function () {
        return {
            unit: 1,
            alias: '',
            label: '',
            classes: '',
            placeholder: '',
            quantityValue: 0,
            id_for_label: 'quantity_',
        }
    },

    created() {
        if (this.args) {
            this.alias = this.args.alias;
            this.classes = this.args.additionalStyles;
            this.id_for_label = this.id_for_label + this.id;
            this.label = this.args.label ? this.args.label : '';
            this.placeholder = this.args.placeholder ? this.args.placeholder : '';
            this.unit = parseFloat(this.args.unit) ? parseFloat(this.args.unit) : 1;
        }
    },

    template: `
                 <div class="ccb-inner-wrapper">
                    <label :style="labels" :for="id_for_label">{{label}}:</label>
                    <input type="number" :class="classes" :style="fields" :placeholder="placeholder" :id="id_for_label" v-model="quantityValue"  v-on:input="$emit('keyup', quantityValue, total, id, alias, unit)">
                </div>
              `,
});