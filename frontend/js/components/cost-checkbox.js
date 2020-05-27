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
            labelFor: '',
        }
    },

    mounted() {
        let vm = this;

        vm.labelFor = 'option' + vm.randomID();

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

        vm.setExtraCss();
    },

    methods: {
        changed: function (event, label) {
            let vm = this;
            if (event.target.checked) {
                vm.checkboxValue.push({value: parseFloat(event.target.value), label});
            } else {
                vm.checkboxValue.forEach(function (element, index) {
                    if (element.value + '_' + index === event.target.value + '_' + index)
                        vm.checkboxValue.splice(index, 1);
                });
            }

            vm.$emit('change', vm.checkboxValue, vm.total, vm.id, vm.alias, 1, vm.allowRound)
        },

        randomID: function() {
            return '_' + Math.random().toString(36).substr(2, 9);
        },

        setExtraCss: function()
        {
            let type = typeof this.additionalCss;
            if(!(type === "undefined" || type === "string")){
                this.additionalCss = this.additionalCss.split(';');
                if(this.additionalCss.length) {
                    for(let i = 0; i < this.additionalCss.length; i++) {
                        if(typeof this.styles === "object"){
                            if(typeof this.additionalCss[i] === "string"){
                                let temp = this.additionalCss[i].split(':');
                                this.styles['checkbox'][temp[0]] = temp[1];
                            }
                        }
                    }
                }
            }
        },

    },

    template: `<div class="ccb-inner-wrapper " :class="'wrap_' + alias">
                  <label :style="styles.labels" v-if="styles">{{label}}:</label>
                  <template v-for="(item, index) in checkboxes" :key="index">
                     <input type="checkbox" v-bind:style="additionalCss" :id="labelFor + '_' + index" type="checkbox" :class="'checkbox_' + alias"  :value="item.optionValue" @change="changed(event,item.optionText)">
                     <label :style="styles['checkbox']" class="light" :for="labelFor + '_' + index" :class="classes">{{item.optionText}}</label><br>
                  </template>
                  <p class="ccb-inner-description" :style="styles['descriptions']"><small>{{description}}</small></p>
              </div>
              `,
});