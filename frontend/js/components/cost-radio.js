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
            labelFor: 'option',
            radioButtons: null,
    }
    },

    created(){
        let vm = this;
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
    },

    template: `
               <div class="ccb-inner-wrapper">
                    <label :style="styles.labels" v-if="styles">{{label}}:</label>
                    <template v-for="(item, index) in radioButtons" :key="index">
                        <input type="radio" :id="labelFor + index + id + '_calc_id_' + calc" v-model="radioValue" :value="item.optionValue" v-on:change="$emit(\'change\', radioValue, total, id, alias, 1, allowRound)">
                        <label :style="styles['radio-button']" :for="labelFor + index + id + '_calc_id_' + calc" class="light" :class="classes">{{item.optionText}}</label><br>
                    </template>
                    <p class="ccb-inner-description" :style="styles['descriptions']"><small>{{description}}</small></p>
               </div>
              `,
});