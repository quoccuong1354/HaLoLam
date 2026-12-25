
'use strict'
const standalone=!!document.querySelector('style#theme')
let source=''
function rememberSource(){if(standalone)source='<!doctype html>\n'+document.documentElement.outerHTML}

