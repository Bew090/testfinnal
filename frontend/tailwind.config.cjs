/** @type {import('tailwindcss').Config} */
module.exports={
    content:[
        '/app.vue',
        '/components/**/*.{vue,js,ts}',
        '/layouts/**/*.{vue}',
        '/pages/**/*.{vue}',
        '/plugins/**/*.{vue,ts,}',
        '/nuxt.config.{js,ts}',
    ],plugins:[
        require('daisyui')
    ],
    daisyui:{
        themes:['light','dark']
    }
}