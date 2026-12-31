// The First template: a second look for the same website.
// index.html owns the data (team, awards, projects, news...) and the editor.
// This file only draws that data, so every change shows up in both templates.
(() => {
const css = String.raw`:root{--ink:#050505;--paper:#f8f7f7;--g:2.55vw;--nav:4.16vw;--ease:cubic-bezier(.22,1,.36,1)}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:var(--nav)}
body{margin:0;background:var(--ink);color:white;font:16px Arial,Helvetica,sans-serif}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
em{font-family:Georgia,serif;font-weight:400}
header{position:fixed;inset:0 0 auto;z-index:10;height:var(--nav);display:grid;grid-template-columns:48% 52%;align-items:stretch;border-bottom:1px solid #7775;color:white;mix-blend-mode:difference}
header>a{display:flex;align-items:center;padding:0 var(--g);font-weight:bold;letter-spacing:-.09em;border-right:1px solid #7775}
nav{display:grid;grid-template-columns:1fr 2fr 1fr 1fr 1fr}
nav a{display:grid;place-items:center;position:relative;font-size:clamp(10px,1vw,16px)}
nav a:after{content:'';position:absolute;bottom:0;width:4px;height:4px;background:white;transform:scale(0);transition:transform .2s}
nav a:hover:after,nav a.active:after{transform:scale(1)}
section,footer{position:relative}
.hero{height:100svh;min-height:460px;overflow:hidden;padding:calc(var(--nav) + 2vw) var(--g) var(--g);display:flex;flex-direction:column;justify-content:space-between}
.meta{display:flex;justify-content:space-between;font-size:clamp(10px,1vw,16px);z-index:1}
.meta span:first-child:before,.label:before{content:'▪';margin-right:.55em}
.hero h1,.statement h2{z-index:1;margin:0;font-size:6.25vw;font-weight:400;letter-spacing:-.09em;line-height:1.12}
.hero h1 span{display:block;overflow:hidden}
.hero h1 b{display:block;font-weight:inherit;animation:enter 1.2s var(--ease) both}
.hero h1 span+span b{animation-delay:.1s}
@keyframes enter{from{transform:translateY(110%)}}
.honors{position:absolute;right:0;top:38%;background:white;color:black;width:3.5vw;min-width:28px;height:13.4vw;min-height:90px;display:flex;align-items:center;justify-content:space-around;flex-direction:column}
.honors small{writing-mode:vertical-rl;transform:rotate(180deg);font-size:10px;font-weight:bold}
.light{background:var(--paper);color:var(--ink)}
.hero-track{position:relative}
.hero-track .hero{position:sticky;top:0;min-height:100svh}
.wipe{--next:var(--paper);position:relative;z-index:3;height:180svh;margin-top:-100svh;pointer-events:none}
.wipe.reverse{--next:var(--ink)}
.wipe.reverse::before{content:"";position:absolute;inset:100svh 0 0;background:var(--paper)}
.wipe-stage{position:sticky;top:0;display:flex;height:100svh;overflow:hidden}
.hero-track + .projects,.wipe + .about-track,.wipe + .profile,.wipe + footer{margin-top:-55svh;z-index:4}
.projects + .wipe{z-index:5}
.wipe + .about-track{background:var(--ink);z-index:6}
.about-track + .wipe{z-index:7;height:175svh;margin-top:-120svh}
.wipe + .profile{z-index:8;margin-top:-62svh;padding-top:clamp(24px,4vw,72px)}
.profile + .wipe{--contact-wipe-overlap:55svh;z-index:9;height:150svh;margin-top:calc(-1 * var(--contact-wipe-overlap))}
.profile + .wipe.reverse::before{inset-block-start:var(--contact-wipe-overlap)}
.wipe + footer{z-index:10}
header{z-index:20}
.scroll{z-index:21}
.wipe-stage i{flex:1;margin-right:-1px;background:var(--next);transform:translate3d(0,var(--edge,100%),0)}
.card .media{isolation:isolate}
.card .media::after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at var(--px,50%) var(--py,50%),#ffffff24,transparent 53%);opacity:0;transition:opacity .3s}
.card:hover .media::after{opacity:1}
nav a span{transition:transform .3s var(--ease)}
nav a:hover span{transform:translateY(-3px)}
@media(max-width:0px){
.wipe{display:none}
.hero-track + .projects,.wipe + .about-track,.wipe + .profile,.wipe + footer{margin-top:0}
.hero-track .hero{position:relative}
.wipe + .profile{margin-top:0}
.card .media::after{display:none}
}
.projects{padding:2vw var(--g) 8vw}
.label{font-size:clamp(11px,1.1vw,16px);margin-bottom:4.5vw}
.card{display:block;width:56%;margin-bottom:7vw}
.card:nth-of-type(even){margin-left:auto}
.media{display:grid;place-items:center;overflow:hidden;aspect-ratio:1.28;background:var(--tone,#252525);border:5px solid white;position:relative;color:white}
.media img{width:100%;height:100%;object-fit:cover}
.media img,.media strong{transition:transform .85s var(--ease)}
.media strong{font-size:6vw;letter-spacing:-.09em}
.card:hover .media>*{transform:scale(1.065)}
.card h3{font-size:3.6vw;letter-spacing:-.085em;font-weight:400;margin:.3em 0}
.badge{font:10px monospace;border:1px solid #8885;padding:.65em;margin-right:.5em;display:inline-block}
.client{display:block;font-size:12px}
.statement{display:grid;place-content:center;text-align:center;min-height:100svh;padding:12vw 8vw;overflow:hidden}
.statement h2{font-size:5.8vw;margin:2vw auto;max-width:82vw}
.statement p{max-width:340px;margin:auto;font-size:clamp(12px,1.05vw,16px)}
.mono,.scroll{font:clamp(8px,.75vw,12px) monospace;letter-spacing:.08em}
.scroll{position:fixed;right:var(--g);bottom:var(--g);mix-blend-mode:difference;color:white;z-index:21}
.profile{padding:8vw var(--g)}
.profile h2{font-size:5vw;font-weight:400;letter-spacing:-.075em;max-width:70vw}
.profile h3{font-size:3vw;font-weight:400;margin:5vw 0 1.5vw}
.row{display:grid;grid-template-columns:2fr 1.5fr 1fr;padding:1.2em 0;border-top:1px solid #8886}
.skills .row{grid-template-columns:1fr 5fr;font-size:2vw}
.skills .row:hover{background:#050505;color:white}
footer{min-height:70svh;display:flex;flex-direction:column;justify-content:flex-end;padding:var(--g)}
footer h2{font-size:20vw;font-weight:400;letter-spacing:-.1em;margin:0}
.cursor{width:12px;height:12px;position:fixed;left:0;top:0;pointer-events:none;z-index:30;background:white;mix-blend-mode:difference}
.reveal{opacity:0;transform:translateY(32px);transition:opacity .7s,transform .9s var(--ease)}
.reveal.on{opacity:1;transform:none}
.detail{padding:calc(var(--nav) + 4vw) var(--g) 8vw}
.detail h1{font-size:8vw;letter-spacing:-.09em;font-weight:400;margin:.2em 0}
.detail .media{max-height:70vh}
.detail .row{margin-top:6vw}
.detail .row a:last-child{text-align:right}
@media(max-width:650px){
:root{--g:5vw;--nav:56px}
header{grid-template-columns:31% 69%}
.hero h1,.statement h2{font-size:9vw}
.card{width:100%}
.card h3{font-size:7vw}
.profile h2{font-size:8vw;max-width:none}
.profile h3{font-size:6vw}
.skills .row{font-size:5vw}
.cursor,.honors{display:none}
}
@media(max-width:0px){
*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
.reveal{opacity:1;transform:none}
}
.pixel-field{position:fixed;inset:0;overflow:hidden;pointer-events:none;mix-blend-mode:difference;z-index:11}
.about-track{position:relative;height:clamp(3000px,440svh,5400px)}
.about-track .statement{position:sticky;top:0;height:100svh}
.pixel-field i{position:absolute;top:0;left:var(--x);width:var(--size);height:calc(var(--size)*1.15);background:white;opacity:var(--alpha);will-change:transform;transition:translate .38s var(--ease)}
@media(max-width:0px){
.about-track{height:auto}
.about-track .statement{position:relative;height:auto}
}
.cursor.view{width:auto;height:auto;padding:.35em .55em;font:10px monospace;color:black;white-space:nowrap;mix-blend-mode:normal}
.card:hover,.card:focus-visible{background:white}
@media(max-width:0px){
.pixel-field{display:none}
}
:root{--brand-logo-size:clamp(18px,2.2vw,34px)}
.brand-logo{position:fixed;left:var(--g);top:calc((var(--nav) - var(--brand-logo-size)) / 2);z-index:22;width:var(--brand-logo-size);height:var(--brand-logo-size);object-fit:contain;pointer-events:none}
header>a>span{margin-left:calc(var(--brand-logo-size) + .45em)}
.hero-team{position:absolute;z-index:2;top:17%;left:var(--g);display:grid;justify-items:start;gap:clamp(6px,1.2vh,14px);line-height:1}
.hero-team span{font-size:clamp(34px,min(9vw,15vh),172px);letter-spacing:.05em}
.hero-team strong{font-size:clamp(50px,min(13vw,23vh),250px);font-weight:500;letter-spacing:-.07em}
.detail{background:var(--ink);color:white;min-height:100svh;padding-bottom:0}
.detail-heading{padding-bottom:clamp(20px,3vw,48px)}
.detail .media{border:0;max-height:64svh}
.detail [data-glide]{display:block;opacity:var(--glide-opacity,1);transform:translate3d(0,var(--glide-y,0px),0)}
.project-nav{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #ffffff35;margin-top:clamp(24px,4vw,56px)}
.project-nav a{display:flex;flex-direction:column;justify-content:space-between;gap:24px;padding:clamp(16px,2.5vw,38px);min-height:clamp(100px,16vh,170px);transition:background .3s ease}
.project-nav a+a{border-left:1px solid #ffffff35}
.project-nav a:hover,.project-nav a:focus-visible{background:#ffffff16}
.project-nav strong{font-size:clamp(20px,3vw,46px);font-weight:400;letter-spacing:-.065em}
@media(max-width:0px){
.detail [data-glide]{opacity:1;transform:none}
}
.project-end-wipe{--footer-panel:clamp(164px,32svh,240px);position:relative;height:calc(50svh + var(--footer-panel));margin:0 calc(-1 * var(--g));background:var(--ink)}
.project-end-stage{position:sticky;top:calc(100svh - var(--footer-panel));display:flex;height:var(--footer-panel);overflow:hidden}
.project-end-wipe i{flex:1;margin-right:-1px;background:var(--paper);transform:translateY(100%)}
.detail .project-nav{position:absolute;inset:0 0 auto;margin:0;background:var(--paper);color:var(--ink);border-color:#0002;transform:translateY(var(--footer-slide,var(--footer-panel)))}
.detail .project-nav a+a{border-color:#0002}
.detail .project-nav a:hover,.detail .project-nav a:focus-visible{background:#0000000c}
@media(max-width:0px){
.project-end-wipe{height:auto}
.project-end-stage{position:relative;top:auto;height:auto;display:block}
.project-end-stage>i{display:none}
.detail .project-nav{position:relative;transform:none}
}
.project-description{padding:clamp(40px,7vw,104px) 0 12px;align-content:center;display:grid;grid-template-columns:1fr 2fr;gap:24px}
.project-description p{max-width:38ch;font-size:clamp(18px,2.5vw,34px);line-height:1.3;margin:0}
.project-description h2{margin:.5em 0}
@media(max-width:600px){
.project-description{grid-template-columns:1fr;gap:12px}
}
.detail .project-nav:focus-within{transform:none}
.detail .project-nav :focus-visible [data-glide]{opacity:1;transform:none}
.project-footer-image{margin:12px 0 0 auto;width:min(82%,800px,72svh)}
.project-footer-image img{display:block;width:100%;height:auto;object-fit:contain;object-position:right top}
.project-end-stage{z-index:2}
@media(max-width:0px){
.project-footer-image{position:relative;top:auto;height:auto;margin-bottom:24px}
}
.project-footer-image img{filter:brightness(var(--image-brightness,1));opacity:var(--image-opacity,1)}
@media(max-width:0px){
.project-footer-image img{transform:translateY(-24px);filter:none;opacity:1}
}
.team-float{display:grid;place-items:center;min-height:clamp(145px,32svh,360px);overflow:hidden}
.team-float h2{margin:0;color:var(--ink);font-size:clamp(76px,20vw,290px);font-weight:500;letter-spacing:-.085em;line-height:1;transform:translateY(var(--team-y,0px));opacity:var(--team-opacity,1)}
@media(max-width:0px){
.team-float h2{transform:none;opacity:1}
}
.media:has(img[src*="embedded-02-"]){aspect-ratio:1565/870}
.media img[src*="embedded-02-"]{object-fit:contain}
.team-story{padding-bottom:clamp(28px,5vw,72px);border-bottom:1px solid #fff3}
.team-story h2{font-size:clamp(22px,3vw,44px);font-weight:500;margin:0}
.team-story .story-copy p{max-width:60ch;font-size:clamp(17px,1.55vw,24px);line-height:1.55}
.story-copy p+p{margin-top:1.15em}
.media img[src*="embedded-04-"]{object-fit:contain}
.profile-contacts{display:flex;flex-wrap:wrap;gap:12px;padding:16px 0 28px}
.profile-contacts>*{border:1px solid #fff5;border-radius:999px;padding:10px 16px;font-size:clamp(13px,1.4vw,17px)}
.profile-contacts a:hover{background:#fff2}
.route-curtain{position:fixed;inset:0;z-index:29;display:flex;overflow:hidden}
.route-curtain i{flex:1;margin-right:-1px;background:var(--curtain-color);transform:translateY(100%)}
.experience-track::after{content:"";display:block;height:calc(85svh + var(--table-overflow,0px))}
.experience-panel{position:sticky;top:calc(var(--nav) + 16px);display:flow-root}
.experience-panel h3,.experience-panel .row{opacity:var(--experience-opacity,1)}
@media(max-width:0px){
.experience-track::after{display:none}
.experience-panel{position:static}
.experience-panel h3,.experience-panel .row{opacity:1;transform:none}
}
.profile-intro{opacity:var(--intro-opacity,1);translate:0 var(--intro-offset,0px)}
@media(max-width:0px){
.profile-intro{opacity:1;translate:none}
}
.experience-panel{display:grid;grid-template-columns:30% minmax(0,1fr);gap:2vw;align-items:start;overflow:clip;height:calc(100svh - var(--nav) - 16px);padding:clamp(8px,3vh,24px) 0}
.experience-heading h3{margin:.35em 0 0}
.experience-table{opacity:var(--table-opacity,1);translate:0 var(--table-y,0px)}
.experience-table .row{grid-template-columns:clamp(76px,20vw,320px) minmax(0,.65fr) minmax(0,2.4fr) minmax(0,1.5fr) minmax(0,.8fr);gap:8px}
@media(max-width:650px){
.experience-panel{grid-template-columns:1fr;gap:18px}
}
@media(max-width:0px){
.experience-panel{height:auto;overflow:visible}
.experience-table{opacity:1;translate:none}
}
@media(max-height:600px){
.experience-table .row{padding:.65em 0;font-size:clamp(10px,3vh,14px)}
}
.experience-table .row{padding:clamp(6px,1.7svh,20px) 0;font-size:clamp(12px,1.8vw,24px);overflow-wrap:anywhere}
.experience-table .row.mono{font-size:clamp(10px,1.25vw,16px)}
@media(max-height:600px){
.experience-table .row{padding:clamp(3px,1svh,6px) 0;font-size:clamp(10px,2.5svh,16px)}
}
.experience-table .row{min-height:125px;align-items:center;padding:14px 0;font-size:clamp(16px,2.25vw,32px);line-height:1.15}
.experience-table .row.mono{min-height:72px;font-size:clamp(12px,1.55vw,21px)}
.award-photo{position:relative;align-self:stretch;border:3px solid #fff;min-height:124px;display:grid;place-items:center;overflow:hidden;background:#050505;color:white;text-align:center;font-size:clamp(10px,1.25vw,18px)}
.award-photo img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover}
.experience-table .row:has(.award-photo){padding-block:0}
.experience-table .row:has(.award-photo)>span:not(.award-photo){padding-block:12px}
@media(max-width:700px){
.experience-table .row{grid-template-columns:minmax(70px,24%) minmax(0,.65fr) minmax(0,2.4fr) minmax(0,1.5fr) minmax(0,.8fr)}
}
.award-link:hover,.award-link:focus-visible{background:#0000000a}
.award-link:focus-visible{outline:2px solid currentColor;outline-offset:-2px}
.project-footer-image figcaption{margin-top:10px;opacity:.75}
.skill-pixel-track{height:320svh;margin:0 calc(-1 * var(--g));background:var(--paper)}
.skill-pixel-panel{position:sticky;top:0;height:100svh;overflow:hidden}
.skill-pixel-panel i{position:absolute;top:0;left:var(--x);width:var(--size);aspect-ratio:1;background:white;opacity:var(--alpha);transition:translate .38s var(--ease)}
@media(max-width:0px){
.skill-pixel-track{height:auto}
.skill-pixel-panel{position:relative;height:auto;min-height:45svh;background:var(--ink)}
.skill-pixel-panel i,.skill-pixel-enter,.skill-pixel-exit{display:none!important}
.skill-pixel-copy{opacity:1!important}
}
.skill-pixel-panel{display:grid;place-items:center}
.skill-pixel-enter,.skill-pixel-exit{position:absolute;inset:0;display:flex;pointer-events:none}
.skill-pixel-enter b,.skill-pixel-exit b{flex:1;transform:translateY(100%)}
.skill-pixel-enter b{background:var(--ink)}
.skill-pixel-exit{z-index:3}
.skill-pixel-exit b{background:var(--paper)}
.skill-pixel-copy{position:relative;z-index:2;text-align:center;color:white;padding:24px;opacity:var(--project-copy-opacity,0)}
.skill-pixel-copy h2{margin:2vw auto;font-size:5.8vw;font-weight:400;letter-spacing:-.09em;line-height:1.12}
.skill-pixel-copy p{max-width:340px;margin:auto;font-size:clamp(12px,1.05vw,16px)}
@media(max-width:650px){
.skill-pixel-copy h2{font-size:9vw}
}
.skill-pixel-panel i{z-index:1;mix-blend-mode:difference}
.project-gallery{padding-inline:0}
.rover-features{padding:32px 0 clamp(28px,5vw,72px)}
.rover-features h2{font-size:clamp(28px,4vw,56px);font-weight:500}
.rover-features>div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:14px}
.rover-features section{border:1px solid #fff4;padding:20px}
.rover-features h3{margin:0 0 8px}
.rover-features p{margin:0;line-height:1.45;color:#ddd}
header nav a{text-align:center;padding-inline:3px}
@media(max-width:650px){
header{grid-template-columns:25% 75%}
}
.profile:has(#explore-scroll){padding-bottom:0}
#explore-scroll .skill-pixel-copy h2{margin-bottom:0}
@media(max-width:0px){
.profile + .wipe{margin-top:0}
}
.explore-track{--explore-box-height:52svh;margin:0 calc(-1 * var(--g))}
.explore-track::after{content:"";display:block;height:calc(5 * var(--explore-box-height))}
.explore-panel{position:sticky;top:var(--nav);display:grid;grid-template-columns:40% minmax(0,1fr);height:calc(100svh - var(--nav));padding:0 var(--g);background:var(--paper)}
.explore-heading{padding-top:clamp(24px,6svh,78px)}
.explore-heading h2{margin:.3em 0;font-size:clamp(28px,4vw,70px);line-height:1.05}
.explore-window{min-height:0;overflow:hidden}
.explore-boxes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));transform:translateY(100svh)}
.explore-box{grid-column:1;min-height:var(--explore-box-height);display:flex;flex-direction:column;justify-content:space-between;border:1px solid #0002;padding:clamp(12px,1.6vw,28px)}
.explore-box:nth-child(even){grid-column:2}
.explore-box:nth-child(1){grid-row:1}
.explore-box:nth-child(2){grid-row:2}
.explore-box:nth-child(3){grid-row:3}
.explore-box:nth-child(4){grid-row:4}
.explore-box:nth-child(5){grid-row:5}
.exPics{position:absolute;inset:0;overflow:hidden;background:#0d0d0f}
.exPics>*{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none;object-fit:cover;opacity:0;scale:1.12;transition:opacity .9s,scale 3.6s ease-out}.exPics>.on{opacity:1;scale:1}
.exPics::after{content:'';position:absolute;inset:0;background:linear-gradient(#0004,#0000 35%,#000c)}
.explore-box{position:relative;overflow:hidden}.explore-box:has(.exPics){color:#fff}.explore-box>:is(.mono,h3){position:relative;z-index:1}.explore-box:has(.exPics) :is(.mono,h3){text-shadow:0 1px 8px #000b}.explore-box .exPics{transition:scale .6s}.explore-box:hover .exPics{scale:1.04}
.explore-box h3{font-size:clamp(16px,2vw,32px);margin:0}
@media(max-width:650px){
.explore-panel{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr)}
.explore-heading{padding-top:14px}
.explore-heading h2{margin:.2em 0 .4em}
}
@media(max-width:0px){
.explore-track::after{display:none}
.explore-panel{position:relative;top:auto;height:auto}
.explore-window{overflow:visible}
.explore-boxes{transform:none!important}
}
.route-pixels{position:fixed;inset:0;z-index:29;overflow:hidden}
.route-pixels i{position:absolute;width:48px;height:48px;background:var(--ink);opacity:0}
.explore-box:hover,.explore-box:focus-visible{background:#0000000b}
.explore-detail-heading{min-height:55svh}
.explore-sidebar{position:relative;top:calc(8px - 4vw);display:flex;flex-wrap:wrap;width:fit-content;max-width:100%;margin:0 0 10px clamp(0px,6vw,64px);color:#fff}
.explore-sidebar a{display:block;padding:7px 9px;font-size:clamp(12px,1.2vw,15px)}
.explore-sidebar a:focus-visible{outline:1px solid white;outline-offset:-2px}
.explore-sidebar a[aria-current=page]{font-weight:700}
.explore-tab-slide{position:absolute;top:0;left:0;width:var(--slide-width,0px);height:2px;background:white;pointer-events:none;transform:translate(var(--slide-x,0px),var(--slide-y,0px));transition:transform .3s ease,width .3s ease}
@media(max-width:0px){
.explore-tab-slide{transition:none}
}
.detail.explore-light{background:#fff;color:var(--ink)}
.explore-light .explore-sidebar{color:var(--ink)}
.explore-light .explore-sidebar a:focus-visible{outline-color:var(--ink)}
.explore-light .explore-tab-slide{background:var(--ink)}
.detail.explore-light .project-end-wipe{background:#fff}
.detail.explore-light .project-end-stage>i,.detail.explore-light .project-nav{background:var(--ink)}
.detail.explore-light .project-nav{color:#fff;border-color:#fff3}
.detail.explore-light .project-nav a+a{border-color:#fff3}
.detail.explore-light .project-nav a:hover,.detail.explore-light .project-nav a:focus-visible{background:#fff2}
.route-curtain-horizontal{flex-direction:column}
.route-curtain-horizontal i{margin:0 0 -1px}
.activity-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:clamp(12px,2vw,28px);margin:24px 0 64px}
.activity-card{display:flex;flex-direction:column;border:1px solid #fff4}
.activity-card>div{padding:20px}
.activity-card:hover,.activity-card:focus-visible{background:#fff1}
.activity-card h2{font-size:clamp(20px,2.3vw,36px);margin:.5em 0}
.activity-card p{line-height:1.45}
.activity-photo{display:block;position:relative;overflow:hidden;width:100%}
.activity-photo img{position:absolute;height:auto;max-width:none}
.activity-card .activity-photo{max-width:100%}
.explore-detail-heading:has(+.activity-grid){min-height:0}
.activity-hero{max-width:720px}
.activity-detail .detail-heading{max-width:960px}
.activity-detail p{font-size:clamp(16px,1.6vw,22px);line-height:1.5}
.activity-gallery{margin-top:48px}
.activity-gallery .activity-grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr))}
.activity-stagger{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:5vw;row-gap:clamp(32px,6vw,96px);align-items:start}
.detail .activity-stagger .activity-card{display:flex;grid-column:1;grid-row:1;width:min(100%,360px)}
.detail .activity-stagger .activity-card:nth-child(2){grid-column:2;grid-row:2;margin-top:calc(-1 * clamp(90px,22vw,290px))}
.detail .activity-stagger .activity-card:nth-child(3){grid-row:3}
.detail .activity-stagger .activity-card:focus-visible{opacity:1}
@media(max-width:620px){
.activity-stagger{grid-template-columns:1fr}
.detail .activity-stagger .activity-card:nth-child(2){grid-column:1;margin-top:0;justify-self:end}
}
.activity-meta{display:flex;flex-wrap:wrap;gap:6px;margin:.75rem 0}
.activity-meta span{border:1px solid #fff;color:#fff;padding:4px 7px;font-size:clamp(10px,1.1vw,13px);line-height:1.25}
.explore-light .news-cards .activity-card{background:var(--ink);color:#fff;border-color:var(--ink)}
.explore-light .news-cards .activity-card:hover,.explore-light .news-cards .activity-card:focus-visible{background:#1a1a1a}
.explore-light .news-cards .activity-meta span{border-color:#fff;color:#fff}
.news-source{display:inline-block;border:1px solid currentColor;padding:8px 12px}
.news-preview,.news-embed{display:block;width:100%;border:0}
.news-embed{aspect-ratio:16/9;background:#000}
.news-card-preview{pointer-events:none}
.detail .news-cards .activity-card:nth-child(even){grid-column:2}
.detail .news-cards .activity-card:nth-child(n+4){margin-top:0}
@media(max-width:620px){
.detail .news-cards .activity-card:nth-child(even){grid-column:1;justify-self:end}
}
.news-summary{max-width:720px;margin:32px 0 56px}
.news-summary h2{font-weight:500;font-size:clamp(20px,2vw,28px);margin:0 0 10px}
.news-summary p{margin:0}
#projects .card[hidden]{display:none!important}
#projects a.card{position:relative}
.editTB .award-link > :nth-child(2){cursor:pointer;text-decoration:underline;text-underline-offset:.15em}
.editTB :is(.award-photo,img){cursor:pointer}
#robotics-projects .card[hidden]{display:none!important}
#robotics-projects a.card{position:relative}
#robotics-projects > .card > .badge{display:none}
#robotics-projects > .visual-new-project-tile{width:min(56%,560px);min-height:clamp(180px,30vw,340px);margin:0 auto 5vw var(--g);
 align-content:center;gap:12px;font-size:clamp(36px,6vw,76px);}
.visual-new-project-tile span{font-size:clamp(14px,1.4vw,20px)}
@media(max-width:650px){
#robotics-projects > .visual-new-project-tile{width:calc(100% - 2 * var(--g))}
}
[data-retired-project-info]{display:none!important}
.rover-features .project-feature-card{margin:0;}
.project-feature-card [data-feature-field]{white-space:pre-wrap;overflow-wrap:anywhere}
.editTB .project-feature-card [data-feature-field]{min-height:1em;cursor:text}
.detail .team-activity-grid{display:flex;flex-direction:column;align-items:flex-start}
.detail .team-activity-grid > .activity-card:nth-child(n){margin-top:0}
.detail .team-activity-grid > :nth-child(even of .activity-card:not([hidden])){align-self:flex-end}
@media(max-width:620px){
.detail .team-activity-grid > .activity-card{width:min(88%,360px)}
}
.team-activity-grid .activity-preview{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;}
.activity-photo-slot{aspect-ratio:4/3;background:#181818}
.activity-photo-slot:has(img[src^="data:image/gif"])::before{content:'Photo to be added';position:absolute;inset:0;display:grid;place-items:center;color:white;pointer-events:none;}
.detail .team-activity-grid .activity-card[hidden],.experience-table .award-link[hidden],
.activity-meta > [hidden]{display:none!important}
.editTB :is([data-entry-remove="activity"],[data-entry-remove="award"],[data-entry-remove="custom-card"]){position:absolute;top:6px;right:6px;z-index:8;}
.activity-meta [data-entry-remove="activity-info"]{margin-inline-start:6px;padding:0 4px}
.news-cover-slot{aspect-ratio:16/9}
.activity-hero:has(>.news-cover-slot){max-width:560px}
.editTB [data-entry-remove="news"]{position:absolute;top:6px;right:6px;z-index:8}
.sponsors-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:24px;margin:12px 0 64px}
.explore-detail-heading:has(+.sponsors-grid){min-height:0}
.sponsor-card{position:relative;display:grid;align-content:start;gap:12px;padding:20px;border:1px solid #849bab68;border-radius:12px;text-align:center}
.detail .sponsor-card[data-glide]{display:grid}
.sponsor-card h2,.sponsor-card p{margin:0}
.sponsor-card h2{font-size:clamp(20px,2vw,30px);line-height:1.2}
.sponsor-card strong{margin-top:8px}
.sponsor-logo{aspect-ratio:411/125;background:#fff;border-radius:8px}
.sponsor-logo.activity-photo-slot{background:#181818}
.sponsor-profile>.sponsor-logo{max-width:560px}
.editTB .sponsor-card[data-glide]{transform:none;opacity:1;scroll-margin-top:calc(var(--nav) + 12px)}
.editTB [data-entry-remove="sponsor"]{position:absolute;top:6px;right:6px;z-index:8}
.explore-detail-heading:has(+.faq-list){min-height:0}
.faq-list{max-width:900px;margin:0 0 clamp(32px,6vw,80px)}
.faq-list details{position:relative;overflow:hidden;border:1px solid currentColor;border-radius:10px;margin-bottom:12px}
.faq-list summary{padding:16px 20px;font-size:clamp(16px,1.6vw,20px);font-weight:600;cursor:pointer}
.faq-list summary:focus-visible{outline:2px solid currentColor;outline-offset:-4px;border-radius:8px}
.faq-list details p{margin:0;padding:0 20px 18px;line-height:1.55}
.faq-answer{position:relative}
body:not(.editTB) .faq-list details[open]>summary{position:absolute;inset:0;z-index:2;list-style:none}
body:not(.editTB) .faq-list details[open]>summary::-webkit-details-marker{display:none}
body:not(.editTB) .faq-list details[open]>summary span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
body:not(.editTB) .faq-list details[open] .faq-answer{min-height:58px;padding-top:16px;animation:faq-answer-in .35s cubic-bezier(.215,.61,.355,1) both}
body:not(.editTB) .faq-question-return>summary{animation:faq-question-in .35s cubic-bezier(.215,.61,.355,1) both}
.faq-answer p,.faq-typing{white-space:pre-wrap;overflow-wrap:anywhere}
.faq-is-typing .faq-answer p{opacity:0}
.faq-typing{position:absolute;inset:16px 0 0;padding:0 20px 18px;line-height:1.55;pointer-events:none}
.faq-typing i{font-style:normal;animation:faq-blink 1s step-end infinite}
.faq-glyph{position:relative;animation:faq-shuffle var(--faq-step) cubic-bezier(.215,.61,.355,1) both}
.faq-glyph::before{content:attr(data-shuffle);position:absolute;left:0;top:0;color:var(--faq-shuffle-color);animation:faq-shuffle-pass var(--faq-step) cubic-bezier(.215,.61,.355,1) both}
@keyframes faq-blink{50%{opacity:0}}
@keyframes faq-answer-in{from{transform:translateX(24%)}to{transform:translateX(0)}}
@keyframes faq-question-in{from{transform:translateX(-24%)}to{transform:translateX(0)}}
@keyframes faq-shuffle{from{opacity:.48;left:-.24em}to{opacity:1;left:0}}
@keyframes faq-shuffle-pass{from{opacity:.85;transform:translateX(-.25em)}to{opacity:0;transform:translateX(.6em)}}
@media(max-width:0px){
body:not(.editTB) .faq-list details[open] .faq-answer,
 body:not(.editTB) .faq-question-return>summary{animation:none}
.faq-is-typing .faq-answer p{opacity:1}
.faq-typing{display:none}
}

:root{--red:#cf1d1d;--ember:#f77f23;--nav-h:var(--nav)}
tb-t{display:inline}
[hidden]{display:none!important}
/* The 3D TararBari logo */
.coin-response{pointer-events:none;z-index:0}
.hero.tbHero .coin-response .tbHeroLogo{position:absolute;order:0;right:9%;top:calc(var(--nav) + 2.5svh);width:min(38vw,64svh);height:auto;max-height:none;margin:0;aspect-ratio:1;background:none;box-shadow:none;border-radius:0;pointer-events:auto}
.tbHeroLogo img{border-radius:50%;background:var(--paper)}
@media(max-width:650px){.hero.tbHero .coin-response .tbHeroLogo{right:50%;transform:translateX(50%);top:36%;width:min(66vw,36svh)}}
.brand-logo{background:var(--paper);border-radius:50%}
@media(max-width:650px){header>a>span{display:none}}
/* Phones and tablets: a solid menu; the lists move with the scroll as on a laptop */
@media(max-width:1000px){
header{mix-blend-mode:normal;background:#050505;color:#fff}
.experience-panel{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr);gap:12px}
.experience-heading{position:relative;z-index:2;background:var(--paper);padding-bottom:10px}
.skill-pixel-enter b,.skill-pixel-exit b{margin-right:-1px}
.explore-track{--explore-box-height:clamp(170px,30svh,320px)}
}
@media(max-width:650px){
.experience-table .row.mono:not(.award-link){display:none}
.experience-table .award-link{grid-template-columns:132px auto minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:4px 14px;align-items:start;padding:14px 0;font-size:17px}
.experience-table .award-link>span:not(.award-photo){padding-block:0}
.award-link>.award-photo{grid-area:1/1/4/2;align-self:start;height:112px;min-height:0}
.award-link>[data-field=rank]{grid-area:1/2}.award-link>[data-field=rank]::before{content:'Rank '}
.award-link>[data-field=year]{grid-area:1/3;justify-self:end;white-space:nowrap}
.award-link>[data-field=name]{grid-area:2/2/3/4;font-size:20px;font-weight:600;line-height:1.15}
.award-link>[data-field=award]{grid-area:3/2/4/4}
}
/* About our project */
.fanSlot{position:relative;z-index:5;margin-top:-100svh;pointer-events:none}
.fanSlot .fanWipe{height:250svh;margin-top:0}
.fanSlot .fan h2{font:400 84px/1 Arial,Helvetica,sans-serif;letter-spacing:-.075em}
.fanSlot .fanCard{border-radius:0}
.fanSlot .fanIcon{border-radius:0;background:var(--ink);color:#fff}
.fanSlot .fanCard:hover{box-shadow:0 12px 0 -2px var(--ink)}
.fanSlot .fanCard:hover h3{color:inherit}
.hero-track:has(.fanSlot)+.projects{margin-top:0}
/* The whole word TEAM always fits */
.team-float{min-height:0;padding:clamp(24px,6svh,64px) 0;overflow:visible}
@media(max-width:810px){.fanSlot .fan h2{font-size:clamp(26px,5svh,44px)}}
@media(max-width:0px){.fanSlot{margin-top:0}.fanSlot .fanWipe{height:auto}}
/* Contact and closing lines */
.projectIntro{max-width:46ch;margin:.4em 0 1em;font-size:clamp(17px,1.6vw,24px);line-height:1.4}
footer .slogan{margin:0 0 auto;padding:calc(var(--nav) + 3vw) 0 6vw;font-size:clamp(30px,5vw,84px);letter-spacing:-.06em;line-height:1.05}
footer .closing{display:flex;flex-wrap:wrap;gap:8px 32px}
footer p{margin:0}
/* Models, videos, websites */
.tbModels{border-color:#fff5}.tbModels h2,.rover-features h2{font-weight:400}
.tbMemberWebsite{margin:0 0 32px}.tbMemberWebsite a:hover{color:inherit!important;background:#fff2}
/* Pictures */
.media img.pic-square{width:min(77%,54svh);height:auto;aspect-ratio:1;object-fit:cover}
.media img.pic-small{width:min(82%,54svh);height:auto;max-height:92%;object-fit:contain}
.media img.pic-fit{object-fit:contain}
.activity-photo img.whole{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.award-photo-pending{display:grid;place-items:center;min-height:40px;font:14px Arial,sans-serif}
.activity-photo-slot .award-photo-pending{position:absolute;inset:0;color:#fff}
.news-frame{display:block}.news-empty{aspect-ratio:16/9;background:#181818;color:#fff}
.rover-features img{max-width:100%}
.sponsor-card .activity-photo,.sponsor-profile .activity-photo{border-radius:8px}
.badges{display:contents}
.rankLine{margin:0}
.listTitle{display:flex;align-items:center;gap:16px}
.detail-page{position:relative}
.tbExtra:empty{display:none}
.tbWebsite{margin:0 0 28px}.tbWebsite:has(>.tbEditOnly:only-child){margin:0}
body:not(.editTB) .tbEditOnly{display:none}
body:not(.editTB) .profile-contacts>:has([data-field]:empty){display:none}
body:not(.editTB) .project-description p:empty{display:none}
nav:has(.adminLink:not([hidden])){grid-template-columns:.9fr 2fr 1fr 1fr 1fr 1.25fr!important}
/* Edit mode */
body.editTB tb-t:hover,body.editTB :is(em,[data-field],[data-item],.award-photo-pending):hover{outline:2px solid #09f;outline-offset:2px}
body.editTB .news-embed{pointer-events:none}
body.editTB [data-remove]{position:relative}
body.editTB .media img,body.editTB .card:hover .media>*{transform:none}
[data-site-control]{background:#fff!important;color:#111!important;border:1px solid #111!important;font:600 20px/1 Arial!important;letter-spacing:0!important;border-radius:8px}
[data-site-control^="Remove"]{background:#cf1d1d!important;color:#fff!important;border-color:#fff!important}
[data-arr] [data-site-control]{position:static!important;min-width:24px;min-height:24px;padding:2px 6px;margin:2px 6px 2px 2px;font-size:15px!important}
[data-arr="gallery"] [data-site-control],[data-arr="features"] [data-site-control]{align-self:start;justify-self:start}
.rover-features section{position:relative}
[data-arr] :is(section,.activity-photo)>[data-site-control]{position:absolute!important;top:4px;right:4px;margin:0}
.detail-page>[data-site-control]{top:0!important;right:0!important}
.label [data-site-control],.experience-heading [data-site-control],.listTitle [data-site-control]{position:static;margin-left:12px;min-width:42px;min-height:42px}
/* Admin page */
/* Contact: the cards and the letter, on plain black */
#contact{--red:#cf1d1d;--ember:#f77f23;--nav-h:var(--nav);padding-inline:0}
#contact>:not([data-slot]){margin-inline:var(--g)}
#contact .contact-lightfall{background:var(--ink)!important}
#contact .contact-lightfall::before,#contact .contact-lightfall::after{content:none}
#contact .tbContact{font-family:Arial,sans-serif}
#contact .slogan{padding-top:4vw}
@keyframes ct-stamp{40%{transform:scale(1.25) rotate(-14deg)}}
.onAdmin .hero-track{display:none}
#root>.adminPage{background:var(--paper);color:#0b0b0d;padding:calc(var(--nav) + 40px) 5vw 180px;font-family:Arial,sans-serif}
.adminPage :is(h1,h2){font-weight:700;letter-spacing:-.04em}
`;
const home = String.raw`<img class="brand-logo" src="{{logo}}" alt=""><header><a href="#home"><span>TararBari</span></a><nav><a href="#projects"><span><em>01</em> Team</span></a><a href="#about"><span><em>02</em> Competitions and Achievements</span></a><a href="#project-scroll"><span><em>03</em> Projects</span></a><a href="#explore-scroll"><span><em>04</em> Explore</span></a><a href="#contact"><span><em>05</em> Contact</span></a><a class="adminLink" href="#/admin-profile" hidden><span>Admin Profile</span></a></nav></header>
<div class="cursor" hidden></div><a class="scroll" href="#projects">{ SCROLL } ↓</a>
<main id="home">
<div class="hero-track"><section class="hero tbHero">
<div class="meta"><span>Student Robotics Team</span><span>Mars Rovers <em>&amp; Robots</em></span></div>
<div class="hero-team"><span>TEAM</span><strong>Tararbari</strong></div><div class="coin-response"><div class="tbHeroLogo" role="img" aria-label="Team TararBari 3D rover emblem"><img src="{{logo}}" alt=""><canvas aria-hidden="true"></canvas></div></div>
<h1><span><b>A <em>robotics team</em></b></span><span><b>of young talented sparks of <em>Bangladesh.</em></b></span></h1>
<div class="honors"><b>W.</b><small>Honors</small></div>
</section>
<div class="fanSlot" data-slot="fan"></div>
</div><section class="projects light" id="projects"><div class="team-float"><h2>TEAM</h2></div><div class="label" data-add="Team">Featured work</div></section>
<div class="wipe reverse" aria-hidden="true"></div>
<section class="about-track" id="about"><div class="statement"><span class="mono reveal">{ ABOUT }</span><h2 class="reveal">TEAM competitions and <em>achievements</em></h2><p class="reveal">Have a look at what we have brought back to Bangladesh</p></div></section>
<div class="wipe" aria-hidden="true"></div>
<section class="profile light"><span class="mono">{ PROFILE }</span><h2 class="profile-intro">From a single LED to Mars rovers that win medals for Bangladesh.</h2><div class="experience-track" id="awards"><div class="experience-panel"><div class="experience-heading" data-add="Awards"><span class="mono">{ ABOUT }</span><h3>Awards and Competitions</h3></div><div class="experience-table"><div class="row mono"><span aria-hidden="true"></span><span>RANK</span><span>COMPETITIONS</span><span>AWARD</span><span>YEAR</span></div>
</div></div></div><section class="skill-pixel-track" id="project-scroll" aria-labelledby="project-pixel-title"><div class="skill-pixel-panel"><div class="skill-pixel-enter" aria-hidden="true"></div><div class="skill-pixel-copy"><span class="mono">{ PROJECTS }</span><h2 id="project-pixel-title">Project</h2><p>From a LED to a working prototype, have a look at what we build</p></div><div class="skill-pixel-exit" aria-hidden="true"></div></div></section><section class="projects project-gallery" id="robotics-projects" aria-label="Robotics projects"><div class="label" data-add="Projects">Projects</div></section><section class="skill-pixel-track" id="explore-scroll" aria-labelledby="explore-pixel-title"><div class="skill-pixel-panel"><div class="skill-pixel-enter" aria-hidden="true"></div><div class="skill-pixel-copy"><span class="mono">{ EXPLORE }</span><h2 id="explore-pixel-title">Explore More</h2></div><div class="skill-pixel-exit" aria-hidden="true"></div></div></section><section class="explore-track" id="explore" aria-labelledby="explore-title"><div class="explore-panel"><div class="explore-heading"><span class="mono">{ EXPLORE }</span><h2 id="explore-title">Explore More</h2></div><div class="explore-window"><div class="explore-boxes"><a class="explore-box" href="#explore-item/team-activities"><span class="mono">01</span><h3>Team Activities</h3></a><a class="explore-box" href="#explore-item/news"><span class="mono">02</span><h3>News</h3></a><a class="explore-box" href="#explore-item/sponsors"><span class="mono">03</span><h3>Sponsors</h3></a><a class="explore-box" href="#explore-item/faq"><span class="mono">04</span><h3>FAQ</h3></a></div></div></div></section></section>
<div class="wipe reverse" aria-hidden="true"></div><footer id="contact"><div data-slot="contact"></div><p class="slogan">Let’s build a brighter Bangladesh!</p><div class="closing"><a class="mono" href="#home">{ BACK TO TOP }</a><span class="mono">Made in Bangladesh</span></div></footer></main>
<article class="detail" hidden></article>`;
const teamStory = String.raw`<section class="project-description team-story"><h2 data-glide>Our team story</h2><div class="story-copy"><p data-glide>We design and develop student rover systems that combine mechanics, electronics, software, science and teamwork into one challenging engineering platform.</p><p data-glide>Every great journey begins with a spark of curiosity.</p><p data-glide>For Team TararBari, that spark came in 2023, when we joined the Space Innovation Camp and participated in a Space Exploration Olympiad. At the time, robotics was completely new to us. We had never built a robot, programmed a microcontroller, or worked with motors and electronics.</p><p data-glide>Then we saw other students building robots, programming Arduino boards, connecting motors, and turning ideas into working machines. At the same time, we learned about space exploration and how organizations like NASA use satellites, robotic systems, and spacecraft to explore beyond Earth. We became fascinated.</p><p data-glide>We asked ourselves a simple question:</p><p data-glide>“If they can build robots, why can’t we?”</p><p data-glide>That question became the beginning of our journey.</p><p data-glide>We started from the very basics—learning how batteries work, how motors rotate, and how a battery can power a motor to make a simple vehicle move. Everything was hands-on. Step by step, experiment by experiment, our curiosity grew into a passion for robotics.</p><p data-glide>To develop our skills further, we joined a robotics institution where we learned programming, electronics, mechanical design, and robot building. As our knowledge grew, so did our ambitions.</p><p data-glide>Then came our first major challenge: building a Mars Rover.</p><p data-glide>We researched space exploration and Mars rovers and decided to create our own. With a budget of only 7,000 BDT, we built a small Mars Rover and equipped it with several unique features. We took our creation to the World Invention Competition and Exhibition (WICE) 2025 National Round, where we competed alongside nearly 1,000 teams.</p><p data-glide>And then came a moment we will never forget.</p><p data-glide>We won our first Gold Medal and were selected for the international round.</p><p data-glide>For us, this was more than an award. It was proof that even as young students, we could turn an idea into something real. That achievement gave us a new question:</p><p data-glide>“If we have come this far, why not go even further?”</p><p data-glide>And we did.</p><p data-glide>We continued learning through programs and organizations including Space Innovation Camp and Dreams of Bangladesh, while continuously improving our engineering and robotics skills. We redesigned and developed a much larger and more advanced Mars Rover, investing approximately 180,000 BDT in its research, development, and construction.</p><p data-glide>Our journey then took us to the WICE 2025 International Round at SEGi University, Malaysia. There, we represented Bangladesh with our Mars Rover and achieved another Gold Medal, along with the MICCA Special Gold Award.</p><p data-glide>We continued our journey through ISIF 2025 and IWC 2025, achieving further Gold Medals and earning opportunities to participate in international rounds in Indonesia.</p><p data-glide>Along the way, our work was also recognized by organizations such as Akij House, where we received appreciation for our achievements and efforts as young innovators.</p><p data-glide>But for us, the awards are not the destination.</p><p data-glide>They are milestones on a much bigger journey.</p><p data-glide>Today, Team TararBari is more than a robotics team. We are students who are learning to transform curiosity into knowledge, knowledge into engineering, and engineering into innovation.</p><p data-glide>We build robots not only for competitions, but with bigger dreams in mind—for space exploration, solving real-world problems, supporting humanity, education, research, and the challenges of tomorrow.</p><p data-glide>We know that we still have a long way to go. But every project teaches us something new. Every failure makes us better. Every idea takes us one step further.</p><p data-glide>We are students today, but we are building the skills to become the engineers, scientists, innovators, and explorers of tomorrow.</p><p data-glide>Our journey has only just begun.</p><p data-glide>We will keep learning.<br>We will keep building.<br>We will keep dreaming beyond boundaries.</p><p data-glide>And one day, we hope to see our robots go farther than competitions, farther than Earth—and perhaps, all the way to space.</p><p data-glide>Because we believe that what seems impossible today can become possible tomorrow.</p></div></section><section class="project-description team-story"><h2 data-glide>Why Mars?</h2><div class="story-copy"><p data-glide>Mars exploration creates a powerful environment for learning autonomous navigation, imaging, communications, power management and scientific instrumentation.</p></div></section><section class="project-description team-story"><h2 data-glide>How We Work</h2><div class="story-copy"><p data-glide>We prototype, test, fail, learn and improve. Every generation of the rover becomes a practical classroom for the entire team.</p></div></section>`;

const esc = v => String(v ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const isAdmin = () => /^#\/?(admin-(login|profile)\/?|123#edit#321#?)$/.test(location.hash);

// Links made for the other template still open the matching page here.
const aliases = {'/': 'home', '/team': 'work/wagamama', '/works': 'projects', '/photography': 'awards', '/about': 'project-scroll', '/explore': 'explore-scroll',
 '/contact': 'contact', '/explore/news': 'explore-item/news', '/explore/activities': 'explore-item/team-activities', '/explore/sponsor': 'explore-item/sponsors', '/explore/faq': 'explore-item/faq'};
function place(hash) {
 const path = decodeURIComponent(hash.replace(/^#/, '')).replace(/(.)\/$/, '$1');
 return aliases[path] || path.replace(/^\/members\//, 'work/').replace(/^\/project\//, 'project/').replace(/^\/explore\/news\//, 'news-item/').replace(/^\/explore\/sponsor\//, 'sponsor/') || 'home';
}

const exploreItems = [['team-activities', 'Team Activities', 'Activities'], ['news', 'News', 'News'], ['sponsors', 'Sponsors', 'Sponsors'], ['faq', 'FAQ', 'FAQ']];
const kinds = {
 work: {set: 'Team', back: '#home', backText: 'HOME', next: 'TEAM MEMBER', name: m => m.name, field: 'name'},
 award: {set: 'Awards', back: '#awards', backText: 'AWARDS', next: 'AWARD', name: a => a.name, field: 'name'},
 project: {set: 'Projects', back: '#robotics-projects', backText: 'PROJECTS', next: 'PROJECT', name: p => p[0], field: 0},
 activity: {set: 'Activities', back: '#explore-item/team-activities', backText: 'ACTIVITIES', next: 'ACTIVITY', name: a => a[1], field: 1},
 'news-item': {set: 'News', back: '#explore-item/news', backText: 'NEWS', next: 'NEWS ITEM', name: a => a[2], field: 2},
 sponsor: {set: 'Sponsors', back: '#explore-item/sponsors', backText: 'SPONSORS', next: 'SPONSOR', name: a => a[2], field: 2},
 'explore-item': {back: '#explore', backText: 'EXPLORE', next: 'EXPLORE ITEM', name: a => a[1]}
};
const idOf = (set, item, i) => String(set === 'Awards' ? i : item.id || item[0]);
const about = {id: 'wagamama', name: 'About Us'};
function where(hash, sets) {
 const [kind, ...rest] = place(hash).split('/'), id = rest.join('/'), k = kinds[kind];
 if (!k || !id) return null;
 const items = kind === 'explore-item' ? exploreItems : kind === 'work' ? [about, ...sets.Team] : sets[k.set];
 const shift = kind === 'work' ? 1 : 0, i = items.findIndex((x, n) => idOf(k.set, x, n) === id);
 if (i < 0) return null;
 return {kind, k, items, i, shift, item: items[i], set: kind === 'explore-item' ? exploreItems[i][2] : items[i] === about ? null : k.set, index: kind === 'explore-item' ? 0 : i - shift};
}

// ---- Project extras that only this template shows until they are edited ----
const rovers = {
 '0': {tags: ['2025', 'Robotics', 'Standby'], photo: 'assets/first-template/rover-v1.png', overview: 'Our first-generation Mars rover is a research and engineering platform.', features: [
  'Live Camera: View a real-time feed from an ESP32-CAM.', 'Obstacle Avoidance: The rover avoids obstacles in autonomous mode.', 'Manual Mode: Drive the rover manually from a phone.',
  'Automatic Solar Panel Cleaning: Clears dust from the solar panel.', 'Soil Test: Measures soil moisture.']},
 '1': {tags: ['2025', 'Robotics', 'Development'], photo: 'assets/first-template/rover-v2.webp', overview: 'Our second-generation Mars rover improves terrain handling, adds multi-camera vision, and integrates modular control and health monitoring.', features: [
  'Mobility: Improved chassis and terrain handling.', 'Multi-camera Vision: Mission observation and operator feedback.', 'Integrated Electronics: Modular control and health monitoring.',
  'Mission Software: Navigation, control, and diagnostics.', 'Live Camera: Real-time imaging for the operator.', 'Navigation: Positioning, obstacle handling, and driving procedures.',
  'Autonomous Mode: The rover can move independently and avoid obstacles.', 'Automatic Solar Panel Cleaning: Clears dust from the solar panel.', 'Real-Time Data: Power-system monitoring and telemetry.',
  'Communication: Radio, Wi-Fi, and control links.', 'Diagnostics: Subsystem status, health checks, and testing.', 'Soil Moisture Sensor: Measures moisture in the soil.', 'Robotic Arm',
  'Assistant Robot: A concept for supporting future Mars Sample Return missions.', 'Iron Oxide Concept']}
};
const sample = {overview: 'This prototype takes a robotics idea from a sketch to a working build. The team tests one change at a time and uses the results to improve the next version.', features: [
 'Mechanical Design: The chassis is designed so the team can reach and swap components during testing.',
 'Electronics and Control: The controller coordinates the motors and sensors so the team can tune how the robot responds.',
 'Testing and Iteration: The team repeats short test runs to check consistency and decide what to improve next.']};
// The list an item shows right now, including the built-in text above.
function list(item, key) {
 if (item[key]) return item[key];
 if (key === 'features') return item.extras?.length ? item.extras : (rovers[item.id] || sample).features;
 if (key === 'tags') return rovers[item.id]?.tags || [];
 return [];
}

const overview = p => p.about ?? (rovers[p.id]?.overview || p[2] || sample.overview);
const projectLabel = p => rovers[p.id] ? 'MARS ROVER' : 'TARARBARI PROJECT';
const awardStory = a => a.about ?? 'Team TararBari competed at ' + a.name + ' in ' + a.year + '. Result: ' + a.award + '. This overview can be expanded with the story behind the entry and what the team learned.';

// ---- Pictures. photo1 is a picture chosen for this template only. ----
const original = {'assets/embedded-10-13f089911935.webp': rovers['0'].photo, 'assets/embedded-11-5691fc849149.webp': rovers['1'].photo};
function picture(item, shared, alt) {
 const src = item.photo1 || original[shared] || shared;
 if (!src) return '<span class="award-photo-pending" data-pic="photo1">Add photo</span>';
 const kind = /embedded-0[5-9]-/.test(src) ? 'pic-square' : /embedded-1[2-7]-|first-template\/rover/.test(src) ? 'pic-small' : /embedded-(02|03|21)-|^https?:/.test(src) ? 'pic-cover' : 'pic-fit';
 return '<img decoding="async" class="' + kind + '" data-pic="photo1" src="' + esc(src) + '" alt="' + esc(alt) + '">';
}
// "Instagram https://..." becomes a link called Instagram.
function splitLink(text) {
 const m = /^data:|saved\/files\//.test(text) ? null : String(text ?? '').match(/(?:https?:\/\/|www\.|mailto:|tel:)\S+/i);
 if (!m) return null;
 const label = String(text).replace(m[0], '').replace(/[\s·|:-]+$/, '').trim();
 return {href: /^(http|mailto|tel)/i.test(m[0]) ? m[0] : 'https://' + m[0], label: label || m[0].replace(/^(https?:\/\/(www\.)?|mailto:|tel:)/i, '').replace(/\/$/, '')};
}
function chip(key, i, text, attrs = '') {
 const link = splitLink(text), item = attrs + ' data-item="' + key + ':' + i + '"';
 return link ? '<a' + item + ' data-raw="' + esc(text) + '" href="' + esc(link.href) + '" target="_blank" rel="noopener noreferrer">' + esc(link.label) + '</a>' : '<span' + item + '>' + esc(text) + '</span>';
}
const media = html => '<div class="media" style="--tone:#181818">' + html + '</div>';
const badges = (values, key) => '<span class="badges" data-arr="' + key + '">' + values.map((v, i) => '<span class="badge" data-item="' + key + ':' + i + '">' + esc(v) + '</span>').join('') + '</span>';
const extras = (a, key = 'extras') => '<div class="tbExtra" data-arr="' + key + '">' + (a[key] || []).map((x, i) => '<div class="tbExtraItem">' + (/^data:image\/|saved\/files\//.test(x) ? '<img decoding="async" data-pic="' + key + ':' + i + '" src="' + esc(x) + '" alt="">' : chip(key, i, x)) + '</div>').join('') + '</div>';
const bind = (set, i) => ' data-set="' + set + '" data-index="' + i + '"';
const description = (title, field, text) => '<section class="project-description"><h2 class="mono" data-glide>' + title + '</h2><p data-glide data-field="' + field + '">' + esc(text) + '</p></section>';
const website = () => '<div data-slot="website"></div>';

function draw(ctx) {
 const sets = ctx.sets, sheetWidths = [694, 923, 1094, 1280];
 function crop(photo, pic, alt) {
  const attrs = ' data-pic="' + pic + '" alt="' + esc(alt) + '"';
  if (!Array.isArray(photo)) return '<span class="activity-photo activity-photo-slot">' + (photo ? '<img decoding="async" class="whole"' + attrs + ' src="' + esc(photo) + '">' : '<span class="award-photo-pending" data-pic="' + pic + '">Add photo</span>') + '</span>';
  const [n, x, y, w, h] = photo.map(Number);
  return '<span class="activity-photo" style="aspect-ratio:' + w + '/' + h + '"><img' + attrs + ' src="' + esc(ctx.pics['activity-reference-' + n + '.png']) + '" style="width:' + 100 * sheetWidths[n] / w + '%;left:' + -100 * x / w + '%;top:' + -100 * y / h + '%"></span>';
 }
 const activityMeta = a => '<div class="activity-meta">' + [3, 4, 5, 6].map(f => '<span data-field="' + f + '">' + esc(a[f]) + '</span>').join('') + '</div>';
 function newsMedia(a, page) {
  const m = a[4], src = a.photo1 || (m.facebook || m.youtube && page ? '' : ctx.pics[m.preview] || m.preview);
  if (src) return '<img decoding="async" class="news-preview" data-pic="photo1" src="' + esc(src) + '" alt="' + esc(a[2]) + '" loading="lazy">';
  const frame = m.youtube ? 'https://www.youtube-nocookie.com/embed/' + m.youtube : /^https:\/\/www\.facebook\.com\/plugins\//.test(m.preview || '') ? m.preview : '';
  if (!frame) return '<span class="award-photo-pending news-empty" data-pic="photo1">Add photo</span>';
  return '<span class="award-photo-pending news-frame" data-pic="photo1"><iframe class="news-embed' + (page ? '' : ' news-card-preview') + '" src="' + esc(frame) + '" title="' + esc(a[2]) + '" loading="lazy" allowfullscreen' + (page ? '' : ' tabindex="-1"') + '></iframe></span>';
 }
 function sponsorLogo(a) {
  const src = a.photo1 || a.photo;
  if (src || a[4] == null) return '<span class="activity-photo activity-photo-slot sponsor-logo">' + (src ? '<img decoding="async" class="whole" data-pic="photo1" src="' + esc(src) + '" alt="' + esc(a[2]) + '">' : '<span class="award-photo-pending" data-pic="photo1">Add logo</span>') + '</span>';
  return '<span class="activity-photo sponsor-logo"><img decoding="async" data-pic="photo1" src="assets/embedded-25-31bb732d905f.webp" alt="' + esc(a[2]) + '" style="width:' + 1747 / 411 * 100 + '%;left:' + -a[4] / 411 * 100 + '%;top:' + -a[5] / 125 * 100 + '%"></span>';
 }
 const card = (set, i, href, photo, over, title, field, under, tags) => '<a class="card reveal" data-remove' + bind(set, i) + ' href="' + href + '">' + media(photo) + over + '<h3 data-field="' + field + '">' + esc(title) + '</h3>' + under + tags + '</a>';

 const teamCards = () => '<a class="card reveal" href="#work/wagamama"><div class="media" style="--tone:#181818"><img decoding="async" src="assets/embedded-02-ce9fed18f618.webp" alt="Team TararBari"></div><h3>About Us</h3><span class="badge">Team Foundation</span><span class="badge">How it started</span></a>' +
  sets.Team.map((m, i) => card('Team', i, '#work/' + esc(m.id), picture(m, m.photo, m.name), '<span class="client" data-field="role">' + esc(m.role) + '</span>', m.name, 'name', '', badges(m.skills || [], 'skills'))).join('');
 const projectCards = () => sets.Projects.map((p, i) => card('Projects', i, '#project/' + esc(p.id), picture(p, p[1], p[0]), rovers[p.id] ? '<span class="client">MARS ROVER</span>' : '', p[0], 0, p[2] ? '<span class="client" data-field="2">' + esc(p[2]) + '</span>' : '', badges(list(p, 'tags'), 'tags'))).join('');
 const awardRows = () => sets.Awards.map((a, i) => {
  const src = a.photo1 || a.photo;
  return '<a class="row award-link" data-remove' + bind('Awards', i) + ' href="#award/' + i + '">' + (src ? '<span class="award-photo"><img decoding="async" data-pic="photo1" src="' + esc(src) + '" alt="' + esc(a.name) + '"></span>' : '<span class="award-photo award-photo-pending" data-pic="photo1">To be added</span>') +
   '<span data-field="rank">' + (i + 1) + '</span><span data-field="name">' + esc(a.name) + '</span><span data-field="award">' + esc(a.award) + '</span><span data-field="year">' + esc(a.year) + '</span></a>';
 }).join('');

 const pages = {
  work(m) {
   if (m === about) return '<div class="detail-heading"><h1 data-glide>About Us</h1><div data-glide><span class="badge">Team Foundation</span><span class="badge">How it started</span></div></div>' + media('<img decoding="async" src="assets/embedded-02-ce9fed18f618.webp" alt="Team TararBari">') + teamStory +
    '<figure class="project-footer-image"><img decoding="async" src="assets/embedded-21-0ceea4a53fd9.webp" alt="Team TararBari at the WICE exhibition"></figure>';
   const phone = m.phone || '', digits = phone.replace(/\D/g, '');
   return '<div class="detail-heading"><span class="mono" data-glide data-field="role">' + esc(m.role) + '</span><h1 data-glide data-field="name">' + esc(m.name) + '</h1><div data-glide>' + badges(m.skills || [], 'skills') + '</div></div>' + media(picture(m, m.photo, m.name)) +
    description('KEY RESPONSIBILITIES', 'bio', m.bio) + extras(m) +
    '<section class="profile-contacts" aria-label="Contact details" data-arr="socials"><a data-glide href="mailto:' + esc(m.email) + '">✉️ <span data-field="email">' + esc(m.email) + '</span></a><a data-glide href="tel:' + esc(phone) + '">☎️ <span data-field="phone">' + esc(phone) + '</span></a>' +
    (digits && m.id !== 'verizon' ? '<a data-glide data-toggle="whatsapp"' + (m.whatsapp === 'off' ? ' data-tb-gone' : '') + ' href="' + esc(/^https?:/i.test(m.whatsapp || '') ? m.whatsapp : 'https://wa.me/' + digits) + '">💬 WhatsApp</a>' : '') + (m.socials || []).map((x, i) => chip('socials', i, x, ' data-glide')).join('') + '</section>' + website(m);
  },
  award(a, i) {
   const src = a.photo1 || a.photo;
   return '<div class="detail-heading"><p class="mono rankLine" data-glide>Rank <span data-field="rank">' + (i + 1) + '</span></p><h1 data-glide data-field="name">' + esc(a.name) + '</h1><div data-glide><span class="badge" data-field="award">' + esc(a.award) + '</span><span class="badge" data-field="year">' + esc(a.year) + '</span></div></div>' +
    media(src ? '<img decoding="async" data-pic="photo1" src="' + esc(src) + '" alt="' + esc(a.name) + '">' : '<span class="award-photo-pending" data-pic="photo1">To be added</span>') +
    description('OVERVIEW', 'about', awardStory(a)) + extras(a) +
    '<figure class="project-footer-image' + (a.photo2 === 'none' ? ' tbEditOnly' : '') + '"><img decoding="async" data-pic="photo2" src="' + esc(a.photo2 && a.photo2 !== 'none' ? a.photo2 : 'assets/wro-team-display.webp') + '" alt="Team TararBari with its robot display">' + (a.photo2 || a.name === 'WRO National Round' ? '' : '<figcaption class="mono">Placeholder photo · WRO National Round</figcaption>') + '</figure>';
  },
  project(p) {
   return '<div class="detail-heading">' + '<span class="mono" data-glide>' + projectLabel(p) + '</span><h1 data-glide data-field="0">' + esc(p[0]) + '</h1><p data-glide class="projectIntro' + (p[2] ? '' : ' tbEditOnly') + '" data-field="2">' + esc(p[2] || 'Add a short description') + '</p><div data-glide>' + badges(list(p, 'tags'), 'tags') + '</div></div>' + media(picture(p, p[1], p[0])) +
    description('OVERVIEW', 'about', overview(p)) + extras(p, 'notes') +
    '<section class="rover-features"><h2 data-glide>Project Features</h2><div data-arr="features">' + list(p, 'features').map((f, i) => {
     if (/^data:image\/|saved\/files\//.test(f)) return '<section data-glide><img decoding="async" data-pic="features:' + i + '" src="' + esc(f) + '" alt=""></section>';
     const [title, ...rest] = String(f).split(': ');
     return '<section data-glide><h3 data-item="features:' + i + '"' + (rest.length ? ' data-part="0"' : '') + '>' + esc(title) + '</h3>' + (rest.length ? '<p data-item="features:' + i + '" data-part="1">' + esc(rest.join(': ')) + '</p>' : '') + '</section>';
    }).join('') + '</div></section><div data-slot="media"></div>';
  },
  activity(a) {
   return '<div class="activity-detail"><div class="detail-heading"><span class="mono" data-glide data-field="2">' + esc(a[2]) + '</span><h1 data-glide data-field="1">' + esc(a[1]) + '</h1>' + activityMeta(a) + '<p data-glide data-field="7">' + esc(a[7]) + '</p></div><div class="activity-hero">' + crop(a.photo1 || a[8], 'photo1', a[1]) + '</div>' + extras(a) +
    '<section class="activity-gallery"><h2 data-glide>Activity Gallery</h2><div class="activity-grid" data-arr="gallery">' + (a[9] || []).map((x, i) => crop(x, 'gallery:' + i, a[1] + ' gallery photo ' + (i + 1))).join('') + '</div></section></div>';
  },
  'news-item'(a) {
   const m = a[4], label = m.youtube || (m.url || '').includes('/reel/') ? 'Watch original video ↗' : m.facebook ? 'View original Facebook post ↗' : 'Read original article ↗';
   return '<div class="activity-detail"><div class="detail-heading"><span class="mono" data-glide data-field="1">' + esc(a[1]) + '</span><h1 data-glide data-field="2">' + esc(a[2]) + '</h1><p data-glide data-field="3">' + esc(a[3]) + '</p>' + (/^https?:/.test(m.url || '') ? '<a class="news-source" href="' + esc(m.url) + '" target="_blank" rel="noopener noreferrer">' + label + '</a>' : '') +
    '</div><div class="activity-hero">' + newsMedia(a, true) + '</div><section class="news-summary"><h2>Coverage summary</h2><p data-field="summary">' + esc(ctx.summary(a[0])) + '</p></section>' + extras(a) + '</div>';
  },
  sponsor(a) {
   return '<section class="sponsor-profile"><div class="detail-heading"><span class="mono" data-field="1">' + esc(a[1]) + '</span><h1 data-field="2">' + esc(a[2]) + '</h1><p data-field="3">' + esc(a[3]) + '</p>' + website(a) + '</div>' + sponsorLogo(a) + '<section class="news-summary"><h2>Partnership overview</h2><p data-field="6">' + esc(a[6] ?? a[3]) + '</p></section>' + extras(a) + '</section>';
  },
  'explore-item'([slug, title, set]) {
   const lists = {
    'team-activities': () => '<section class="activity-grid activity-stagger team-activity-grid" aria-label="Team activities">' + sets.Activities.map((a, i) => '<a class="activity-card" data-glide data-remove' + bind('Activities', i) + ' href="#activity/' + esc(a[0]) + '">' + crop(a.photo1 || a[8], 'photo1', a[1]) + '<div><span class="mono" data-field="2">' + esc(a[2]) + '</span><h2 data-field="1">' + esc(a[1]) + '</h2>' + activityMeta(a) + '<p class="activity-preview" data-field="7">' + esc(a[7]) + '</p><strong>Details &amp; Gallery →</strong></div></a>').join('') + '</section>',
    news: () => '<section class="activity-grid activity-stagger news-cards" aria-label="News and media">' + sets.News.map((a, i) => '<a class="activity-card" data-glide data-remove' + bind('News', i) + ' style="grid-row:' + (i + 1) + '" href="#news-item/' + esc(a[0]) + '">' + newsMedia(a) + '<div><span class="mono" data-field="1">' + esc(a[1]) + '</span><h2 data-field="2">' + esc(a[2]) + '</h2><div class="activity-meta"><span data-field="3">' + esc(a[3]) + '</span></div><strong>View News →</strong></div></a>').join('') + '</section>',
    sponsors: () => '<section class="sponsors-grid" aria-label="Sponsor profiles">' + sets.Sponsors.map((a, i) => '<a class="sponsor-card" data-glide data-remove' + bind('Sponsors', i) + ' href="#sponsor/' + esc(a[0]) + '">' + sponsorLogo(a) + '<span class="mono" data-field="1">' + esc(a[1]) + '</span><h2 data-field="2">' + esc(a[2]) + '</h2><p data-field="3">' + esc(a[3]) + '</p><strong>Partner Profile →</strong></a>').join('') + '</section>',
    faq: () => '<section class="faq-list" aria-label="Frequently asked questions">' + sets.FAQ.map((a, i) => '<details name="tararbari-faq" data-remove' + bind('FAQ', i) + '><summary><span data-field="0">' + esc(a[0]) + '</span></summary><div class="faq-answer"><p data-field="1">' + esc(a[1]) + '</p>' + extras(a) + '</div></details>').join('') + '</section>'
   };
   return '<div class="detail-heading explore-detail-heading"><aside class="explore-sidebar" aria-label="Explore sections">' + exploreItems.map(([s, t]) => '<a href="#explore-item/' + s + '"' + (s === slug ? ' aria-current="page"' : '') + '>' + t + '</a>').join('') + '<span class="explore-tab-slide" aria-hidden="true"></span></aside><span class="mono" data-glide>EXPLORE</span><div class="listTitle" data-add="' + set + '"><h1 data-glide>' + title + '</h1></div></div>' + lists[slug]();
  }
 };
 function page(to) {
  const {k, items, i, shift} = to, n = (i + 1) % items.length, next = items[n], nextBound = k.set && next !== about;
  const own = to.set && to.kind !== 'explore-item' ? bind(to.set, to.index) + ' data-back="' + (to.kind === 'work' ? '#projects' : k.back) + '"' : '';
  return '<div class="detail-page"' + own + '>' + pages[to.kind](to.item, i) + '<div class="project-end-wipe"><div class="project-end-stage"><i></i><i></i><i></i><i></i><i></i><div class="project-nav"><a data-return href="' + k.back + '"><span class="mono" data-glide>← BACK TO ' + k.backText + '</span></a><a href="#' + to.kind + '/' + esc(idOf(k.set, next, n)) + '"' + (nextBound ? bind(k.set, n - shift) : '') + '><span class="mono" data-glide>NEXT ' + k.next + ' →</span><strong data-glide' + (nextBound ? ' data-field="' + k.field + '"' : '') + '>' + esc(k.name(next)) + '</strong></a></div></div></div></div>';
 }
 return {teamCards, projectCards, awardRows, page};
}

// ---- Every piece of text gets its own element, so it can be edited ----
const textTags = /^(H[1-4]|P|SMALL|SPAN|STRONG|B|TIME|LI|SUMMARY|A|BUTTON|EM|TB-T|FIGCAPTION)$/;
function tree(html) {
 const box = document.createElement('template');
 box.innerHTML = html;
 const walker = document.createTreeWalker(box.content, NodeFilter.SHOW_TEXT), found = [];
 while (walker.nextNode()) found.push(walker.currentNode);
 for (const node of found) {
  if (!node.data.trim() || !node.parentElement?.children.length && textTags.test(node.parentElement?.tagName)) continue;
  const [, before, text, after] = node.data.match(/^(\s*)([\s\S]*?)(\s*)$/), part = document.createElement('tb-t');
  part.textContent = text;
  node.replaceWith(before, part, after);
 }
 return box.content;
}
const kids = n => [...n.childNodes].filter(c => c.nodeType === 3 ? c.data.trim() : !c.dataset?.siteControl && !c.dataset?.tbAdded && !c.classList?.contains('faq-typing'));
// Updates only what changed, so scroll position, animations and clicks survive an edit.
function patch(live, before, after) {
 if (before.isEqualNode(after)) return;
 if (before.nodeName !== after.nodeName) return live.replaceWith(after.cloneNode(true));
 if (after.nodeType === 3) { live.data = after.data; return; }
 if (after.nodeType === 1) {
  for (const {name, value} of after.attributes) if (before.getAttribute(name) !== value) live.setAttribute(name, value);
  for (const {name} of before.attributes) if (!after.hasAttribute(name)) live.removeAttribute(name);
 }
 const now = kids(live), old = kids(before), next = kids(after);
 if (now.length !== old.length) return live.replaceChildren(...[...after.childNodes].map(c => c.cloneNode(true)));
 now.forEach((c, i) => i < next.length ? patch(c, old[i], next[i]) : c.remove());
 next.slice(now.length).forEach(c => live.append(c.cloneNode(true)));
}

function mount(host, ctx) {
 const life = new AbortController();
 const on = (node, type, fn, options) => node.addEventListener(type, fn, {...(typeof options === 'object' ? options : {capture: !!options}), signal: life.signal});
 const view = draw(ctx), regions = [];
 host.replaceChildren(tree(home.replaceAll('{{logo}}', esc(ctx.logo))));
 function region(node, render) {
  const start = [...node.children].map(n => n.outerHTML).join('');
  const r = {node, make: () => { const box = document.createElement('div'); box.append(tree(start + render())); return box; }};
  r.now = r.make(); node.replaceChildren(...[...r.now.childNodes].map(c => c.cloneNode(true)));
  regions.push(r);
 }
 region(host.querySelector('#projects'), view.teamCards);
 region(host.querySelector('#robotics-projects'), view.projectCards);
 region(host.querySelector('.experience-table'), view.awardRows);
 const logo = host.querySelector('.tbHeroLogo canvas');
 const stopLogo = window.mountTararbariLogo?.(logo);
 let current = null, detailTree = null;
const wipes=[...host.querySelectorAll('.wipe')].map(wipe=>{
 const columns=Array.from({length:5},()=>document.createElement('i'));
 const stage=document.createElement('div');
 stage.className='wipe-stage';
 stage.append(...columns);
 wipe.append(stage);
 return {wipe,columns};
});
const stagger=[.32,.23,0,.10,.18];
const reveals=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){if(isIntersecting){target.classList.add('on');reveals.unobserve(target);}}
},{threshold:.08});
host.querySelectorAll('.reveal').forEach(el=>reveals.observe(el));
const main=host.querySelector('main');
const detail=host.querySelector('.detail');
const scrollLink=host.querySelector('.scroll');
const navLinks=[...host.querySelectorAll('nav a')];
const cursor=host.querySelector('.cursor');
const statement=host.querySelector('.statement');
const pixels=document.createElement('div');
pixels.className='pixel-field';
pixels.setAttribute('aria-hidden','true');
const track=host.querySelector('.about-track');
const pixelMotion=[];
for(let i=0;i<30;i++){
 const pixel=document.createElement('i');
 pixel.style.setProperty('--x',((i*37+9)%100)+'%');
 pixel.style.setProperty('--size','clamp(3px,'+(.18+(i*13%22)/10)+'vw,24px)');
 pixel.style.setProperty('--alpha',i%5===0?.16:1);
 pixels.append(pixel);
 pixelMotion.push({pixel,x:((i*37+9)%100)/100,carries:i%7===1,start:.42-(i*29%100)/100,travel:.55+(i%6)*.12});
}
main.append(pixels);
const skillSequences=[...host.querySelectorAll('.skill-pixel-track')].map(track=>{
 const panel=track.firstElementChild;
 const pillars=[...panel.querySelectorAll('.skill-pixel-enter,.skill-pixel-exit')].map(layer=>{
  const columns=Array.from({length:5},()=>document.createElement('b'));
  layer.append(...columns);
  return columns;
 });
 const squares=pixelMotion.map(({pixel,x,start,travel})=>{
  const square=pixel.cloneNode();
  panel.append(square);
  return {square,x,start,travel};
 });
 return {track,panel,pillars,squares};
});
const aboutExit=track.nextElementSibling;
const profile=aboutExit.nextElementSibling;
const experienceTrack=profile.querySelector('.experience-track');
const experiencePanel=experienceTrack.firstElementChild;
const experienceTable=experiencePanel.querySelector('.experience-table');
let tableOverflow=0;
const experienceResize=new ResizeObserver(()=>{
 if(main.hidden)return;
 const overflow=Math.max(0,experienceTable.offsetHeight+experienceTable.offsetTop-experiencePanel.clientHeight);
 if(overflow===tableOverflow)return;
 tableOverflow=overflow;
 experienceTrack.style.setProperty('--table-overflow',tableOverflow+'px');
 schedulePixels();
});
experienceResize.observe(experiencePanel);
experienceResize.observe(experienceTable);
const profileIntro=profile.querySelector('.profile-intro');
const reducedMotion=matchMedia('(max-width:0px)');
let pixelFrame=0;
let pixelPointer=null;
const exploreTrack=host.querySelector('.explore-track');
const exploreWindow=exploreTrack.querySelector('.explore-window');
const exploreBoxes=exploreTrack.querySelector('.explore-boxes');
 for(const [name,kind] of [['team-activities','activities'],['news','news'],['faq','faq']]){const face=ctx.explore?.(kind);if(face)exploreBoxes.querySelector(`[href$="/${name}"]`)?.prepend(face)}
function paintScroll(){
 pixelFrame=0;
 if(reducedMotion.matches)return;
 if(main.hidden){
  const viewport=innerHeight;
  const wipe=detail.querySelector('.project-end-wipe');
  if(wipe){
   const top=wipe.getBoundingClientRect().top;
   const stage=wipe.firstElementChild;
   const progress=Math.max(0,Math.min(1,(viewport-stage.clientHeight-top)/Math.max(1,wipe.clientHeight-stage.clientHeight)));
   const image=wipe.previousElementSibling;
   const imageExit=(viewport*.66-top)/(viewport*.48);
   const darken=Math.max(0,Math.min(1,imageExit));
   const fade=Math.max(0,Math.min(1,(imageExit-.58)/.42));
   if(image.classList.contains('project-footer-image'))image.style.setProperty('--image-brightness',1-darken);
   if(image.classList.contains('project-footer-image'))image.style.setProperty('--image-opacity',1-fade);
   const offsets=[.39,.25,0,.11,.22];
   let lowestEdge=0;
   stage.querySelectorAll(':scope > i').forEach((column,i)=>{
    const delay=offsets[i];
    const phase=Math.max(0,Math.min(1,(progress-delay)/(1-delay)));
    const edge=1-phase*phase*(3-2*phase);
    lowestEdge=Math.max(lowestEdge,edge);
    column.style.transform='translateY('+(edge*100)+'%)';
   });
   stage.style.setProperty('--footer-slide',(lowestEdge*stage.clientHeight)+'px');
  }
  for(const item of detail.querySelectorAll('[data-glide]')){
   const top=item.getBoundingClientRect().top-(Number(item.dataset.offset)||0);
   const isActivityCard=item.classList.contains('activity-card');
   const start=isActivityCard?viewport*.9:viewport;
   const end=isActivityCard?Math.max(viewport*.16,Math.min(viewport*.66,viewport-item.offsetHeight)):viewport*.72;
   const progress=Math.max(0,Math.min(1,(start-top)/(start-end)));
   const eased=isActivityCard?progress:progress*progress*(3-2*progress);
   const offset=(1-eased)*(isActivityCard?84:32);
   item.dataset.offset=offset;
   item.style.setProperty('--glide-y',offset+'px');
   item.style.setProperty('--glide-opacity',eased);
  }
  return;
 }
 const viewport=innerHeight;
 const near=innerWidth<=1000?.4:1; // on small screens the lists start closer, so no empty screen goes by first
 for(const {wipe,columns} of wipes){
  const {top,bottom,height}=wipe.getBoundingClientRect();
  if(bottom<=0||top>=viewport)continue;
  const progress=Math.max(0,Math.min(1,-top/Math.max(1,height-viewport)));
  columns.forEach((column,i)=>{
   const start=stagger[i];
   const step=Math.max(0,Math.min(1,(progress-start)/.68));
   const cover=step*step*(3-2*step);
   column.style.setProperty('--edge',((1-cover)*100)+'%');
  });
 }
 const team=host.querySelector('.team-float');
 const teamTop=team.getBoundingClientRect().top;
 const teamProgress=Math.max(0,Math.min(1,(viewport-teamTop)/(viewport*.65)));
 const teamEase=teamProgress*teamProgress*(3-2*teamProgress);
 team.style.setProperty('--team-y',((1-teamEase)*100)+'px');
 team.style.setProperty('--team-opacity',teamEase);
 const introTop=profile.getBoundingClientRect().top+profileIntro.offsetTop;
 const introProgress=Math.max(0,Math.min(1,(viewport-introTop)/(viewport*.57)));
 const introEase=introProgress*introProgress*(3-2*introProgress);
 profileIntro.style.setProperty('--intro-opacity',introEase);
 profileIntro.style.setProperty('--intro-offset',((1-introEase)*72)+'px');
 const experienceBounds=experienceTrack.getBoundingClientRect();
 const pinTop=parseFloat(getComputedStyle(experiencePanel).top)||0;
 const travel=Math.max(1,experienceBounds.height-experiencePanel.offsetHeight);
 const pin=Math.max(0,Math.min(1,(pinTop-experienceBounds.top)/travel));
 const tableProgress=Math.max(0,Math.min(1,(pin-.08)/.82));
 const tableEase=tableProgress*tableProgress*(3-2*tableProgress);
 experienceTable.style.setProperty('--table-y',((1-tableEase)*experiencePanel.clientHeight*near-tableEase*tableOverflow)+'px');
 experienceTable.style.setProperty('--table-opacity',1);
 const exploreBounds=exploreTrack.getBoundingClientRect();
 if(exploreBounds.bottom>0&&exploreBounds.top<viewport){
  const pinTop=parseFloat(getComputedStyle(exploreTrack.firstElementChild).top)||0;
  const panelHeight=exploreTrack.firstElementChild.offsetHeight;
  const distance=Math.max(1,exploreBounds.height-panelHeight);
  const progress=Math.max(0,Math.min(1,(pinTop-exploreBounds.top)/distance));
  const windowHeight=exploreWindow.clientHeight;
  const end=Math.max(0,exploreBoxes.offsetHeight-windowHeight);
  const travel=Math.max(0,Math.min(1,(progress-.06)/.86));
  exploreBoxes.style.transform='translateY('+(windowHeight*near*(1-travel)-end*travel)+'px)';
 }
 for(const sequence of skillSequences){
 const skillBounds=sequence.track.getBoundingClientRect();
 if(skillBounds.bottom>0&&skillBounds.top<viewport){
  const panelBounds=sequence.panel.getBoundingClientRect();
  const skillProgress=Math.max(0,Math.min(1,-skillBounds.top/Math.max(1,skillBounds.height-panelBounds.height)));
  const phases=[skillProgress/.25,(skillProgress-.75)/.25];
  sequence.pillars.forEach((columns,layer)=>{
   columns.forEach((column,i)=>{
    const delay=stagger[i];
    const step=Math.max(0,Math.min(1,(phases[layer]-delay)/(1-delay)));
    column.style.transform='translateY('+((1-step*step*(3-2*step))*100)+'%)';
   });
  });
  const copyOpacity=Math.max(0,Math.min(1,(skillProgress-.15)/.14,(.91-skillProgress)/.15));
  sequence.panel.style.setProperty('--project-copy-opacity',copyOpacity);
  const pixelProgress=Math.max(0,Math.min(1,(skillProgress-.20)/.65));
  for(const {square,x,start,travel} of sequence.squares){
   const y=(start+.14+pixelProgress*travel)*panelBounds.height;
   square.style.transform='translateY('+y+'px)';
   const dx=pixelPointer?pixelPointer.x-(panelBounds.left+x*panelBounds.width+8):0;
   const dy=pixelPointer?pixelPointer.y-(panelBounds.top+y+8):0;
   const pull=Math.max(0,1-Math.hypot(dx,dy)/160)*.42;
   square.style.translate=dx*pull+'px '+dy*pull+'px';
  }
 }
 }
 const bounds=track.getBoundingClientRect();
 const exit=aboutExit.getBoundingClientRect();
 const height=statement.clientHeight;
 const distance=Math.max(1,bounds.height-height);
 const progress=Math.max(0,Math.min(1,-bounds.top/distance));
 const entryProgress=Math.max(0,Math.min(1,(height*.62-bounds.top)/(height*.52)));
 const entering=entryProgress*entryProgress*(3-2*entryProgress);
 const glide=(1-entering)*height*.28;
 const profileTop=profile.getBoundingClientRect().top;
 const leaving=Math.max(0,Math.min(1,(profileTop-height*.5)/(height*.28)));
 const shortFade=Math.max(0,Math.min(1,(profileTop-height*.84)/(height*.14)));
 pixels.style.opacity=entering*leaving;
 if(!entering||!leaving)return;
 const carry=.32*Math.max(0,Math.min(1.2,-exit.top/height));
 const width=pixels.clientWidth;
 for(const {pixel,x,carries,start,travel} of pixelMotion){
  pixel.style.opacity=carries?"":shortFade*Number(pixel.style.getPropertyValue("--alpha"));
  const y=(start+progress*travel+carry)*height-28+glide;
  pixel.style.transform='translate3d(0,'+y+'px,0)';
  let dx=0;
  let dy=0;
  if(pixelPointer){
   const offsetX=x*width+8-pixelPointer.x;
   const offsetY=y+8-pixelPointer.y;
   const distance=Math.hypot(offsetX,offsetY);
   const pull=Math.max(0,1-distance/160)*.42;
   dx=-offsetX*pull;
   dy=-offsetY*pull;
  }
  pixel.style.translate=dx+'px '+dy+'px';
 }
}
on(window,'pointermove',event=>{
 pixelPointer={x:event.clientX,y:event.clientY};
 schedulePixels();
},{passive:true});
// On a phone the stars follow the finger
on(window,'touchmove',event=>{const t=event.touches[0];pixelPointer={x:t.clientX,y:t.clientY};schedulePixels()},{passive:true});
for(const type of ['touchend','touchcancel'])on(window,type,clearPixelPointer,{passive:true});
function clearPixelPointer(){
 pixelPointer=null;
 schedulePixels();
}
on(document.documentElement,'pointerleave',clearPixelPointer);
on(window,'blur',clearPixelPointer);
function schedulePixels(){
 if(!pixelFrame)pixelFrame=requestAnimationFrame(paintScroll);
}
on(window,'scroll',schedulePixels,{passive:true});
on(window,'resize',schedulePixels);
on(reducedMotion,'change',schedulePixels);
schedulePixels();
function slideExploreTab(tab){
 if(!tab)return;
 const slider=tab.parentElement.querySelector('.explore-tab-slide');
 slider.style.setProperty('--slide-x',tab.offsetLeft+'px');
 slider.style.setProperty('--slide-y',(tab.offsetTop+tab.offsetHeight-2)+'px');
 slider.style.setProperty('--slide-width',tab.offsetWidth+'px');
}
for(const eventName of ['pointerover','focusin']){
 on(detail,eventName,event=>slideExploreTab(event.target.closest('.explore-sidebar a')));
}
for(const eventName of ['pointerout','focusout']){
 on(detail,eventName,event=>{
  const sidebar=event.target.closest('.explore-sidebar');
  if(sidebar&&!sidebar.contains(event.relatedTarget))slideExploreTab(sidebar.querySelector('[aria-current="page"]'));
 });
}
on(window,'resize',()=>slideExploreTab(detail.querySelector('.explore-sidebar [aria-current="page"]')));

const faqTyping = new WeakMap();
on(detail,'toggle', event => {
 const entry = event.target;
 if (!entry.matches?.('.faq-list > details')) return;
 faqTyping.get(entry)?.();
 entry.classList.toggle('faq-question-return', !entry.open);
 if (!entry.open || reducedMotion.matches || document.body.classList.contains('editTB')) return;
 const answer = entry.querySelector('.faq-answer > p');
 const text = answer.textContent;
 if (!text.trim()) return;
 const characters = typeof Intl.Segmenter === 'function'
  ? Array.from(new Intl.Segmenter().segment(text), item => item.segment)
  : Array.from(text);
 const preview = document.createElement('span');
 preview.className = 'faq-typing';
 preview.setAttribute('aria-hidden','true');
 preview.setAttribute('data-profile-command','');
 preview.style.setProperty('--faq-shuffle-color',getComputedStyle(answer).color);
 answer.after(preview);
 entry.classList.add('faq-is-typing');
 const cursor = document.createElement('i');
 cursor.textContent = '_';
 preview.append(cursor);
 let frame;
 let index = 0;
 let step = -1;
 const started = performance.now();
 const typingTime = Math.min(2300, Math.max(160, characters.length * 36));
 const steps = Math.min(characters.length, Math.ceil(typingTime / 90));
 const stepTime = typingTime / steps;
 preview.style.setProperty('--faq-step', stepTime + 'ms');
 const stop = () => {
  cancelAnimationFrame(frame);
  preview.remove();
  entry.classList.remove('faq-is-typing');
  faqTyping.delete(entry);
 };
 faqTyping.set(entry, stop);
 function typeNext(now) {
  if (!entry.isConnected || !entry.open || reducedMotion.matches || document.body.classList.contains('editTB')) {
   stop();
   return;
  }
  const elapsed = now - started;
  if (elapsed >= typingTime) {
   stop();
   return;
  }
  const nextStep = Math.floor(elapsed / stepTime);
  if (nextStep !== step) {
   const start = Math.floor(nextStep * characters.length / steps);
   const end = Math.floor((nextStep + 1) * characters.length / steps);
   // Settle the previous batch before typing and shuffling the next one.
   for (const glyph of preview.querySelectorAll('.faq-glyph')) glyph.classList.remove('faq-glyph');
   while (index < end) {
    const character = characters[index++];
    if (index <= start || !character.trim()) {
     cursor.before(document.createTextNode(character));
     continue;
    }
    const glyph = document.createElement('span');
    glyph.textContent = character;
    glyph.className = 'faq-glyph';
    glyph.dataset.shuffle = '∗×+≋'[index % 4];
    cursor.before(glyph);
   }
   step = nextStep;
  }
  frame = requestAnimationFrame(typeNext);
 }
 typeNext(started);
}, true);

 // Reveal cards again without the entrance when the editor rebuilt the page.
 if (ctx.rebuilt()) host.querySelectorAll('.reveal').forEach(n => n.classList.add('on'));
 let mainReturn = null, mainHash = location.hash;
 function drawDetail(to) { const box = document.createElement('div'); box.append(tree(view.page(to))); return box; }
 const route = (restorePosition = false, keepScroll = false) => {
  const to = where(location.hash, ctx.sets), admin = isAdmin();
  current = to;
  main.hidden = !!to || admin;
  detail.hidden = !to;
  detail.classList.toggle('explore-light', !!to && (to.kind === 'activity' || to.kind === 'explore-item' && to.i % 2 === 1));
  scrollLink.hidden = main.hidden;
  host.classList.toggle('onAdmin', admin);
  if (to) {
   detailTree = drawDetail(to);
   detail.replaceChildren(...[...detailTree.childNodes].map(c => c.cloneNode(true)));
   slideExploreTab(detail.querySelector('.explore-sidebar [aria-current="page"]'));
  } else { detailTree = null; detail.replaceChildren(); }
  ctx.drawn();
  schedulePixels();
  if (keepScroll) return;
  if (to || admin) window.scrollTo({top: 0, behavior: 'instant'});
  else {
   mainHash = location.hash;
   const target = host.querySelector('#' + CSS.escape(place(location.hash)));
   if (restorePosition && mainReturn) {
    const position = mainReturn.position;
    mainReturn = null;
    window.scrollTo({top: position, behavior: 'instant'});
   } else if (target) requestAnimationFrame(() => {
    if (target.matches('.skill-pixel-track') && !reducedMotion.matches) {
     const travel = target.offsetHeight - target.firstElementChild.offsetHeight;
     window.scrollTo({top: scrollY + target.getBoundingClientRect().top + travel * .29, behavior: 'smooth'});
    } else target.scrollIntoView();
   });
  }
  schedulePixels();
 };
let wheelFrame=0;
let wheelTarget=0;
let wheelPosition=0;
let wheelTime=0;
function stopWheel(){
 cancelAnimationFrame(wheelFrame);
 wheelFrame=0;
 wheelTime=0;
}
// The transitions between sections. Only these hold the scroll back; everywhere else the wheel moves freely.
const pillarStages=()=>main.hidden?[]:[...host.querySelectorAll('.wipe,.fanWipe')].map(n=>n.getBoundingClientRect()).filter(b=>b.height>innerHeight).map(({top,height})=>({top,end:top+height-innerHeight}));
function pillarRange(direction){
 const at=pillarStages().find(({top,end})=>direction>0?top<=1&&end>1:top<-1&&end>=-1);
 return at&&{start:scrollY+at.top,end:scrollY+at.end};
}
// Where the next transition begins, so a fast scroll never jumps past one.
function nextPillar(direction){
 const edges=pillarStages().map(({top,end})=>direction>0?top:end).filter(y=>direction>0?y>1:y<-1);
 return scrollY+(direction>0?Math.min(...edges):Math.max(...edges));
}
function moveWheel(now){
 const elapsed=wheelTime?Math.min(32,now-wheelTime):16;
 wheelTime=now;
 const remaining=wheelTarget-wheelPosition;
 const speed=pillarRange(Math.sign(remaining))?.95:Infinity;
 const maxStep=elapsed*speed;
 wheelPosition+=Math.sign(remaining)*Math.min(Math.abs(remaining),maxStep,Math.max(.5,Math.abs(remaining)*elapsed/110));
 if(Math.abs(wheelTarget-wheelPosition)>.5){
  window.scrollTo({top:wheelPosition,behavior:'instant'});
  wheelFrame=requestAnimationFrame(moveWheel);
 }else{
  window.scrollTo({top:wheelTarget,behavior:'instant'});
  stopWheel();
 }
}
on(window,'wheel',event=>{ if(event.target.closest?.('#desk'))return;
 if(reducedMotion.matches||event.ctrlKey||event.shiftKey||!event.cancelable||Math.abs(event.deltaX)>Math.abs(event.deltaY))return;
 const root=document.scrollingElement;
 const limit=root.scrollHeight-root.clientHeight;
 if(limit<=0)return;

 const scale=event.deltaMode===1?16:event.deltaMode===2?innerHeight:1;
 const input=event.deltaY*scale,direction=Math.sign(input);
 if(!input)return;
 event.preventDefault();
 if(!wheelFrame)wheelTarget=wheelPosition=scrollY;
 if(direction!==Math.sign(wheelTarget-wheelPosition))wheelTarget=wheelPosition;
 const range=pillarRange(direction),ahead=wheelTarget-wheelPosition;
 const goal=wheelPosition+(range?Math.max(-420,Math.min(420,ahead+Math.max(-180,Math.min(180,input)))):ahead+input);
 const edge=range?(direction>0?range.end:range.start):nextPillar(direction);
 wheelTarget=Math.max(0,Math.min(limit,direction>0?Math.min(goal,edge):Math.max(goal,edge)));
 if(!wheelFrame)wheelFrame=requestAnimationFrame(moveWheel);
},{passive:false});
for(const type of ['keydown','pointerdown','touchstart','hashchange','resize']){
 on(window,type,stopWheel,{passive:true});
}
on(reducedMotion,'change',stopWheel);
let routeCurtain;
let routeSequence=0;
async function transitionRoute(event,returnButton=false){
 const sequence=++routeSequence;
 routeCurtain?.remove();
 const to=where(location.hash,ctx.sets);
 const exploreIndex=to?.kind==='explore-item'?to.i:-1;
 const opensExplore=exploreIndex>=0;
 const opensActivity=to?.kind==='activity';
 const opensProject=!!to||isAdmin();
 const currentDark=!detail.hidden&&!detail.classList.contains('explore-light');
 const nextDark=opensProject&&!opensActivity&&!(opensExplore&&exploreIndex%2===1);
 const leftToRight=currentDark||nextDark;
 const horizontal=leftToRight||opensActivity;
 const switchesDetail=opensProject&&!detail.hidden;
 if(opensProject&&!main.hidden)mainReturn={position:scrollY,hash:mainHash};
 const restorePosition=!opensProject&&!detail.hidden&&mainReturn&&(returnButton||location.hash===mainReturn.hash);
 if(reducedMotion.matches||(!opensProject&&detail.hidden)){
  route(restorePosition);
  return;
 }
 if(opensExplore&&!switchesDetail&&exploreIndex%2===1){
  const curtain=document.createElement('div');
  curtain.className='route-pixels';
  curtain.setAttribute('aria-hidden','true');
  routeCurtain=curtain;
  const size=48;
  const width=innerWidth;
  const height=innerHeight;
  const originX=event?.detail>0?event.clientX:width/2;
  const originY=event?.detail>0?event.clientY:height/2;
  const tiles=[];
  for(let y=0;y<height;y+=size){
   for(let x=0;x<width;x+=size){
    const tile=document.createElement('i');
    tile.style.left=x+'px';
    tile.style.top=y+'px';
    const distance=Math.hypot(x+size/2-originX,y+size/2-originY);
    tiles.push({tile,delay:distance/Math.hypot(width,height)*1060+Math.random()*35});
    curtain.append(tile);
   }
  }
  host.append(curtain);
  const wave=(from,to)=>Promise.all(tiles.map(({tile,delay})=>
   tile.animate([{opacity:from,easing:'steps(1,end)'},{opacity:to,offset:.12},{opacity:to}],{duration:1200-delay,delay,fill:'both'}).finished
  ));
  await wave(0,1);
  if(sequence!==routeSequence)return;
  route(restorePosition);
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  if(sequence!==routeSequence)return;
  await wave(1,0);
  if(sequence===routeSequence){curtain.remove();routeCurtain=null;}
  return;
 }
 const curtain=document.createElement('div');
 curtain.className=horizontal?'route-curtain route-curtain-horizontal':'route-curtain';
 curtain.setAttribute('aria-hidden','true');
 const curtainColor=switchesDetail
  ? (detail.classList.contains('explore-light')?'var(--ink)':'var(--paper)')
  : (opensProject?'var(--ink)':'var(--paper)');
 curtain.style.setProperty('--curtain-color',curtainColor);
 routeCurtain=curtain;
 const columns=Array.from({length:5},()=>document.createElement('i'));
 curtain.append(...columns);
 host.append(curtain);
 const delay=horizontal?[0,45,90,135,180]:[120,70,0,35,85];
 const axis=horizontal?'X':'Y';
 const easing='cubic-bezier(.65,0,.25,1)';
 const slide=(from,to,duration)=>Promise.all(columns.map((column,i)=>
  column.animate([{transform:'translate'+axis+'('+from+'%)'},{transform:'translate'+axis+'('+to+'%)'}],
   {duration,delay:delay[i],easing,fill:'both'}).finished
 ));
 const start=leftToRight?-100:100;
 await slide(start,0,460);
 if(sequence!==routeSequence)return;
 route(restorePosition);
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 if(sequence!==routeSequence)return;
 await slide(0,-start,510);
 if(sequence===routeSequence){curtain.remove();routeCurtain=null;}
}
on(window,'hashchange',transitionRoute);
function plainLinkClick(event){
 return event.button===0&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey;
}
for(const link of host.querySelectorAll('header a[href="#project-scroll"],header a[href="#explore-scroll"]')){
 on(link,'click',event=>{
  if(!plainLinkClick(event))return;
  event.preventDefault();
  stopWheel();
  if(location.hash!==link.hash)history.pushState(null,'',link.hash);
  transitionRoute();
 });
}
on(exploreBoxes,'click',event=>{
 const link=event.target.closest('a.explore-box');
 if(!link||!plainLinkClick(event))return;
 event.preventDefault();
 stopWheel();
 history.pushState(null,'',link.hash);
 transitionRoute(event);
});
on(detail,'click',event=>{
 const exploreLink=event.target.closest('.explore-sidebar a');
 if(exploreLink&&plainLinkClick(event)){
  event.preventDefault();
  if(location.hash===exploreLink.hash)return;
  stopWheel();
  history.pushState(null,'',exploreLink.hash);
  transitionRoute(event);
  return;
 }
 const link=event.target.closest('a[data-return]');
 if(!link||!mainReturn||!plainLinkClick(event)||location.hash.startsWith('#activity/')||location.hash.startsWith('#news-item/')||location.hash.startsWith('#sponsor/'))return;
 event.preventDefault();
 history.pushState(null,'',mainReturn.hash||location.pathname+location.search);
 transitionRoute(event,true);
});
on(host.querySelector('.hero'),'pointerleave',e=>{e.currentTarget.style.removeProperty('--hero-x');e.currentTarget.style.removeProperty('--hero-y');});
 // "#admin123" is rewritten in place, which fires popstate but no hashchange.
 on(window, 'popstate', () => { if (isAdmin()) route(); });
 on(window, 'hashchange', () => ctx.routed());
 const adminLink = host.querySelector('.adminLink');
 const showAdmin = () => { adminLink.hidden = !ctx.admin(); };
 on(window, 'tb-admin', showAdmin);
 showAdmin();
 route(false, ctx.rebuilt());

 return {
  // Redraws after an edit.
  sync() {
   let cleared = false;
   const clear = () => { if (!cleared) host.querySelectorAll('[data-arr] [data-site-control]').forEach(n => n.remove()); cleared = true; };
   for (const r of regions) {
    const next = r.make();
    if (next.isEqualNode(r.now)) continue;
    clear(); patch(r.node, r.now, next); r.now = next;
   }
   const to = current && where(location.hash, ctx.sets);
   if (to && to.kind === current.kind) {
    current = to;
    const next = drawDetail(to);
    if (!next.isEqualNode(detailTree)) { clear(); patch(detail, detailTree, next); detailTree = next; }
   }
   ctx.drawn();
   schedulePixels();
  },
  // Scrolls to an item that was just added.
  show(set, i) {
   if (set === 'Awards' && !main.hidden && !reducedMotion.matches) { const box = experienceTrack.getBoundingClientRect(); window.scrollTo({top: scrollY + box.bottom - innerHeight, behavior: 'instant'}); return; }
   const node = host.querySelector((main.hidden ? '.detail ' : 'main ') + '[data-remove][data-set="' + set + '"][data-index="' + i + '"]');
   if (node?.matches('details')) node.open = true;
   node?.scrollIntoView({block: 'center', behavior: 'instant'});
  },
  destroy() {
   life.abort(); stopWheel(); cancelAnimationFrame(pixelFrame); routeSequence++;
   reveals.disconnect(); experienceResize.disconnect(); stopLogo?.(); host.replaceChildren();
  }
 };
}
window.firstTemplate = {css, mount, where, list, splitLink, overview, projectLabel, awardStory, isAdmin};
})();
