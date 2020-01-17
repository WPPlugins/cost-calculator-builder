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
        if(this.args){
            this.classes = this.args.additionalStyles;
            this.htmlContent = this.args.htmlContent ? this.args.htmlContent : '';
            this.description = this.args.hasOwnProperty('description') ? this.args.description : '';
        }
    },

    template: `<template>
                   <fieldset v-html="htmlContent" :class="classes"></fieldset>
                   <p class="ccb-inner-description"><small>{{description}}</small></p>
               </template>
             `,
});