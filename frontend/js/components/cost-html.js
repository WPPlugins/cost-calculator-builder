Vue.component('cost-html', {
    props: ['args'],
    data: function(){
        return {
            classes: '',
            description: '',
            htmlContent: '',
        }
    },

    created(){
        console.log('work');
        if(this.args){
            this.classes = this.args.additionalStyles;
            this.htmlContent = this.args.htmlContent ? this.args.htmlContent : '';
        }
    },

    template: `<template>
                   <fieldset v-html="htmlContent" :class="classes"></fieldset>
               </template>
             `,
});