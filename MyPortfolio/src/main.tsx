import gophers from './gophers.png'
import {copy,languages,type Language} from './content'
import {createContext,useContext} from 'react'
const Locale=createContext(copy.ru)
import {useState,useEffect,type CSSProperties} from 'react'
import {createRoot} from 'react-dom/client'
import {art} from './art'
import {Brand} from './Brand'
import './style.css'

const github='https://github.com/abzalsag'
const pages=['Work','Stack','About','Contact']
const colors=['#f48958','#fff4b9','#cee5f0','#f9daea']
const projects=[
 ['Datasaurus',2,''],
 ['ArendaHub',0,'Go / PostgreSQL / Redis / MinIO'],
 ['Fibonacci',1,'Go / PostgreSQL / Kafka / WebSocket']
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
 return <div>{projects.map(([name,contentIndex,tools],i)=>
 <a className="project" key={name} href={github+'/'+name} target="_blank" rel="noreferrer">
 <div className={'cover '+name}><Brand name={name}/></div>
 <div><small>0{i+1} / {t.categories[contentIndex]}</small><h2>{name} ↗</h2>{t.descriptions[contentIndex]&&<p>{t.descriptions[contentIndex]}</p>}<small>{tools}</small><u>{t.view}</u></div>
 </a>)}
 <div className="hackathons" role="region" aria-labelledby="hacks">
 <h2 id="hacks">{t.hacks}</h2>
 {[
  ['LocLens AI','Absolute Cinema · Track 02',t.loc,'hack-8faf3ec6-absolute-cinema'],
  ['Revent','BAITC Hacks',t.revent,'hack-0e1b883f-kaspi']
 ].map(([name,team,description,repo],index)=>
 <a className="hack" key={repo} href={'https://github.com/BAITC-Hacks/'+repo} target="_blank" rel="noreferrer">
 <div><small>0{index+1} / {team}</small><h3>{name}</h3></div>
 <div><p>{description}</p><u>{t.view} ↗</u></div>
 </a>)}
 </div></div>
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
 <section><div className="portrait"><Sticker i={2}/></div><div><h2>{t.hello}</h2>{t.bio.map(line=><p key={line}>{line}</p>)}<div className="bio-links"><a href="https://hh.ru/resume/d3b71e97ff10f5a7ce0039ed1f516467387365" target="_blank" rel="noreferrer">{t.resume} ↗</a><a href="#/work">{t.pages[0]} →</a></div></div></section>:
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
 <header><a href="#/">{t.name}</a><small>{t.role}</small><img className="gophers" src={gophers} alt="" />
 <div className="langs" role="group" aria-label={t.lang}>
 {languages.map((l,k)=><button key={l} lang={l} aria-label={['Русский','Қазақша','English'][k]} aria-pressed={l===lang} onClick={()=>choose(l)}>{['RU','ҚАЗ','EN'][k]}</button>)}
 </div></header>
 {i<0?<Home/>:<Detail i={i}/>}</div></Locale.Provider>
}
createRoot(document.getElementById('root')!).render(<App/>)
