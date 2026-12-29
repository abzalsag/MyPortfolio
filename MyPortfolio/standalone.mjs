import {readFileSync as read,writeFileSync} from 'node:fs'
let html=read('dist/index.html','utf8')
let script=''
html=html.replace(/<script[^>]*src="([^"]+)"[^>]*><\/script>/,(_,url)=>{
 script=read('dist/'+url,'utf8')
 return ''
}).replace(/<link[^>]*href="([^"]+\.css)"[^>]*>/,(_,url)=>'<style>'+read('dist/'+url,'utf8')+'</style>')
if(!script)throw Error('Missing bundle')
for(const url of script.match(/\/assets\/[a-zA-Z0-9_-]+\.png/g)??[]) script=script.replaceAll(url,"data:image/png;base64,"+read("dist"+url).toString("base64"))
writeFileSync('dist/Portfolio.html',html.replace('</body>',()=>'<script type="module">'+script.replaceAll('</script','<\\/script')+'</script></body>'))
