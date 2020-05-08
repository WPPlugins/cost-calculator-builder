let $ = jQuery;
Vue.component('ccb-condition', {
    props: ['available', 'conditions'],
    data: function () {
        return {
            options: {
               conditions: {
                   'cost-total' : ['is equal to', 'is inferior to', 'is superior to', 'is different than'],
                   'cost-range' : ['is equal to', 'is inferior to', 'is superior to', 'is different than'],
                   'cost-radio' : ['is selected', 'is inferior to', 'is superior to', 'is different than'],
                   'cost-quantity' : ['is equal to', 'is inferior to', 'is superior to', 'is different than'],
                   'cost-checkbox' : ['is equal to', 'is inferior to', 'is superior to', 'is different than'],
                   'cost-drop-down' : ['is selected', 'is inferior to', 'is superior to', 'is different than'],
               },
            },
            lists: [],
            fields: [],
        }
    },

    created(){
    },

    mounted(){
        if(this.conditions && Array.isArray(this.conditions)) this.lists = this.conditions;
        console.log($('.ccb-c-container'));
        $('.ccb-c-container').click();

        var mySVG = $('body').connect();
        mySVG.drawLine({
            left_node:'.node1',
            right_node:'.node2',
            horizantal_gap:10,
            error:true,
            width:1
        });

        $( ".node1" ).draggable({
            drag: function(event, ui){mySVG.redrawLines();}
        });
        $( ".node2" ).draggable({
            drag: function(event, ui){mySVG.redrawLines();}
        });
    },

    methods: {
        change: function(event,index){
            let vm = this, models, options, available;
            let list = vm.lists[index];

            if(!list) return;
             models = list.models;
             options = list.options;

             available = vm.available.find(a => {
                if(a.alias && a.alias === models.element_left) return a;
                 if(a && a._tag === 'cost-total' && ('total_' + a._id) === models.element_left) return a;
             });

             if(available)  {
                 vm.lists[index].options.condition = vm.options.conditions[available._tag];
                 vm.lists[index].models.condition = vm.options.conditions[available._tag].includes(vm.lists[index].models.condition) ? vm.lists[index].models.condition : vm.options.conditions[available._tag][0];

                 if((['cost-range', 'cost-quantity', 'cost-total'].indexOf(available._tag)) !== -1) {
                     vm.lists[index].models.type = 'input';
                     vm.lists[index].models.value = available.default ? available.default : 0;
                 } else if((['cost-checkbox', 'cost-drop-down', 'cost-radio'].indexOf(available._tag)) !== -1) {
                     vm.lists[index].models.type = 'select';
                     vm.lists[index].options.value = available.options;
                     vm.lists[index].models.value  = available.options[0].optionValue;
                 }

             }else {
                 vm.lists[index].models.condition = "";
             }
         },

        addNewCondition() {
           let vm = this;
           let defaultCondition = vm.defaultCondition();

           vm.lists.push({
               models: {
                   value: '',
                   type: 'select',
                   element_left: defaultCondition.element_left[0].alias,
                   element_right: defaultCondition.element_right[1].alias,
                   condition: defaultCondition.condition[0],
                   action: defaultCondition.action[0],
               },
               options: defaultCondition,
           });

           vm.change(null, vm.lists.length - 1);
        },

        defaultCondition() {
            let vm = this;
            let condition = [];
            let elements_name = [];

            if(vm.available)
                elements_name = vm.available.map(available => {
                    if(available.label) {
                        condition = vm.options.conditions[available._tag];
                        return {
                            id:    available._id,
                            tag:   available._tag,
                            type:  available.type,
                            label: available.label,
                            alias: available.alias ? available.alias : 'total_' + available._id,
                        }
                    }
                });

            return {
                value: [],
                element_left: elements_name,
                element_right: elements_name,
                condition: condition,
                action: ['hide', 'show', 'hide and remove value', 'show and add value'],
            };
        },

        removeCondition: function(event, index) {
            this.lists.splice(index, 1);
        },

        saveCondition() {
            let vm = this;
            vm.$emit('click', vm.lists);
        }
    },

    template:
        `
            <div class="ccb-c-container">
                <div class="ccb-c-header">
                    <button @click="addNode">
                        <span>Add Element</span>
                    </button>
                </div>
                <div class="ccb-c-row">
                    <div class="ccb-c-col">
                                <flow-chart :scene.sync="scene"
                                  @nodeClick="nodeClick"
                                  @nodeDelete="nodeDelete"
                                  @linkBreak="linkBreak"
                                  @linkAdded="linkAdded"
                                  @canvasClick="canvasClick"
                                  v-bind:height="800"/>
                    </div>
                </div>
            </div>

        `,
});
