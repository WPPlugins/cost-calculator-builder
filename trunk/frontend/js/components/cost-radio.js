Vue.component('cost-radio',{
    props: ['args', 'total', 'id', 'styles', 'calc'],

    data:function () {
        return {
            label: '',
            alias: '',
            classes: '',
            radioValue: [],
            description: '',
            allowRound: false,
            additionalCss: '',
            labelFor: '',
            radioButtons: null,
        }
    },

    methods: {
        randomID: function() {
            return '_' + Math.random().toString(36).substr(2, 9);
        },

        setExtraCss: function() {
            let type = typeof this.additionalCss;
            if(!(type === "undefined" || type === "string")) {
                this.additionalCss = this.additionalCss.split(';');
                if(this.additionalCss.length) {
                    for(let i = 0; i < this.additionalCss.length; i++) {
                        if(typeof this.styles === "object"){
                            if(typeof this.additionalCss[i] === "string"){
                                let temp = this.additionalCss[i].split(':');
                                this.styles['radio-button'][temp[0]] = temp[1];
                            }
                        }
                    }
                }
            }
        },
    },

    mounted(){
        let vm = this;

        vm.labelFor = 'option' + vm.randomID();
        if(vm.args){
            vm.alias = vm.args.alias;
            vm.classes = vm.args.additionalStyles;
            vm.label = vm.args.label ? vm.args.label : '';
            vm.radioButtons = vm.args.options ? vm.args.options : [];
            vm.description = vm.args.hasOwnProperty('description') ? vm.args.description : '';
            vm.radioValue = vm.args.hasOwnProperty('default') ?  parseFloat(vm.args.default) : [];
            vm.additionalCss = vm.args.hasOwnProperty('additionalCss') ? vm.args.additionalCss : '';

            if(vm.args.hasOwnProperty('allowRound') && vm.args.allowRound)
                vm.allowRound = vm.args.allowRound;
        }

        vm.setExtraCss();

    },

    template: `
               <div class="ccb-inner-wrapper">
                    <label :style="styles.labels" v-if="styles">{{label}}:</label>
                    <template v-for="(item, index) in radioButtons" :key="index">
                        <input type="radio" :id="labelFor" v-model="radioValue" :value="item.optionValue" v-on:change="$emit(\'change\', radioValue, total, id, alias, 1, allowRound)">
                        <label :style="styles['radio-button']" :for="labelFor" class="light" :class="classes">{{item.optionText}}</label><br>
                    </template>
                    <p class="ccb-inner-description" :style="styles['descriptions']"><small>{{description}}</small></p>
               </div>
              `,
});