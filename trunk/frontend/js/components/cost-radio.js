Vue.component('cost-radio',{
    props: ['args', 'total', 'id', 'styles', 'labels', 'fields'],

    data:function () {
        return {
            label: '',
            alias: '',
            classes: '',
            radioValue: [],
            labelFor: 'option',
            radioButtons: null,
    }
    },

    created(){
        if(this.args){
            this.alias = this.args.alias;
            this.classes = this.args.additionalStyles;
            this.label = this.args.label ? this.args.label : '';
            this.radioButtons = this.args.options ? this.args.options : [];
        }
    },

    template: `
               <div class="ccb-inner-wrapper">
                    <label  :style="labels">{{label}}:</label>
                    <template v-for="(item, index) in radioButtons" :key="index">
                        <input type="radio" :id="labelFor + index + id" v-model="radioValue" :value="item.optionValue" v-on:change="$emit(\'change\', radioValue, total, id, alias)">
                        <label :for="labelFor + index + id" class="light" :class="classes">{{item.optionText}}</label><br>
                    </template>
               </div>
              `,
});