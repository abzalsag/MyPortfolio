import {copy,languages,type Language} from './content'
import {createContext,useContext} from 'react'
const Locale=createContext(copy.ru)
import {useState,useEffect,type CSSProperties} from 'react'
import {createRoot} from 'react-dom/client'
import {art} from './art'
import arenda from './arenda.png'
import fibonacci from './fibonacci.png'
import './style.css'

const github='https://github.com/abzalsag'
const pages=['Work','Stack','About','Contact']
const colors=['#f48958','#fff4b9','#cee5f0','#f9daea']
const projects=[
 ['ArendaHub','Rental marketplace','I built the backend and authentication for a marketplace where students can rent equipment by the day.','Go / PostgreSQL / Redis / MinIO',arenda],
 ['Fibonacci','Price comparison','I built APIs for comparing store offers, tracking price history and notifying shoppers when a price drops.','Go / PostgreSQL / Kafka / WebSocket',fibonacci],
 ['Datasaurus','GitHub repository','','',null]
] as const
const stack=[
 ['Backend','Go (Golang) · Gin · net/http'],
 ['Database','PostgreSQL · sqlc · pgx · golang-migrate'],
 ['API','REST API · WebSocket · OpenAPI · Swagger'],
 ['Storage','S3 · MinIO · SeaweedFS'],
 ['Cache','Redis'],['Authentication','JWT · bcrypt'],
 ['Logging','log/slog · Uber Zap'],['Tools','Docker · Git']
]
const contacts=[
 ['Email 01','abzalsag@gmail.com','mailto:abzalsag@gmail.com'],
 ['Email 02','abzalsag@yahoo.com','mailto:abzalsag@yahoo.com'],
 ['Telegram','@wezhsiw','https://t.me/wezhsiw'],
 ['LinkedIn','Abzal Sagyndyk','https://www.linkedin.com/in/abzal-sagyndyk-7654293a5/'],
 ['GitHub','@abzalsag',github]
]
function Work(){
 const t=useContext(Locale)
 return <div>{projects.map(([name,,,tools,image],i)=>
 <a className="project" key={name} href={github+'/'+name} target="_blank" rel="noreferrer">
 <div className="cover">{image?<img src={image} alt={name}/>:<div className="dino"><svg viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M9 1H19V7H13V8H17V9H12V11H15V13H14V12H12V15H10V18H12V19H9V16H6V19H3V18H5V15H3V13H1V8H2V10H5V11H7V9H9ZM11 3V4H12V3Z"/></svg>Datasaurus</div>}</div>
 <div><small>0{i+1} / {t.categories[i]}</small><h2>{name} ↗</h2>{t.descriptions[i]&&<p>{t.descriptions[i]}</p>}<small>{tools}</small><u>{t.view}</u></div>
 </a>)}</div>
}
function Sticker({i}:{i:number}){
 return <svg className={'paper p'+i} viewBox="0 0 160 170" aria-hidden="true" dangerouslySetInnerHTML={{__html:art[i]}}/>
}
function Home(){
 const t=useContext(Locale)
 return <main className="home"><em>go build ./... <br/>↳ {t.ready} ✓</em>
 {pages.map((name,i)=><a key={name} href={'#/'+name.toLowerCase()} className={'folder f'+i} style={{'--color':colors[i],'--i':i} as CSSProperties}>
 <svg className="edge" viewBox="0 0 1100 74" preserveAspectRatio="none" aria-hidden="true"><path d="M0 74V73H115C180 73 142 0 215 0H602C680 0 639 73 710 73H1100V74Z"/></svg>
 <span>0{i+1} {t.pages[i]}</span><Sticker i={i}/>
 {i!==1&&<b aria-hidden="true">{['✳','','GO','@'][i]}</b>}</a>)}
 <footer>{t.city}<a href={github}>GitHub ↗</a></footer></main>
}
function Detail({i}:{i:number}){
 const t=useContext(Locale),j=(i+1)%4,next=pages[j]
 return <main className="detail" key={i}>
 <nav><a href="#/">← {t.home}</a>{pages.map((n,j)=><a key={n} aria-current={i===j?'page':undefined} href={'#/'+n.toLowerCase()}>{t.pages[j]}</a>)}</nav>
 <h1>0{i+1} {t.pages[i]}</h1>
 {i===0?<Work/>:i===1?stack.map(([k,v],idx)=><div key={k} className="row"><small>{t.groups[idx]}</small>{v}</div>):i===2?
 <section><Sticker i={2}/><div><h2>{t.hello}</h2>{t.bio.map(line=><p key={line}>{line}</p>)}<a href="#/work"><u>{t.pages[0]} ↗</u></a></div></section>:
 contacts.map(([k,v,url],idx)=><a key={k} className="row" href={url}><small>{idx<2?t.email+' 0'+(idx+1):k}</small>{v}<span>↗</span></a>)}
 <a className="next" href={'#/'+next.toLowerCase()}>{t.next} / {t.pages[j]} →</a></main>
}
function route(){return pages.findIndex(n=>location.hash==='#/'+n.toLowerCase())}
function App(){
 const [i,set]=useState(route)
 useEffect(()=>{const change=()=>{set(route());window.scrollTo(0,0)}
 window.addEventListener('hashchange',change);return ()=>window.removeEventListener('hashchange',change)},[])
 const [lang,choose]=useState<Language>(()=> {
  try {return languages.find(l=>l===localStorage.getItem('portfolio.lang'))??'ru'} catch {return 'ru'}
 })
 const t=copy[lang]
 useEffect(()=>{
  document.documentElement.lang=lang
  document.title=(t.pages[i]||t.role)+' — '+t.name
  try {localStorage.setItem('portfolio.lang',lang)} catch {}
 },[i,lang,t])
 return <Locale.Provider value={t}><div style={{background:colors[i]||'#f6f6f4',minHeight:'100svh'}}>
 <header><a href="#/">{t.name}</a><small>{t.role}</small>
 <div className="langs" role="group" aria-label={t.lang}>
 {languages.map((l,k)=><button key={l} lang={l} aria-label={['Русский','Қазақша','English'][k]} aria-pressed={l===lang} onClick={()=>choose(l)}>{['RU','ҚАЗ','EN'][k]}</button>)}
 </div></header>
 {i<0?<Home/>:<Detail i={i}/>}</div></Locale.Provider>
}
createRoot(document.getElementById('root')!).render(<App/>)
