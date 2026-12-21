(()=>{const links=[["Home","/"],["Builds","/builds/"],["Ideas","/ideas/"],["Designs","/designs/"],["Audits","/audits/"],["Near Me","/near-me/"],["Analytics","/analytics/"]];const path=location.pathname;const active=path==="/"?"Home":links.slice(1).find(x=>path===x[1]||path.startsWith(x[1]))?.[0]||"";const link=document.createElement("link");link.rel="stylesheet";link.href="/css/lab-nav.css";document.head.append(link);const nav=document.createElement("nav");nav.className="lab-global-nav";nav.setAttribute("aria-label","SKM Lab navigation");nav.innerHTML='<a class="brand" href="/">SKM LAB</a>'+links.map(([label,url])=>'<a href="'+url+'"'+(label===active?' aria-current="page"':'')+'>'+label+'</a>').join("");document.body.insertBefore(nav,document.body.firstChild);})();

/* Design library: responsive previews + source-derived design notes. */
if (location.pathname.replace(/\/+$/, "") === "/designs") {
  const cards = [...document.querySelectorAll("article.card")];
  const hexPattern = /#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b/ig;
  const elementTerms = [
    ["Navigation", /\b(nav|navigation|masthead|menu)\b/ig],
    ["Search & filters", /\b(search|filter|lookup|query)\b/ig],
    ["Forms & inputs", /\b(form|input|slider|toggle|select)\b/ig],
    ["Cards & panels", /\b(card|panel|tile|surface|board)\b/ig],
    ["Tables & data", /\b(table|ledger|row|column|kpi|metric|score)\b/ig],
    ["Charts & indicators", /\b(chart|bar|meter|progress|timeline|calendar)\b/ig],
    ["Alerts & status", /\b(alert|warning|status|verdict|badge|notice)\b/ig],
    ["Typography", /\b(serif|sans|mono|type|font|heading)\b/ig]
  ];
  const slugFrom = url => (url.match(/\/designs\/layouts\/([^/]+)\/preview\.html/) || [])[1] || "";
  const getText = async url => { try { const r=await fetch(url,{cache:"no-store"}); return r.ok?await r.text():""; } catch { return ""; } };
  const paletteFrom = (css,md) => [...new Set([...(css+"\n"+md).matchAll(hexPattern)].map(x=>x[0].toUpperCase()))].slice(0,12);
  const fontFrom = (css,md) => [...new Set([...css.matchAll(/font-family\s*:\s*([^;}{]+)/gi)].map(x=>x[1].trim().replace(/["']/g,"")).concat([...md.matchAll(/(?:font|type(?:face| pairing)?)\s*[:—-]\s*([^\n]+)/gi)].map(x=>x[1].trim())))].slice(0,5);
  const make = (tag,cls,text) => { const e=document.createElement(tag); if(cls)e.className=cls; if(text!==undefined)e.textContent=text; return e; };
  const toolbar=make("section","design-tools");
  toolbar.innerHTML='<label class="design-filter-label" for="design-filter">Find a design</label><input id="design-filter" type="search" placeholder="Search name, palette, layout or element…" autocomplete="off"><div class="design-summary" aria-live="polite"></div><section class="design-index"><div><h2>Colour index</h2><div class="design-global-colours">Loading palettes…</div></div><div><h2>Element index</h2><div class="design-global-elements">Loading patterns…</div></div></section>';
  if(cards[0]) cards[0].parentNode.insertBefore(toolbar,cards[0]);
  const globalColours=new Map(),globalElements=new Map(),records=[];
  const devices=[{name:"Desktop",width:1280,height:760},{name:"Tablet",width:768,height:900},{name:"Mobile",width:390,height:844}];
  const style=document.createElement("style");
  style.textContent=[
    ".design-tools{margin:0 0 22px;padding:16px;border:1px solid var(--rule);background:var(--surface);border-radius:4px}",
    ".design-filter-label{display:block;font:600 11px ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:var(--dim);margin-bottom:7px}",
    "#design-filter{width:100%;min-height:44px;padding:10px 12px;border:1px solid var(--rule);background:var(--bg);color:var(--ink);font:inherit;border-radius:3px}",
    ".design-summary{margin-top:8px;color:var(--dim);font-size:12px}",
    ".design-index{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:18px;padding-top:16px;border-top:1px solid var(--rule)}",
    ".design-index h2{font:700 12px ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;margin:0 0 9px}",
    ".design-global-colours,.design-global-elements{display:flex;flex-wrap:wrap;gap:6px}",
    ".colour-chip,.element-chip{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--rule);padding:4px 7px;font:11px ui-monospace,monospace;background:var(--bg);color:var(--ink)}",
    ".colour-dot{width:12px;height:12px;border:1px solid #7776;display:inline-block}",
    ".device-previews{margin:16px 0 12px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}",
    ".device-card{min-width:0;border:1px solid var(--rule);background:var(--bg);padding:8px}",
    ".device-head{display:flex;justify-content:space-between;gap:6px;align-items:baseline;margin-bottom:7px}",
    ".device-head strong{font:700 11px ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em}.device-head span{font:10px ui-monospace,monospace;color:var(--dim)}",
    ".device-stage{position:relative;width:100%;overflow:hidden;background:#fff;border:1px solid var(--rule);height:0}",
    ".device-stage iframe{position:absolute;left:0;top:0;border:0;transform-origin:top left;background:#fff}",
    ".device-actions{display:flex;justify-content:space-between;gap:8px;margin-top:7px;font-size:11px}.device-actions a{color:var(--accent);text-decoration:none}",
    ".device-meta{margin-top:7px;padding-top:7px;border-top:1px solid var(--rule);font:10px/1.5 ui-monospace,monospace;color:var(--dim);overflow-wrap:anywhere}",
    ".design-specs{margin-top:10px;border-top:1px solid var(--rule);padding-top:10px}.design-specs summary{cursor:pointer;font:600 11px ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em;color:var(--accent)}",
    ".spec-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}.spec-grid h3{font:700 10px ui-monospace,monospace;text-transform:uppercase;letter-spacing:.1em;margin:0 0 6px;color:var(--dim)}",
    ".spec-copy{font-size:12px;color:var(--dim);margin:0;white-space:pre-wrap;overflow-wrap:anywhere}.spec-palette{display:flex;flex-wrap:wrap;gap:5px}.spec-palette .colour-chip{font-size:10px}",
    ".design-card-hidden{display:none!important}@media(max-width:760px){.device-previews{grid-template-columns:1fr}.design-index,.spec-grid{grid-template-columns:1fr}}"
  ].join("");
  document.head.append(style);
  const summary=toolbar.querySelector(".design-summary"),colourBox=toolbar.querySelector(".design-global-colours"),elementBox=toolbar.querySelector(".design-global-elements");
  function renderIndexes(){
    colourBox.replaceChildren();
    [...globalColours.entries()].sort((a,b)=>b[1]-a[1]).slice(0,28).forEach(([hex,count])=>{const chip=make("span","colour-chip"),dot=make("i","colour-dot");dot.style.background=hex;chip.append(dot,document.createTextNode(hex+" · "+count));colourBox.append(chip);});
    elementBox.replaceChildren();
    [...globalElements.entries()].sort((a,b)=>b[1]-a[1]).forEach(([name,count])=>elementBox.append(make("span","element-chip",name+" · "+count)));
  }
  function resizeStage(stage,frame,device){const scale=stage.clientWidth/device.width;frame.style.width=device.width+"px";frame.style.height=device.height+"px";frame.style.transform="scale("+scale+")";stage.style.height=(device.height*scale)+"px";}
  const themeQueue=[];
  for(const card of cards){
    const preview=card.querySelector('a[href*="/preview.html"]'); if(!preview)continue;
    const previewUrl=new URL(preview.getAttribute("href"),location.origin),slug=slugFrom(previewUrl.pathname);if(!slug)continue;
    const root="/designs/layouts/"+slug+"/";
    const record={card,slug,root,text:card.textContent.toLowerCase(),css:"",md:"",colors:[],fonts:[],patterns:[],loaded:false};
    records.push(record);
    const previews=make("section","device-previews");previews.setAttribute("aria-label","Responsive previews for "+slug);
    record.deviceMeta=[];
    for(const device of devices){
      const panel=make("div","device-card"),head=make("div","device-head"),stage=make("div","device-stage"),frame=document.createElement("iframe");
      head.append(make("strong","",device.name),make("span","",device.width+" px"));
      frame.loading="lazy";frame.title=slug+" "+device.name+" preview";frame.referrerPolicy="no-referrer";frame.setAttribute("sandbox","allow-scripts allow-forms allow-same-origin");frame.src=previewUrl.href;stage.append(frame);
      const actions=make("div","device-actions"),full=make("a","","Open full design ↗");full.href=previewUrl.href;full.target="_blank";full.rel="noopener";actions.append(full,make("span","",device.width+" × "+device.height));
      const meta=make("p","device-meta","CSS: theme.css · Palette and type loading…");record.deviceMeta.push(meta);
      panel.append(head,stage,actions,meta);previews.append(panel);
      const ro=new ResizeObserver(()=>resizeStage(stage,frame,device));ro.observe(stage);frame.addEventListener("load",()=>resizeStage(stage,frame,device),{once:true});
    }
    card.append(previews);
    const details=make("details","design-specs"),body=make("div","spec-grid"),palette=make("div"),swatches=make("div","spec-palette"),typ=make("div"),elems=make("div"),notes=make("div");
    details.append(make("summary","","Design details · live source files"));
    palette.append(make("h3","","Palette"),swatches);
    typ.append(make("h3","","Typography & source"),make("p","spec-copy",(card.querySelector(".src")?.textContent||"Source build not recorded.")+"\n\nLoading theme.css…"));
    elems.append(make("h3","","Elements detected"),make("p","spec-copy","Detected from the design card and its source notes."));
    notes.append(make("h3","","Design notes"),make("p","spec-copy","Open this section to load the current design.md notes."));
    body.append(palette,typ,elems,notes);details.append(body);card.append(details);
    record.swatches=swatches;record.typography=typ.querySelector(".spec-copy");record.elementCopy=elems.querySelector(".spec-copy");record.notes=notes.querySelector(".spec-copy");
    record.loadTheme=async(force=false)=>{
      if(record.loaded&&!force)return;
      const css=await getText(root+"theme.css"+(force?"?refresh="+Date.now():""));
      record.css=css;record.colors=paletteFrom(css,"");record.fonts=fontFrom(css,"");
      record.colors.forEach(x=>globalColours.set(x,(globalColours.get(x)||0)+1));
      record.patterns=elementTerms.filter(([,re])=>{re.lastIndex=0;return re.test(record.text);}).map(([name])=>name);
      record.patterns.forEach(x=>globalElements.set(x,(globalElements.get(x)||0)+1));
      record.loaded=true;
      record.deviceMeta.forEach(el=>el.textContent="CSS: "+(css?"theme.css":"not found")+" · Colours: "+(record.colors.slice(0,4).join(", ")||"not recorded")+" · Type: "+(record.fonts[0]||"system default"));
      record.swatches.replaceChildren();
      if(record.colors.length)record.colors.forEach(hex=>{const chip=make("span","colour-chip"),dot=make("i","colour-dot");dot.style.background=hex;chip.append(dot,document.createTextNode(hex));record.swatches.append(chip);});
      else record.swatches.append(make("p","spec-copy","No HEX colours found in theme.css."));
      record.typography.textContent=(record.fonts.join("\n")||"Font family not explicitly declared.")+"\n\n"+(card.querySelector(".src")?.textContent||"Source build not recorded.")+"\n\nCSS source: "+(css?"theme.css":"not found");
      record.elementCopy.textContent=record.patterns.join(" · ")||"No common element patterns detected in the source description.";
      renderIndexes();
    };
    record.loadNotes=async()=>{
      const [freshCss,freshMd]=await Promise.all([getText(root+"theme.css?refresh="+Date.now()),getText(root+"design.md?refresh="+Date.now())]);
      record.css=freshCss;record.md=freshMd;record.colors=paletteFrom(freshCss,freshMd);record.fonts=fontFrom(freshCss,freshMd);
      record.notes.textContent=(freshMd||"design.md not found.").slice(0,2400);
      record.deviceMeta.forEach(el=>el.textContent="CSS: "+(freshCss?"theme.css":"not found")+" · Colours: "+(record.colors.slice(0,4).join(", ")||"not recorded")+" · Type: "+(record.fonts[0]||"system default"));
      record.swatches.replaceChildren();record.colors.forEach(hex=>{const chip=make("span","colour-chip"),dot=make("i","colour-dot");dot.style.background=hex;chip.append(dot,document.createTextNode(hex));record.swatches.append(chip);});
      record.typography.textContent=(record.fonts.join("\n")||"Font family not explicitly declared.")+"\n\n"+(card.querySelector(".src")?.textContent||"Source build not recorded.")+"\n\nCSS source: "+(freshCss?"theme.css":"not found")+" · Design notes: "+(freshMd?"design.md":"not found");
      record.text=(card.textContent+" "+freshMd+" "+freshCss).toLowerCase();
    };
    details.addEventListener("toggle",()=>{if(details.open)record.loadNotes();});
    themeQueue.push(record);
  }
  // Paint the catalogue first, then hydrate theme files in small batches so
  // many layouts never block the initial page render or create a request storm.
  const hydrateThemes=async()=>{
    const batch=themeQueue.splice(0,5);
    await Promise.all(batch.map(r=>r.loadTheme()));
    if(themeQueue.length)setTimeout(hydrateThemes,120);
  };
  setTimeout(hydrateThemes,250);
  renderIndexes();
  if(summary)summary.textContent=records.length+" designs · desktop, tablet and mobile previews · specifications read from each design’s source files";
  toolbar.querySelector("#design-filter")?.addEventListener("input",e=>{const q=e.target.value.trim().toLowerCase();records.forEach(r=>r.card.classList.toggle("design-card-hidden",!!q&&!r.text.includes(q)));const shown=records.filter(r=>!q||r.text.includes(q)).length;if(summary)summary.textContent=shown+" of "+records.length+" designs shown";});
}
