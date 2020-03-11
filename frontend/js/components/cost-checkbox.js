Vue.component('cost-checkbox', {
    props: ['args', 'total', 'id', 'styles', 'calc'],
    data: function () {
        return {
            label: '',
            alias: '',
            styles: '',
            classes: '',
            checkboxes: '',
            description: '',
            checkboxValue: [],
            additionalCss: '',
            allowRound: false,
            labelFor: 'option',
        }
    },

    created() {
        let vm = this;
        if (vm.args) {
            vm.alias = vm.args.alias;
            vm.classes = vm.args.additionalStyles;
            vm.label = vm.args.label ? this.args.label : '';
            vm.checkboxes = vm.args.options ? vm.args.options : '';
            vm.description = vm.args.hasOwnProperty('description') ? vm.args.description : '';
            vm.additionalCss = vm.args.hasOwnProperty('additionalCss') ? vm.args.additionalCss : '';

            if(vm.args.hasOwnProperty('allowRound') && vm.args.allowRound)
                vm.allowRound = vm.args.allowRound;
        }
    },

    methods: {
        changed: function (event) {
            let vm = this;
            if (event.target.checked) {
                vm.checkboxValue.push(parseFloat(event.target.value));
            } else {
                vm.checkboxValue.forEach(function (element, index) {
                    if (parseInt(element) === parseInt(event.target.value))
                        vm.checkboxValue.splice(index, 1);
                });
            }

            vm.$emit('change', vm.checkboxValue, vm.total, vm.id, vm.alias, 1, vm.allowRound)
        }
    },

    template: `<div class="ccb-inner-wrapper">
                  <label :style="styles.labels" v-if="styles">{{label}}:</label>
                  <template v-for="(item, index) in checkboxes" :key="index">
                     <input type="checkbox" v-bind:style="additionalCss" :id="labelFor + index + '_calc_id_' + calc" type="checkbox"  :value="item.optionValue" @change="changed">
                     <label :style="styles['checkbox']" class="light" :for="labelFor + index + '_calc_id_' + calc" :class="classes">{{item.optionText}}</label><br>
                  </template>
                  <p class="ccb-inner-description" :style="styles['descriptions']"><small>{{description}}</small></p>
              </div>
              `,
});