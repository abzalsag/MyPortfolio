export function Brand({name}:{name:string}){
 if(name==='Datasaurus') return <svg className="cube" viewBox="0 0 1000 1100" aria-hidden="true">
 <path fill="#282828" d="M55 310Q55 284 77 270L476 44Q500 30 524 44L923 270Q945 283 945 310L500 575Z"/>
 <path fill="#101010" d="M55 310Q55 294 61 287Q58 301 78 312L500 564V1050Q488 1050 476 1043L79 811Q55 796 55 767Z"/>
 <path fill="#1c1c1c" d="M945 310Q945 294 939 287Q942 301 922 312L499 564V1050Q512 1050 524 1043L921 811Q945 796 945 767Z"/>
 <g fill="white" fontFamily="Futura,Arial Black,Arial,sans-serif" fontWeight="900" fontSize="190" stroke="white" strokeWidth="5">
 <text transform="matrix(1 .445 0 1 94 615)" textLength="364" lengthAdjust="spacingAndGlyphs">Data</text>
 <text transform="matrix(1 -.445 0 1 536 785)" textLength="376" lengthAdjust="spacingAndGlyphs">saurus</text></g>
 </svg>
 if(name==='ArendaHub') return <span className="wordmark">arenda<span>hub</span></span>
 return <svg className="fib" viewBox="0 0 128 128" aria-hidden="true">
 <rect width="128" height="128" rx="31" fill="#3439c4"/>
 <path fill="#fff" d="M23 106L40 39Q44 22 61 22H106Q102 45 85 45H61L50 89Q46 106 29 106ZM63 57H95Q92 80 74 80H57Z"/>
 </svg>
}
