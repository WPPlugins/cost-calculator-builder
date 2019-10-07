Vue.component('cost-range', {
    props: ['args', 'id', 'labels', 'fields', 'total'],
    data: function () {
        return {
            unit: 1,
            label: '',
            alias: '',
            step : null,
            classes: '',
            rangeValue: 0,
            minValue: null,
            maxValue: null,
        }
    },

    created() {
        if (this.args) {
            this.alias = this.args.alias;
            this.classes = this.args.additionalStyles;
            this.label = this.args.label ? this.args.label : '';
            this.unit = parseInt(this.args.unit) ? parseInt(this.args.unit) : 1;
            this.step = parseInt(this.args.step) ? parseInt(this.args.step) : 100;
            this.minValue = parseInt(this.args.minValue) ? parseInt(this.args.minValue) : 0;
            this.maxValue = parseInt(this.args.maxValue) ? parseInt(this.args.maxValue) : 100;
        }
    },

    template: `
                  <div class="ccb-inner-wrapper">
                        <label :style="labels" for="">{{label}}</label>
                        <div class="ccb-range-slider">
                            <input class="ccb-range-slider__range" type="range" value="0" :class="classes" :min="minValue" :step="step" :max="maxValue" v-model="rangeValue" v-on:change="$emit(\'change\', rangeValue, total, id, alias, unit)">
                            <span class="ccb-range-slider__value">{{rangeValue}}</span>
                        </div>
                  </div>
              `,
});