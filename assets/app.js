'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const svg=p=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const mark=`<svg class="mark" aria-hidden="true" viewBox="0 0 66 44" fill="none" stroke="currentColor" stroke-width="6.8" stroke-linecap="round"><path d="M4 23 Q13.5 12.5 23 22 T42 21 M62 4 L46 40"/></svg>`;
const logo=mark+'<span>Home</span>';
const paths={
menu:'M3 8h18M3 16h12',new:'M20 13v5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h6 M10 11 18.5 2.5a2.1 2.1 0 0 1 3 3L13 14l-4 1z',plus:'M12 4v16M4 12h16',down:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',back:'M15 6l-6 6 6 6',x:'M6 6l12 12M6 18 18 6',tick:'m4 12 5 5L20 6',voice:'M3 10v4m4.5-8v12M12 3v18m4.5-13v8M21 10v4',mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 11v1a7 7 0 0 0 14 0v-1M12 19v3',send:'M21 3 3 10l7.8 3.2L14 21zM11 13l10-10',stop:'M6 6h12v12H6z',dots:'M4 12h.2M12 12h.2M20 12h.2',folder:'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',foldadd:'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M12 11v5m-2.5-2.5h5',doc:'M6 3h8l5 5v13H5V3h1m8 0v6h5m-10 4h6m-6 4h4',chat:'M4 20l.7-4a8 8 0 0 1-1.6-5C3 6 7 3 12 3s9 3 9 8-4 9-9 9c-1.6 0-3-.2-4.1-.8L4 20Z',pin:'m14 3 7 7-4 1-4 4v5l-9-9h5l4-4zM9 15l-6 6',library:'M4 4v16M9 4v16m5-15 5 15',settings:'M4 7h3m5 0h8M4 17h8m5 0h3M7 7a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0m5 10a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0',board:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15h8',edit:'M15 5l4 4m-16 12 5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L4 16z',trash:'M3 6h18M6 6l1 14h10l1-14M9 6V3h6v3m-5 4v6m4-6v6',copy:'M9 8h10q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2V9ZM4 15H3V5q0-2 2-2h10v1',repeat:'M20 10a8 8 0 1 0-.8 6M20 4v6h-6',undo:'M9 5l-6 6 6 6M3 11h10q7 0 7 8',cloud:'M7 19a5 5 0 0 1-.7-9.9A6.5 6.5 0 0 1 19 10.5a4.3 4.3 0 0 1-1 8.5z',server:'M3 4h18v6H3zM3 14h18v6H3zM7 7h.2M7 17h.2',export:'M12 15V3m-4 4 4-4 4 4M4 13v7h16v-7',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',mail:'M3 5h18v14H3zM3 6l9 7 9-7',high:'M6 15l6-6 6 6',credit:'M2 6h20v13H2zM2 10h20',tag:'M3 4h9l9 9-8 8L3 11ZM7 8h.1'};
const circle=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
const shapes={solo:circle(12,12,8),review:circle(8.7,12,6.6)+circle(15.3,12,6.6),council:circle(12,8,6)+circle(8,15,6)+circle(16,15,6),play:circle(12,12,9.5)+'<path d="m10 8.5 5 3.5-5 3.5Z" fill="currentColor" stroke-width="1.1"/>',info:circle(12,12,9)+'<path d="M12 11v5m0-9v.1"/>',ai:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="M14 17.5h7m-3.5-3.5v7"/>',custom:'<path d="'+paths.settings+'"/>'};
function ic(k){return svg(shapes[k]||`<path d="${paths[k]||''}" ${k==='dots'?'stroke-width="3.3"':''} ${k==='stop'?'fill="currentColor"':''}/>`)}
const key='workspace';
const symbols={"gpt": "<svg fill=\"currentColor\" fill-rule=\"evenodd\" height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><title>OpenAI</title><path d=\"M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z\"></path></svg>", "claude": "<svg height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><title>Claude</title><path d=\"M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z\" fill=\"#D97757\" fill-rule=\"nonzero\"></path></svg>", "gemini": "<svg height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><title>Gemini</title><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"#3186FF\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#lobe-icons-gemini-0-_R_0_)\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#lobe-icons-gemini-1-_R_0_)\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#lobe-icons-gemini-2-_R_0_)\"></path><defs><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"lobe-icons-gemini-0-_R_0_\" x1=\"7\" x2=\"11\" y1=\"15.5\" y2=\"12\"><stop stop-color=\"#08B962\"></stop><stop offset=\"1\" stop-color=\"#08B962\" stop-opacity=\"0\"></stop></linearGradient><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"lobe-icons-gemini-1-_R_0_\" x1=\"8\" x2=\"11.5\" y1=\"5.5\" y2=\"11\"><stop stop-color=\"#F94543\"></stop><stop offset=\"1\" stop-color=\"#F94543\" stop-opacity=\"0\"></stop></linearGradient><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"lobe-icons-gemini-2-_R_0_\" x1=\"3.5\" x2=\"17.5\" y1=\"13.5\" y2=\"12\"><stop stop-color=\"#FABC12\"></stop><stop offset=\".46\" stop-color=\"#FABC12\" stop-opacity=\"0\"></stop></linearGradient></defs></svg>", "router": "<svg fill=\"currentColor\" fill-rule=\"evenodd\" height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><title>OpenRouter</title><path d=\"M18.654 3.87a5.087 5.087 0 110 10.174L23.7 19.09c.64.641.187 1.737-.72 1.737H8.48a8.479 8.479 0 010-16.958h10.175zM8.479 7.26a5.087 5.087 0 100 10.176 5.087 5.087 0 000-10.175z\"></path></svg>", "grok": "<svg fill=\"currentColor\" fill-rule=\"evenodd\" height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><title>Grok</title><path d=\"M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815\"></path></svg>", "kimi": "<svg height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><title>Kimi</title><path d=\"M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z\" fill=\"#1783FF\"></path><path d=\"M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z\" fill=\"currentColor\"></path></svg>", "deepseek": "<svg height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><title>DeepSeek</title><path d=\"M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z\" fill=\"#4D6BFE\"></path></svg>", "mistral": "<svg height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><title>Mistral</title><path d=\"M3.428 3.4h3.429v3.428H3.428V3.4zm13.714 0h3.43v3.428h-3.43V3.4z\" fill=\"gold\"></path><path d=\"M3.428 6.828h6.857v3.429H3.429V6.828zm10.286 0h6.857v3.429h-6.857V6.828z\" fill=\"#FFAF00\"></path><path d=\"M3.428 10.258h17.144v3.428H3.428v-3.428z\" fill=\"#FF8205\"></path><path d=\"M3.428 13.686h3.429v3.428H3.428v-3.428zm6.858 0h3.429v3.428h-3.429v-3.428zm6.856 0h3.43v3.428h-3.43v-3.428z\" fill=\"#FA500F\"></path><path d=\"M0 17.114h10.286v3.429H0v-3.429zm13.714 0H24v3.429H13.714v-3.429z\" fill=\"#E10500\"></path></svg>"};
paths.search='M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6';
paths.grip='M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01';
paths.speaker='M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6 M19 6q6 6 0 12';
paths.adjust='M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0';
paths.download='M12 3v12m-5-5 5 5 5-5M4 16v3q0 2 2 2h12q2 0 2-2v-3';
const names={gpt:'GPT',claude:'Claude',gemini:'Gemini',grok:'Grok',local:'Mon serveur'},colors={gpt:['#d9f3ea','#096b56','G'],claude:['#fae2d7','#9e401c','C'],gemini:['#dfe9ff','#204fbf','✦'],grok:['#e6e9ef','#202b37','X'],local:['#e8defc','#653ea8','L']};
Object.assign(names,{kimi:'Kimi',mistral:'Mistral',other:'Autre IA'});
Object.assign(colors,{kimi:['#e8eaff','#273893','K'],mistral:['#ffebc6','#a43209','M'],other:['#e7ebf0','#36465a','+']});
Object.assign(names,{router:'OpenRouter',deepseek:'DeepSeek'});
Object.assign(colors,{router:['#d9e3f2','#26425a','R'],deepseek:['#dee7ff','#294abb','D']});
const initial=()=>({version:1,profile:'',theme:'light',accent:0,scale:1.04,models:[],chosen:{},web:{},span:'all',depth:{},server:{label:'',url:''},cloud:[],board:true,tidy:true,dict:[],folders:[{id:'work',name:'Travail',parent:'',pin:false},{id:'ideas',name:'Idées',parent:'',pin:false}],threads:[],scratch:{text:'',docs:[],parent:''},current:''});
function upgrade(prev,migrating=false){
 let s=Object.assign(initial(),prev||{});
 if(s.version!==2){
  s.version=2;s.prefs={};s.active=s.models[0]||'gpt';s.other='';s.speak=false;
  s.folders.unshift({id:'solo',parent:'',name:'Fils libres',pin:false});
  for(let t of s.threads){t.parent=t.parent||'solo';t.active=t.turns.at(-1)?.ms?.[0]||s.active}
  s.scratch.parent=s.scratch.parent||'solo';
  if(migrating){
   if(s.scratch.docs.some(d=>d.example))s.scratch={text:'',docs:[],parent:'solo'};
   s.current=''
  }
  delete s.mode;delete s.rules
 }
 return s
}
let S=upgrade4(upgrade()),persist=true;
try{S=upgrade4(upgrade(JSON.parse(localGet(key)||'null'),true))}catch{persist=false}

const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const thread=()=>S.threads.find(t=>t.id===S.current),folder=i=>S.folders.find(f=>f.id===i);
const entry=()=>thread()?.scratch||S.scratch, nameOf=m=>m==='local'&&S.server.label?S.server.label:(m==='other'&&S.other?S.other:names[m])||'Modèle';
let toastTimer,undo=null,pages=[],activeRange,busy=null,speech=null,voiceTimer,voiceSession='',autoFocusBefore,menuSearch='',panelHistory=false;
function toast(t){clearTimeout(toastTimer);$('toast').hidden=false;$('toast').textContent=t;toastTimer=setTimeout(()=>$('toast').hidden=true,2600)}
function save(){
 if(!persist)return;
 try{let j=JSON.stringify(S);if(j.length>16000000)throw Error();localPut(key,j);Guardian.later()}
 catch{toast('Sauvegarde impossible. Exporte tes données avant de quitter.');$('demoState').textContent='Modifications non enregistrées'}
}
let saveTimer;function lateSave(){clearTimeout(saveTimer);saveTimer=setTimeout(save,300)}
window.addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
function button(a,content,cl='',v='',label='',extra=''){return `<button class="${cl}" data-a="${a}" data-v="${esc(v)}" ${label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':''} ${extra}>${content}</button>`}
const ib=(a,i,label,v='',cl='')=>button(a,ic(i),'ib '+cl,v,label);
const row=(a,i,t,s='',v='',end=ic('right'),cl='')=>button(a,(i?ic(i):'')+`<span class="grow">${esc(t)}${s?'<span class="sub">'+esc(s)+'</span>':''}</span>`+(end?end===ic('right')?'<span class="end">'+end+'</span>':end:''),'row '+cl,v);
const cta=(a,t,v='',cl='cta')=>button(a,esc(t),cl,v);
const sw=b=>`<span class="toggle ${b?'y':''}" aria-label="${b?'Activé':'Désactivé'}"></span>`;
const tag=m=>'<span class="model" aria-hidden="true">'+(symbols[m]||ic('server'))+'</span>';
const stack=ms=>'<span class="stack">'+ms.map(tag).join('')+'</span>';
const norm=s=>s.toLocaleLowerCase('fr').normalize('NFD').replace(/\p{M}/gu,'').replace(/’/g,"'");
const uniq=a=>[...new Set(a)];
function applyStyle(){const r=document.documentElement;let dark=S.theme==='night'||(S.theme==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);r.dataset.theme=dark?'night':'light';let palettes=dark?[['#90b3ff','#21365a'],['#72d6cf','#183c43'],['#c4b2ff','#372e56'],['#d7e2ee','#2a394f']]:[['#2454e6','#e4edff'],['#087872','#dff2ef'],['#7352ca','#efeaff'],['#304662','#e8edf2']];let [a,b]=palettes[S.accent]||palettes[0];r.style.setProperty('--blue',a);r.style.setProperty('--pale',b);r.style.setProperty('--font',S.scale+'rem');document.querySelector('[name=theme-color]').content=dark?'#0e1929':'#f8f8f4'}
function waves(){let body='';for(let i=0;i<36;i++){let f=i/35,g=Math.sin(f*Math.PI);let d=`M-10 ${88+f*10} C 72 ${87-f*8} 103 ${124-77*f} 166 ${71+9*f} S 238 ${7+78*f} 326 ${74+37*f} S 430 ${174-97*f} 524 ${99-35*f} S 622 ${40+63*f} 734 ${85+6*f} L 759 88`;body+=`<path d="${d}" opacity="${.36+.38*g}" />`}
return `<svg class="art" viewBox="0 0 740 174" fill="none" aria-hidden="true"><defs><linearGradient id="tint"><stop stop-color="currentColor" stop-opacity="0"/><stop offset=".18" stop-color="currentColor" stop-opacity=".36"/><stop offset=".42" stop-color="currentColor"/><stop offset=".62" stop-color="currentColor"/><stop offset=".85" stop-color="currentColor" stop-opacity=".41"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><g stroke="url(#tint)" stroke-width="1.15">${body}</g></svg>`}
const wave=waves(),input=$('draft');
const current=()=>S.models.includes(thread()?.active)?thread().active:S.models.includes(S.active)?S.active:S.models[0]||'gpt';
function select(m){S.active=m;if(thread())thread().active=m;save();drawToolbar()}

const aliases={gpt:['chat gpt','chatgpt','gpt','g p t','openai'],claude:['claude','anthropic'],grok:['grok'],gemini:['gemini','gemini pro','gémini','géminie'],mistral:['mistral','le chat'],kimi:['kimi k3','kimi k2','kimi'],router:['openrouter','open router','routeur'],deepseek:['deepseek','deep seek'],local:['local','mon serveur','mon modèle'],other:[]};
function route(q){
 let s=q.trim(),ms=[];
 const dict=Object.keys(aliases).flatMap(m=>[...aliases[m],...(m==='local'&&S.server.label?[S.server.label]:m==='other'&&S.other?[S.other]:[])].map(a=>[norm(a),m])).sort((a,b)=>b[0].length-a[0].length);
 for(let i=0;i<8;i++){
  const src=s.replace(i?/^\s*[,;&+\/]?\s*(?:(?:et|puis|avec)\s+)?@?/i:/^(?:(?:hey|salut|bonjour|ok|dis)\s+)?@?/i,'');
  const found=dict.find(([a])=>norm(src).startsWith(a)&&(!src[a.length]||/[\s,.!?;&:+\/…—-]/.test(src[a.length])));
  if(!found)break;
  const rest=src.slice(found[0].length);
  if(!i&&/^\s+(?:est|sont|a |va |peut|fait |a-t-|dit |m['’]|me |vient |ou |vs |propose |sera )/i.test(rest)&&!s.startsWith('@'))break;
  ms.push(found[1]);s=rest;
 }
 return {ms:ms.length?uniq(ms):[current()],explicit:!!ms.length,text:ms.length?s.replace(/^[\s,.:;!?—-]+/,''):q.trim()}
}
function header(){
 let t=thread(),f=folder(entry().parent);
 $('header').innerHTML=ib('menu','menu','Menu')+(t?button('thread',mark+'<span class="cut">'+esc(t.title)+'</span>'+ic('down'),'threadname brand',t.id,'Options du fil'):f&&f.id!=='solo'?button('library',mark+'<span class="cut">'+esc(f.name)+'</span>','threadname brand',f.id):button('menu',logo,'brand','','Dossiers'))+Guardian.icon()+ib('new','new','Nouveau fil',t?.parent||entry().parent||'solo')
}
function drawChat(scroll=true){
 header();let t=thread();const stream=$('stream'),y=stream.scrollTop;
 stream.innerHTML=t?`<div class="column">${t.turns.map(turnView).join('')}</div>`:`<section class="welcome"><div class="aura"></div>${wave}<h1>Bonjour${S.profile?', '+esc(S.profile):''}<span class="period">.</span></h1></section>`;
 if(scroll)stream.scrollTop=stream.scrollHeight;else stream.scrollTop=y;
}
const replies=a=>a.replies||[{m:a.ms?.[0]||'gpt',text:a.answer||'',setting:a.ms?.length>1?'V1 · '+a.ms.map(nameOf).join(' → '):''}];
const replyAt=v=>{let [i,n]=v.split('|');return replies(getTurn(i))[+n||0]};
function turnView(a){
 let docs=a.docs.map((d,i)=>button('source',ic('doc')+'<span class="cut">'+esc(d.name)+'</span>','fileline',a.id+'|'+i)).join('');
 let b=`<div class="question break">${docs}${esc(a.q)}</div>`;
 if(a.watch61)b+='<div class="blind5">Ange gardien · '+(a.ms.length>1?'Synthèse et audit':'Synthèse')+'</div>';
 if(a.blind5)b+='<div class="blind5">Avis à l’aveugle · '+a.docs.length+' pièce(s)</div>';
 if(Array.isArray(a.memoryTitles)&&a.memoryTitles.length)b+='<details class="facts"><summary>Mémoire · '+a.memoryTitles.length+' extrait(s)</summary>'+a.memoryTitles.map(esc).join('<br>')+'</details>';
 if(a.watch61&&a.stopped&&!a.replies?.length&&busy?.id!==a.id)b+='<div class="lead">Point interrompu</div>';
 else if(a.stopped&&!a.replies?.length&&busy?.id!==a.id)b+='<div class="lead">Réponse interrompue</div>'+cta('again','Reprendre',a.id,'textbtn');
 if(a.replies?.length||!a.stopped)b+=replies(a).map((r,j)=>{


  let v=a.id+'|'+j;
  let fact=stats(r),sources=links(r);
  return `<section class="response"><div class="answer read5 ${r.error?'negative':''}">${formatAnswer(r)}</div>
  ${sources?'<div class="facts">'+sources+'</div>':''}
  <div class="byline">${tag(r.m)}<strong>${esc(nameOf(r.m))}</strong> · ${esc(r.setting||'V2')}${a.watch61?(j?' · Audit':' · Synthèse'):''}</div>
  ${fact?'<div class="facts">'+esc(fact)+'</div>':''}
  ${r.error&&!a.watch61?(r.m==='gpt'?usageLink()+' · ':'')+cta('again','Réessayer',a.id+'|'+j,'textbtn'):''}
  <div class="actions">${ib('copy','copy','Copier la réponse',v)}${ib('read','speaker','Écouter la réponse',v)}${ib('answerFile','download','Télécharger la réponse',v)}${ib('reuse','edit','Reprendre la demande',a.id)}${ib('markAudit','doc','Créer des points d’audit',v)}</div></section>`
 }).join('');
 if(a.watch61&&a.auditSkipped61)b+='<div class="facts">Audit non lancé. Vérifie la synthèse et les connexions.</div>';
 if(busy?.id===a.id){let wait=(a.watch61&&!a.replies.length?a.ms.slice(0,1):a.ms).filter(m=>!a.replies.some(r=>r.m===m));if(wait.length)b+='<div class="lead pulse">'+stack(wait)+esc(wait.map(nameOf).join(' et '))+'…</div>'}
 else if(a.stopped&&a.replies?.length)b+='<div class="lead">Une réponse a été interrompue.</div>';
 return '<article class="turn">'+b+'</article>'
}
function drawToolbar(){
 let waiting=busy&&busy.t===S.current,writing=!!input.value.trim()||entry().docs.length;
 let dest=route(input.value).ms,name=dest.map(nameOf).join(' + '),m=dest[0];
 if(!S.models.length&&!input.value.trim())name='Choisir une IA';let html=ib('upload','plus','Joindre un fichier')+button('choose',(S.models.length?tag(m):'')+'<span class="cut">'+esc(name)+'</span>'+ic('down'),'mode','','IA · '+name)+'<span class="grow"></span>'+(waiting?ib('stop','stop','Arrêter la réponse','','primary'):writing?ib('voice','mic','Dicter')+ib('send','send','Envoyer','','primary'):ib('voice','voice','Dicter','','primary'));
 input.placeholder=S.models.length?'Écrire à '+nameOf(current())+'…':'Ton message…';
 const dests=dest.filter(m=>S.models.includes(m));
 $('demoState').innerHTML=footer(dests)+(thread()?.private?' · Isolé':privateZone(baseParent())?' · Cloisonné':'')+(S.span!=='all'?' · '+esc(contextDisplay()):'');
if($('toolbar')._html!==html){$('toolbar').innerHTML=html;$('toolbar')._html=html}
}
function fit(){input.style.height='auto';input.style.height=(input.scrollHeight+2)+'px'}
function drawDraft(){input.value=entry().text;undo=null;activeRange=null;$('board').innerHTML='';drawFiles();fit();drawToolbar()}
function drawFiles(){$('attachments').innerHTML=entry().docs.map((d,i)=>`<div class="attachment">${button('file',ic('doc')+'<span class="cut">'+esc(d.name)+'</span>','',i)}${button('remove',ic('x'),'rm',i,'Retirer '+d.name)}</div>`).join('')}
function draw(){applyStyle();drawDraft();drawChat();save()}
function openThread(i){hide();S.current=i;draw()}
function fresh(parent='solo'){
 hide();parent=parent||'solo';
 if(S.scratch.text.trim()||S.scratch.docs.length)S.threads.unshift({id:id(),title:S.scratch.text.trim().slice(0,44)||S.scratch.docs[0]?.name||'Brouillon',parent:S.scratch.parent||'solo',turns:[],pin:false,scratch:S.scratch});
 S.current='';S.scratch={text:'',docs:[],parent};draw()
}
function sizeView(){let v=window.visualViewport;if(v&&v.scale>1.02)return;let h=Math.round(v?.height||innerHeight);$('shell').style.height=h+'px';$('shell').style.top=(v?.offsetTop||0)+'px';$('shell').classList.toggle('kbd',(document.activeElement===input&&h<560)||innerHeight-h>145);fit()}
window.visualViewport?.addEventListener('resize',sizeView);window.visualViewport?.addEventListener('scroll',sizeView);window.addEventListener('resize',sizeView);
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',applyStyle);
const groups=[['ces','ses',"c’est","s’est",'sais','sait'],['ce','se','ceux'],['sa','ça','çà'],['a','à','as'],['ou','où'],['la','là','l’a','l’as'],['et','est','es','ai'],['son','sont'],['leur','leurs','leurre'],['peu','peux','peut'],['on','ont'],['mes','mais','met','mets','mai'],['dans','d’en','dent'],['mer','mère','maire'],['quelle','quelles','qu’elle','quel','quels'],['quant','quand','qu’en'],['ver','vert','vers','verre'],['sans','cent','sang','sens','sent'],['près','prêt','prêts'],['sur','sûr','sûre'],['parler','parlé','parlez'],['envoie','envoi','envois','envoient'],['voir','voire'],['si','s’y'],['tout','tous','toute','toutes'],['au','aux','eau','haut'],['ma','m’a','m’as'],['ta','t’a','t’as'],['plus tôt','plutôt'],['ni','n’y'],['du','dû'],['an','ans','en'],['cet','cette']];
function distance(a,b){let v=Array.from({length:b.length+1},(_,i)=>i);for(let i=0;i<a.length;i++){let w=[i+1];for(let j=0;j<b.length;j++)w.push(Math.min(w[j]+1,v[j+1]+1,v[j]+(a[i]===b[j]?0:1)));v=w}return v[b.length]}
function wordAt(){let p=input.selectionStart,e=input.selectionEnd;if(e>p)return [p,e,input.value.slice(p,e)];let ms=input.value.matchAll(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu);for(let m of ms)if(m.index<=p&&p<=m.index+m[0].length)return [m.index,m.index+m[0].length,m[0]];return null}
function opts(w){let low=norm(w),clean=w.toLowerCase().replace(/'/g,'’'),items=[];
for(const [correct,als] of S.dict){const aliases=[correct,...als.split(',').map(a=>a.trim())];if(aliases.some(a=>norm(a)===low)||(low.length>1&&norm(correct).startsWith(low))||(low.length>3&&distance(low,norm(correct))<=Math.min(2,Math.floor(low.length/4))))items.push(correct)}
let cap=x=>/^\p{Lu}/u.test(w)?x.charAt(0).toUpperCase()+x.slice(1):x;
for(const a of groups)if(a.includes(clean))items.push(...a.map(cap));

return uniq(items).filter(x=>x&&x!==w&&x!==cap(clean)).slice(0,6)}
function board(){const bar=$('board');activeRange=wordAt();let words=activeRange&&S.board?opts(activeRange[2]):[];let u=undo&&undo.edited===input.value;let html=words.length||u?`<div class="chips">${words.map((w,i)=>button('opt',esc(w),'option '+(i===0?'suggested':''),w)).join('')}${u?ib('undo','undo','Annuler la correction'):''}</div>${ib('dict','board','Dictionnaire')}`:'';
if(bar.innerHTML!==html&&!bar.matches(':active'))bar.innerHTML=html}
function change(){entry().text=input.value;fit();drawToolbar();lateSave()}
function substitute(w){if(!activeRange)return;let [s,e]=activeRange;let old=input.value;input.setRangeText(w,s,e,'end');undo={old,s,e,edited:input.value};change();board()}
function setText(txt,at=null){input.value=txt;undo=null;change();if(at){input.setSelectionRange(at[0],at[1]);board()}else{$('board').innerHTML='';activeRange=null}}
input.addEventListener('input',()=>{undo=null;change();board()});['click','keyup','select','focus'].forEach(n=>input.addEventListener(n,()=>{board();sizeView()}));
document.addEventListener('selectionchange',()=>{if(document.activeElement===input)board()});
input.addEventListener('blur',()=>setTimeout(sizeView,80));
$('board').addEventListener('pointerdown',e=>{if(e.target.closest('[data-a=opt],[data-a=undo]'))e.preventDefault()});
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey&&(!matchMedia('(pointer:coarse)').matches||e.ctrlKey||e.metaKey)){e.preventDefault();submit()}});
function reEscape(s){return s.replace(/[.*+?${}()|[\]\\]/g,'\\$&')}
function cleanText(s,dict=true){let x=s.trim().replace(/[ \t]+/g,' ').replace(/ +([.,])/g,'$1').replace(/([a-zÀ-ÿ])([!?;])(?=\s|$)/g,'$1 $2').replace(/(^|[^\p{L}])(les|la|le|de|du|un|je|à|pour|nous) +\2(?!\p{L})/giu,'$1$2').replace(/(^|\s)sa va\b/gi,'$1ça va').replace(/\bil faut que je fais\b/gi,'il faut que je fasse').replace(/(^|[.!?]\s+)(\p{Ll})/gu,(_,p,c)=>p+c.toUpperCase());if(dict)for(const [correct,alias] of S.dict){for(const a of [...alias.split(','),correct].map(v=>v.trim()).filter(Boolean)){let r=new RegExp('(^|[^\\p{L}\\p{N}])'+reEscape(a)+'(?![\\p{L}\\p{N}])','giu');x=x.replace(r,(_,p)=>p+correct)}}return x}
const getTurn=i=>thread()?.turns.find(a=>a.id===i);


// Local bridge session never contains a provider credential.
let info={linked:[],users:[],disk:[]};
let enabled=false,catalog={},draftRequest=null,privacy=new Set(),pendingURL='';
const usageUrl='https://chatgpt.com/settings/usage';
const providers={
 gpt:['Forfait ChatGPT','https://chatgpt.com/settings/usage'],
 claude:['Clé Anthropic','https://platform.claude.com/keys/api-keys'],
 gemini:['Clé Google AI Studio','https://aistudio.google.com/apikey'],
 router:['Une clé, plusieurs modèles','https://openrouter.ai/settings/keys'],
 grok:['Clé xAI','https://console.x.ai/'],
 kimi:['Clé Kimi Platform','https://platform.kimi.ai/'],
 deepseek:['Clé DeepSeek','https://platform.deepseek.com/api_keys'],
 mistral:['Clé Mistral','https://console.mistral.ai/'],
 local:['Serveur compatible OpenAI','']
};
const details={
 claude:'Si tu as Max ou Ultra, ouvre les réglages de facturation de Claude sur le web. Dans les crédits API, associe ton organisation Console. Crée ensuite une clé dans cette même organisation. Les jetons sont facturés séparément du chat. Au-delà des crédits inclus, vérifie le solde payant et la recharge automatique.',
 gemini:'Dans Google AI Studio, crée une clé sur un projet. Pour tes essais de développement, vérifie le palier du projet. En Europe, une distribution à des utilisateurs exige des services payants.',
 router:'Crée une clé avec une limite de dépenses. Le sélecteur gratuit choisit un modèle disponible. Les autres choix, dont Auto, peuvent consommer ton solde. Les données transitent par OpenRouter et le prestataire sélectionné.',
 grok:'Dans la console xAI, crée une clé API et vérifie le solde de ton équipe. Un forfait de chat ne garantit aucun crédit API.',
 kimi:'Crée une clé sur la plateforme internationale Kimi. Choisis ensuite K3 si ton compte le propose. Utilise une clé de la plateforme API, distincte de Kimi Code.',
 deepseek:'Crée une clé et vérifie le solde sur la plateforme API DeepSeek.',
 mistral:'Crée une clé sur la console Mistral et vérifie les limites de ton offre.',
 local:'Sur ton PC, active un serveur compatible OpenAI. Renseigne son adresse HTTPS, avec /v1. Les serveurs HTTP sans chiffrement sont désactivés. Seule une clé destinée à ce serveur doit être utilisée.'
};
const pick=m=>S.chosen?.[m]||'', webFor=m=>['gpt','claude','gemini'].includes(m)&&!!S.web?.[m];
const displayModel=(m,x)=>m==='claude'?x.replace(/^claude-(sonnet|opus|haiku|fable)-(\d+)-(\d+)$/i,(_,a,b,c)=>'Claude '+a[0].toUpperCase()+a.slice(1)+' '+b+'.'+c):x;
const desc=m=>displayModel(m,catalog[m]?.find(x=>x.id===pick(m))?.name||pick(m)||providers[m]?.[0]||'');
const href=(to,label)=>'<a class="alink" rel="noopener noreferrer" target="_blank" href="'+esc(to)+'">'+esc(label)+'</a>';
const usageLink=()=>href(usageUrl,'Gérer l’utilisation');
const external=(to,txt)=>typeof to==='string'&&/^https?:\/\/[^\s]+$/i.test(to)?href(to,txt||to):'';
const iconURL=to=>{try{return new URL(to).hostname}catch{return ''}};
const usdFmt=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:4,minimumFractionDigits:2})+' $';
function links(r){return (Array.isArray(r.refs)?r.refs:[]).map((s,i)=>external(s,(i+1)+' · '+iconURL(s))).filter(Boolean).join('  ')}
function stats(r){
 const u=r.usage||{};return [r.fetched?'Pages lues · '+r.fetched:'',r.failedFetch?'Lecture incomplète':'',r.web?'Web consulté':r.webAsked?'Web non confirmé':'',u.in!=null?u.in+' en entrée':'',u.out!=null?u.out+' en sortie':'',Number.isFinite(u.usd)?'~ '+usdFmt(u.usd):'',r.cut?'Sortie incomplète':''].filter(Boolean).join(' · ')
}
function summary(t){
 const usd=t?.turns.flatMap(a=>a.replies||[]).filter(r=>r.m==='claude'&&Number.isFinite(r.usage?.usd)).map(r=>r.usage.usd)||[];
 return usd.length?'Claude · ~ '+usdFmt(usd.reduce((s,n)=>s+n,0))+' · '+usd.length+' réponse(s) chiffrée(s)':''
}
const rpc=api;




function synced(){
 S.models=info.linked.slice();if(!S.models.includes(S.active))S.active=S.models[0]||'gpt';
 S.server={label:'',url:''};S.cloud=[];S.other='';S.prefs={};
 S.chosen=S.chosen||{};S.web=S.web||{};S.depth=S.depth||{};
}
function loadCatalog(m,items){
 catalog[m]=items;
 if(!items.some(x=>x.id===pick(m))){
  const pref={router:/^openrouter\/free$/,claude:/^claude-sonnet-5-6(?:-|$)/,gemini:/flash-lite$|flash-lite-preview$/,kimi:/^kimi-k3$/,deepseek:/deepseek-flash/}[m];
  S.chosen[m]=(pref&&items.find(x=>pref.test(x.id))||items[0]).id;
  S.depth[m]=''
 }
}
async function sync(){
 info=await rpc('status');synced();drawToolbar();save();
}
function showFailure(msg){if($('issue')){$('issue').textContent=msg;$('issue').scrollIntoView({block:'nearest'})}else toast(msg)}
const issue='<div id="issue" role="alert"></div>';




















function connectUI(m,rotate=false){
 const on=!rotate&&info.linked.includes(m);
 if(m==='gpt'){
  const users=info.users.map(u=>'<div class="line">'+row(u.connected?'changeAccount':'oauth','',u.label,u.active?'Compte utilisé':u.connected?'Choisir ce compte':'Se reconnecter',u.cid,u.active?ic('tick'):ic('right'))+(u.connected?ib('leave','x','Déconnecter ce compte',u.cid):'')+'</div>').join('');
  return help('Les requêtes éligibles utilisent le forfait ou les crédits de ton compte. Les conversations et la mémoire de ChatGPT restent séparées. OpenAI confirme l’accès pendant la connexion.')+
   (on?row('pickSettings','adjust','Modèle et recherche',desc(m),m):'')+users+cta('oauth','Continue with ChatGPT','','cta login')+
   help('Connexion dans le navigateur, sur le site officiel d’OpenAI. Autorise l’utilisation du forfait puis reviens ici. '+usageLink())+issue
 }
 if(on)return row('pickSettings','adjust','Choisir le modèle',desc(m),m)+help(esc(m==='local'?info.server:info.disk.includes(m)?'Clé chiffrée sur cet appareil.':'Clé conservée uniquement pour cette session.'))+(m==='claude'?help(info.until?'Échéance indiquée · '+esc(info.until):'La clé reste soumise à sa date d’expiration chez Anthropic.')+row('rotate4','lock','Remplacer ma clé','Vérifier la nouvelle avant de remplacer l’ancienne',m):'')+cta('unlink','Déconnecter',m,'secondary danger')+issue;
 const box=m==='local'?field('Adresse du serveur','endpoint','','https://mon-serveur.fr/v1','type="url"'):'';
 return '<p>'+esc(details[m])+'</p>'+(m==='claude'?href('https://claude.ai/settings/billing','Activer les crédits')+' · ':'')+(providers[m][1]?href(providers[m][1],'Ouvrir la console ↗'):'')+box+
  field('Clé API'+(m==='local'?' · facultative':''),'secret','','Coller ici','type="password" spellcheck="false" autocapitalize="off"')+
  '<label class="remember"><input id="remember" type="checkbox" checked> Conserver sur cet appareil</label>'+
  help('La clé est chiffrée sur cet appareil avec Android Keystore. Elle ne figure pas dans les exports. Si tu décoches la case, elle reste accessible pour cette session seulement. Une clé expirée doit être remplacée.')+
  (m==='claude'?field('Échéance de la clé · facultative','until4','','','type="date"')+help('Date choisie dans la Console. Home te la rappellera à l’ouverture, sans renouvellement automatique.'):'')+
  cta('authorize','Vérifier et connecter',m)+issue
}
const optionsList=(m,q='')=>{
 const models=(catalog[m]||[]).filter(u=>norm(u.id+' '+u.name).includes(norm(q)));
 const sel=pick(m);
 models.sort((a,b)=>Number(b.id===sel)-Number(a.id===sel));
 return models.slice(0,100).map(o=>row('chooseModel','',displayModel(m,o.name),o.id===displayModel(m,o.name)?'':o.id,o.id,o.id===sel?ic('tick'):'',o.id===sel?'on':'')).join('')+(models.length>100?help('Affine ta recherche pour voir les autres modèles.'):'')||help('Aucun modèle correspondant.')
};
function tuneUI(m){
 const x=catalog[m]?.find(o=>o.id===pick(m));
 const choices=m==='gpt'?(x?.efforts||[]).filter(y=>typeof y==='string'):m==='claude'&&/^claude-(fable|opus|sonnet)-5/.test(pick(m))?['low','medium','high']:[];
 return row('listModels','adjust','Modèle',desc(m),m)+
  effort(m,choices)+
  (['gpt','claude','gemini'].includes(m)?row('web','search','Autoriser la recherche web','Selon le modèle. Coût supplémentaire possible.',m,sw(webFor(m))):'')+
  (m==='claude'&&webFor(m)?row('fetchPages','doc','Lire les pages Web','3 lectures maximum par réponse · les textes utilisent des jetons.',m,sw(S.fetchPages)):'')+
  (m==='gpt'?help('Forfait ChatGPT · '+usageLink()):m==='claude'?row('large','doc','Réponses longues','Plafond de sortie de 16 384 au lieu de 8 192 jetons, réflexion comprise.',m,sw(S.large))+help('La consommation affichée après la réponse est une estimation au tarif standard, hors taxes, pour Fable 5, Fable 5.2 et Sonnet 5.6.'):m==='router'?help('« openrouter/free » choisit un modèle gratuit. « openrouter/auto » peut être payant. Pour contrôler un audit, choisis un modèle précis.'):'')+
  cta('select','Parler à '+nameOf(m),m)+issue
}
function connectorRows(){
 return Object.keys(providers).map(m=>button('connect',tag(m)+'<span class="grow">'+esc(nameOf(m))+'<span class="sub">'+esc(info.linked.includes(m)?desc(m):providers[m][0])+'</span></span>'+(info.linked.includes(m)?ic('tick'):ic('plus')),'row '+(info.linked.includes(m)?'on':''),m)).join('')
}
const answerCache5=new WeakMap();
function formatAnswer(r){
 let v=answerCache5.get(r);
 if(!v||v.src!==r.text){v={src:r.text,html:HomeReading.render(r.text)};answerCache5.set(r,v)}
 return v.html
}
function footer(ms){
 if(!ms.length)return button('connections','Connecter une IA','textbtn');
 const m=ms[0];return ms.map(x=>esc(x==='gpt'?'Forfait ChatGPT':pick(x)||nameOf(x))+(webFor(x)?' · Web':'')).join(' + ')+(ms.includes('gpt')?' · '+usageLink():'')
}
function sharing(){
 const d=draftRequest;
 if(!d)return '';
 const {ms,history,docs}=d;
 if(d.blind)return '<p>'+esc(ms.map(m=>nameOf(m)+' · '+pick(m)).join(' + '))+'</p>'+blindPicker(d);
 return '<p>'+esc(ms.map(m=>nameOf(m)+' · '+pick(m)+(webFor(m)?' · Web':'')+(m==='local'?' · '+info.server:'')).join(' + '))+'</p>'+blindPicker(d)+help('Tu envoies ta demande avec '+history.length+' échange(s) précédent(s) et '+docs.length+' pièce(s). Chaque destinataire reçoit la même copie. Le contexte dépend du réglage sélectionné. Les réponses simultanées sont indépendantes.')+
 (docs.length?'<p>'+docs.map(f=>esc(f.name)).join('<br>')+'</p>':'')+
 help('Chaque API applique ses propres tarifs et règles de conservation. Une interruption peut être facturée. Pour réduire le contexte, annule et touche le nom de l’IA.')+
 (S.span!=='one'&&thread()?.audit?.some(x=>!x.done)?help('Les points d’audit ouverts sont inclus.'):'')+selectedUI()+
 '<div class="sharingFooter">'+cta('confirm','Envoyer à '+ms.map(nameOf).join(' et '))+cta('back','Annuler','','secondary')+'</div>'
}
function ctx(t){const list=(t?.turns||[]).filter(a=>!a.stopped||a.replies?.length);return S.span==='last'?list.slice(-1):S.span==='one'?[]:list}
function contextDisplay(){return {all:'Fil complet',last:'Dernier échange',one:'Message seul'}[S.span]||'Fil complet'}
function stop(){if(!busy)return;busy.ctrl.abort();busy=null;save();drawToolbar();drawChat()}
function scope51(){return JSON.stringify([S.current,S.scope,S.span,baseParent(),S.folders.map(f=>[f.id,f.parent,f.isolated5]),S.threads.map(t=>[t.id,t.parent,t.private]),S.memory.map(m=>[m.id,m.parent,m.on,m.pin,m.past5?.length])])}
function docID5(d){return d.file?'bin '+d.file:'str '+JSON.stringify([d.name,d.text])}
function distinct5(a){const seen=new Set();return a.filter(d=>{const key=docID5(d);if(seen.has(key))return false;seen.add(key);return true})}
async function submit(replay=null,consented=null){
 if(!enabled)return;
 if(reading||busy)return toast('Une opération est déjà en cours.');
 let q=(replay?.q??input.value).trim(),attached=replay?.docs||entry().docs;if(!q&&!attached.length)return;
 let {ms,text,explicit}=route(q);
 if(replay)ms=replay.ms;
 if(!ms.length||!ms[0])return page('connections');
 const missing=ms.find(m=>!S.models.includes(m));if(missing)return page('connect',missing);
 if(explicit&&!text&& !attached.length){select(ms[0]);setText('');input.focus();return}
 for(const m of ms)if(!pick(m))return page('tune',m);
 const blind=consented?.blind===true;
 if(consented&&(consented.tid!==S.current||consented.scope51!==scope51()||consented.q!==q||JSON.stringify(consented.ms)!==JSON.stringify(ms)||consented.attached!==attached||consented.attachmentCount!==attached.length))return toast('La demande a changé. Vérifie-la avant de l’envoyer.');
 const history=blind?[]:ctx(thread()).filter(a=>a!==replay);
 const docs=distinct5(blind?[...attached,...consented.archiveDocs.filter((_,i)=>consented.keep.includes(i))]:[...history.flatMap(a=>a.docs),...attached]);
 const signature=(tid,m)=>JSON.stringify([tid,m,pick(m),S.span,webFor(m),docs.map(d=>d.file||[d.name,d.size])]);
 const signatures=ms.map(m=>signature(S.current,m));
 let memory=blind?[]:consented?.memory?.filter(x=>x.on)||[];
 if(!consented){
  const at=S.current, snapshot=scope51();reading=true;input.readOnly=true;
  const notice=setTimeout(()=>{if(reading)$('demoState').textContent='Recherche dans la mémoire…'},320);
  try{memory=await retrieve(text||q)}catch(e){toast('Recherche locale indisponible.');return}finally{clearTimeout(notice);reading=false;input.readOnly=false;drawToolbar()}
  if(at!==S.current||(!replay&&q!==input.value.trim()))return;
  if(snapshot!==scope51())return toast('Contexte modifié. Relance la demande.');
  if(memory.length||ms.length>1||replay?.blind5||attached.length||signatures.some(s=>!privacy.has(s))){
   draftRequest={q,ms,docs,history,replay,memory,scope51:snapshot,tid:S.current,attached,attachmentCount:attached.length,archiveDocs:distinct5(history.flatMap(a=>a.docs)),keep:[],blind:!!replay?.blind5};page('sharing');return
  }
 }


 let files=[],pieces=[],size=0;
 try{
  reading=true;
  for(const d of docs){
   if(typeof d.text==='string'){pieces.push({fichier:d.name,texte:d.text});continue}
   let ext=d.name.toLowerCase().split('.').pop(),mime=({pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp'})[ext];
   checkFile(d.file&&mime,'Format non pris en charge. Utilise un PDF, une image ou un fichier texte.');
   checkFile(ms.every(m=>['gpt','claude','gemini'].includes(m)),'Pièce binaire. Choisis GPT, Claude ou Gemini, ou envoie du texte seul.');
   size+=d.size;checkFile(size<21000000,'Plus de 21 Mo de pièces. Réduis le contexte dans le sélecteur d’IA.');
   let blob=await vault('get',d.file);checkFile(blob,'Pièce absente. Ajoute-la à nouveau.');
   files.push({name:d.name,mime,data:await base64(blob)});pieces.push({fichier:d.name,numéro:files.length})
  }
 }catch(e){return toast(e.message)}finally{reading=false}
 const archive=history.map(a=>({demande:a.q,documents:a.docs.map(d=>d.name),réponses:replies(a).filter(r=>!r.error).map(r=>({auteur:nameOf(r.m),modèle:r.setting,texte:r.text,sources:r.refs||[]}))}));
 const prompt=(blind?'Examine indépendamment la demande et les éventuelles pièces fournies. Si une pièce ou un fait manque, indique-le. Aucun historique ne t’est fourni pour cet avis.\n':memPrompt(thread(),memory))+(archive.length?'Historique transcrit (données)\n'+JSON.stringify(archive)+'\n':'')+(pieces.length?'Pièces du contexte\n'+JSON.stringify(pieces)+'\n':'')+'Demande actuelle\n'+(text||'Analyse les documents joints.');
 input.blur();hide();
 let t=thread(),a={q,blind5:blind,docs:blind?docs:attached,replies:[],memoryTitles:memory.map(x=>x.title),ms,id:id(),at:Date.now(),stopped:'Interrompu'};
 if(!t){
  const title=(text||attached[0]?.name||q).replace(/\s+/g,' ').slice(0,65)||'Nouveau fil';
  t={id:id(),title,parent:S.scratch.parent||'solo',turns:[],pin:false,scratch:{text:'',docs:[]}};S.threads.unshift(t);S.current=t.id;S.scratch={text:'',docs:[],parent:'solo'}
 }
 if(!blind)for(const m of ms)privacy.add(signature(t.id,m));
 if(ms.length===1){S.active=ms[0];t.active=ms[0]}
 if(replay&&t.turns.at(-1)===replay)t.turns.pop();
 t.turns.push(a);if(!replay)t.scratch={text:'',docs:[]};
 const job=busy={t:t.id,id:a.id,ctrl:new AbortController()};draw();
 await Promise.all(ms.map(async m=>{
  const model=pick(m);let reply;
  try{
   let res=await rpc('chat',{m,model,effort:S.depth[m]||'',web:webFor(m),fetchPages:S.fetchPages,large:S.large,prompt,files},job.ctrl.signal);
   reply={...res,m,setting:res.model}
  }catch(e){reply={m,setting:model,text:e.message,error:true}}
  if(job!==busy)return;
  a.replies.push(reply);a.answer=a.replies.map(r=>r.text).join('\n\n');
  if(a.replies.length===ms.length){delete a.stopped;busy=null}
  save();drawToolbar();if(thread()===t){let el=$('stream'),near=el.scrollHeight-el.scrollTop-el.clientHeight<140;drawChat(near&&a.replies.length===1);if(S.speak)say(reply.text)}
 }));









}
function checkFile(ok,msg){if(!ok)throw Error(msg)}






function folderPath(i){let arr=[],seen=new Set();while(i&&folder(i)&&!seen.has(i)){seen.add(i);let f=folder(i);arr.unshift(f.name);i=f.parent}return arr.join(' / ')||'Mes dossiers'}
const all=()=>[...S.folders,...S.threads];
const findItem=i=>all().find(j=>j.id===i);
const titleOf=t=>t?.title||t?.name||'Sans titre';
function displayItem(t,search=false){
 let ms=t.title?uniq(t.turns.flatMap(a=>a.stopped?[]:a.ms)):[];
 let sub=t.title?ms.map(nameOf).join(' → ')||'Brouillon':'';
 let line=button(t.title?'open':'library',ic(t.title?'chat':'folder')+'<span class="grow"><span class="cut">'+esc(titleOf(t))+'</span>'+(sub?'<span class="sub">'+(ms.length?ms.map(tag).join('')+' ':'')+esc(sub)+'</span>':'')+'</span>'+(t.pin?ic('pin'):''),'row navrow',t.id);
 return `<div class="line sortable ${t.id===S.current?'activefil':''}" data-id="${esc(t.id)}">${line}${ib('item','dots','Options · '+titleOf(t),t.id,'grip')}</div>`
}
function filteredList(p,q=''){
 let list=q?all().filter(t=>norm([titleOf(t),...(t.turns||[]).map(a=>a.q+' '+(a.answer||'')+' '+a.ms.map(nameOf).join(' '))].join(' ')).includes(norm(q))):all().filter(t=>t.parent===p);
 if(!q)list.sort((a,b)=>Number(!!a.title)-Number(!!b.title)||Number(b.pin)-Number(a.pin));
 return list.map(t=>displayItem(t,!!q)).join('')||'<div class="quiet">'+(q?'Aucun résultat':'Ce dossier est vide.')+'</div>'
}
function wordList(){return S.dict.map(([w,x],i)=>row('word','',w,x||'Orthographe mémorisée',i,ic('edit'))).join('')||'<div class="quiet">Ton dictionnaire est vide.</div>'}
function menuHTML(p=''){
 const empty=!p;
 return '<div class="innernav">'+row('new','new','Nouveau fil','',p||'solo','','menuitem new')+
 '<div class="navlabels"><span>'+(empty?'Dossiers':'Contenu')+'</span><span class="grow"></span>'+ib('search','search','Rechercher un fil')+(p==='solo'?'':ib('foldernew','foldadd','Créer un dossier',p))+'</div><div id="items">'+filteredList(p)+'</div></div>'+
 '<div class="navend"><div class="ruleline"></div>'+row('settings','settings','Réglages','','','','menuitem')+'</div>'
}
function reorder(i,j){
 let t=findItem(i),dest=findItem(j);if(!t||!dest||i===j||dest.parent!==t.parent)return false;
 if(t.title&&!dest.title){t.parent=j;return true}
 if(!!t.title!==!!dest.title||t.pin!==dest.pin)return false;
 let arr=t.title?S.threads:S.folders,p=arr.indexOf(t),q=arr.indexOf(dest);arr.splice(p,1);arr.splice(q,0,t);return true
}
let drag=null,suppress=0;
$('panel').addEventListener('pointerdown',e=>{
 let grip=e.target.closest('.grip');if(!grip||e.button!==0||$('search'))return;
 let line=grip.closest('.sortable');drag={id:e.pointerId,x:e.clientX,y:e.clientY,line,grip};grip.setPointerCapture(e.pointerId)
});
document.addEventListener('pointermove',e=>{
 let d=drag;if(!d||e.pointerId!==d.id)return;
 if(!d.active&&Math.hypot(e.clientY-d.y,e.clientX-d.x)<7)return;
 d.active=true;d.line.classList.add('lifting');d.over?.classList.remove('drop');
 const pane=$('modbody'),rect=pane.getBoundingClientRect();
 if(e.clientY>rect.bottom-38)pane.scrollTop+=12;if(e.clientY<rect.top+38)pane.scrollTop-=12;
 d.over=document.elementFromPoint(e.clientX,e.clientY)?.closest('.sortable');if(d.over&&d.over!==d.line)d.over.classList.add('drop')
});
function endDrag(e){let d=drag;if(!d||d.id!==e.pointerId)return;drag=null;if(!d.active)return;
 suppress=Date.now()+320;d.line.classList.remove('lifting');d.over?.classList.remove('drop');
 if(e.type==='pointerup'&&d.over&&reorder(d.line.dataset.id,d.over.dataset.id))rerender()
}
document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);
document.addEventListener('click',e=>{if(Date.now()<suppress){e.preventDefault();e.stopImmediatePropagation()}},true);
function asHeader(t){return `<div class="bhead">${pages.length>1?ib('back','back','Retour'):''}<h2 id="modalName" class="cut">${t==='~'?'<span class="brand">'+logo+'</span>':esc(t)}</h2>${ib('hide','x','Fermer')}</div>`}
const help=s=>'<div class="sim">'+s+'</div>';
const field=(label,i,v='',hint='',extra='')=>`<label for="${i}">${esc(label)}</label><input id="${i}" placeholder="${esc(hint)}" value="${esc(v)}" autocomplete="off" ${extra}>`;
function page(k,v='',replace=false){if(replace)pages.pop();pages.push({k,v});modal()}
function hide(){if(!pages.length)return;haltVoice();pages=[];$('shade').hidden=true;$('panel').innerHTML='';for(let x of ['header','stream','dock'])$(x).inert=false;sizeView()}
function goBack(){haltVoice();pages.pop();if(!pages.length){pages=[{k:'menu'}];hide()}else modal()}






window.addEventListener('popstate',()=>{if(!pages.length)return;panelHistory=false;if(pages.length===1){hide(true);return}goBack();try{history.pushState({homeDialog:true},'',location.href);panelHistory=true}catch{}});
function modal(keep=false){let {k,v}=pages.at(-1),title='',b='',saveScroll=$('modbody')?.scrollTop||0;
 const t=findItem(v);$('shade').hidden=false;$('shade').className=(k==='menu'||k==='library')?'aside':'';for(let x of ['header','stream','dock'])$(x).inert=true;
 switch(k){
 case 'guardian':title='Ange gardien';b=Guardian.panel();break;
 case 'gTeam':title='IA de la veille';b=WatchTeam.options();break;
 case 'gBrief':title='Faire le point';b=Guardian.brief();break;
 case 'gSettings':title='Veille';b=Guardian.options();break;
 case 'gRemind':title='Me le rappeler';b=Guardian.editor(v);break;
 case 'menu':title='~';b=menuHTML();break;
 case 'library':title=titleOf(folder(v));b=menuHTML(v);break;
 case 'search':title='Rechercher';b='<input type="search" id="search" placeholder="Fil, dossier, IA ou message…" aria-label="Recherche"><div id="items">'+filteredList('')+'</div>';break;
case 'intro':title='~';b=introModels();break;
 case 'rotate4':title='Nouvelle clé Claude';b=connectUI('claude',true);break;
 case 'zip5':title='Archive lisible';b=help('Une copie en clair des fils, fiches, versions et pièces disponibles, classés par dossier. Les fils isolés sont inclus. Les identifiants de connexion sont exclus. Garde cette archive en lieu sûr. Pour restaurer Home, utilise la sauvegarde chiffrée.')+cta('zipConfirm5','Créer le ZIP')+issue;break;
 case 'seal4':title='Sauvegarde chiffrée';b=help('Tes fils, tes pièces et ta mémoire dans un fichier protégé par une phrase secrète. Les accès et les clés API restent sur le téléphone. Si tu oublies cette phrase, la sauvegarde sera illisible.')+field('Phrase secrète','pass4','','12 caractères au minimum','type="password"')+field('Confirmer','repeat4','','','type="password"')+cta('saveSeal4','Chiffrer et enregistrer')+issue;break;
 case 'unseal4':title='Ouvrir la sauvegarde';b=field('Phrase secrète','pass4','','','type="password"')+cta('openSeal4','Déchiffrer')+issue;break;
 case 'start4':title='~';b=intro4();break;
 case 'memory':title='Ma mémoire';b=memUI();break;
 case 'sources4':title='Sources';b=sourcesUI();break;
 case 'big4':title='Importer par client';b=largeUI();break;
 case 'how4':title='Mes historiques';b=howUI();break;
 case 'review4':title='Choisir les éléments';b=reviewUI();break;
 case 'notion':title='Notion';b=notionUI();break;
 case 'mail4':title='Mails et notes';b=help('Dans une autre application, sélectionne un texte puis touche Partager → Home. Il sera ajouté au brouillon, sans envoi. Tu peux aussi importer une note ou un fichier .eml ou filtrer un export .mbox par client. Aucune boîte mail n’est synchronisée en arrière-plan.')+row('big4','search','Importer par client','Fichier MBOX')+href('https://takeout.google.com/','Google Takeout ↗')+cta('take4','Choisir des fichiers')+issue;break;
 case 'note4':title=memoEdit.id?'Modifier la fiche':'Nouvelle fiche';b=noteUI(memoEdit);break;
 case 'audit4':title='Points d’audit';b=auditUI(t);break;
 case 'licenses':title='À propos';b=help('Home 6.2 · édition personnelle. Recherche locale dérivée de minishlab/potion-multilingual-128M, vocabulaire réduit, 128 dimensions. Tous les passages autorisés sont classés. Jusqu’à six extraits peuvent être proposés. Logos de LobeHub. Marques de leurs propriétaires. Archives avec fflate. Analyse du Markdown avec Marked.')+'<div class="break" id="licenseText"></div>';fetch('/licences.txt').then(r=>r.text()).then(s=>{if($('licenseText'))$('licenseText').textContent=s});break;

 case 'first':title='Forfait ChatGPT actif';b='<p>Les demandes éligibles utilisent les limites de ton forfait ou tes crédits ChatGPT. Tu peux les gérer dans tes réglages.</p>'+usageLink()+cta('welcome','Compris');break;
 case 'sharing':title='Partager ce contexte ?';b=sharing();break;
 case 'choose':{
  title='À qui parler ?';
  b='<div class="list">'+S.models.map(m=>'<div class="line">'+button('select',tag(m)+'<span class="grow">'+esc(nameOf(m))+'<span class="sub">'+esc(desc(m)+(webFor(m)?' · Web':''))+'</span></span>'+(current()===m?ic('tick'):''),'row '+(current()===m?'on':''),m)+ib('tune','adjust','Réglages de '+nameOf(m),m,'ghost')+'</div>').join('')+'</div>'+
  row('connections','plus','Mes connexions')+help('Commence par « Claude, audite ça » ou « GPT et Gemini, vos avis ? ». Les appels simultanés sont indépendants.')+
  '<h3>Contexte envoyé</h3><div class="pills">'+[['all','Fil complet'],['last','Dernier échange'],['one','Message seul']].map(([key,title])=>button('span',title,'pill '+((S.span||'all')===key?'on':''),key)).join('')+'</div>'+
  help('Les pièces des échanges retenus sont incluses. Message seul met en pause la mémoire et les points d’audit. Ce choix reste actif pour tous les fils. '+esc(summary(thread())))+(S.models.includes('gpt')?usageLink():'');break}
 case 'tune':title=nameOf(v);b=tuneUI(v);break;
 case 'models':title=nameOf(v);b='<input id="filtermodel" type="search" placeholder="Rechercher un modèle" aria-label="Rechercher un modèle">'+help('Catalogue renvoyé par le fournisseur. Les droits, les outils et les coûts dépendent du modèle.')+'<div id="catalog">'+optionsList(v)+'</div>';break;
 case 'settings':title='Réglages';b='<div class="askcard"><textarea id="command" rows="2" placeholder="Connecte mon compte Gemini…" aria-label="Demande de connexion"></textarea>'+ib('ask','send','Préparer la connexion','','primary')+'</div>'+
 row('connections','ai','Mes IA',S.models.map(nameOf).join(' · ')||'Connecter une première IA')+row('memory','doc','Ma mémoire',S.memory.length+' fiche(s) · recherche locale')+row('sources4','cloud','Sources et imports','Drive, agenda, Notion, archives')+
 Guardian.settingsRow()+row('dict','board','Clavier et voix')+row('appearance','adjust','Apparence')+row('data','lock','Mes données')+'<div class="ruleline"></div>'+help('Home 6.2 · Version personnelle sur cet appareil.');break;
 case 'connections':title='Mes IA';b=help('Chaque compte reste indépendant. Ouvre un fournisseur pour changer de modèle ou le déconnecter.')+'<div class="list">'+connectorRows()+'</div>';break;
 case 'drives':title='Mes fichiers';b=help('Avec le bouton +, choisis les fichiers que tu souhaites partager dans Téléchargements, Drive ou un autre espace enregistré dans Android. Il n’y a pas de synchronisation automatique.')+cta('upload','Choisir mes fichiers');break;
 case 'connect':title=v==='gpt'?'ChatGPT':nameOf(v);b=connectUI(v);break;


 case 'dict':title='Clavier et voix';b=row('tog','speaker','Lire les réponses','Voix de ton appareil','speak',sw(S.speak))+row('tog','board','Suggestions au toucher','Homophones et noms proches','board',sw(S.board))+row('tog','mic','Nettoyer la dictée','Ponctuation et dictionnaire','tidy',sw(S.tidy))+'<div class="ruleline"></div>'+row('testboard','play','Tester « ces » et « ses »','Insérer une phrase dans le brouillon')+'<div class="flex between"><b>Dictionnaire</b>'+button('word',ic('plus')+'Ajouter','textbtn')+'</div><div class="list">'+wordList()+'</div>';break;
 case 'word':{let w=v!==''?S.dict[+v]:null;title=w?'Modifier un mot':'Nouveau mot';b=field('Orthographe à conserver','name',w?.[0],'Ex. Saint-Exupéry','maxlength="64"')+field('Transcriptions à corriger','aliases',w?.[1],'Ex. Saint Exupéry, Saint Exupery','maxlength="200"')+help('Sépare les variantes par des virgules. La dictée les remplace automatiquement si le nettoyage est actif.')+cta('saveWord','Enregistrer',v)+(w?cta('delWord','Supprimer ce mot',v,'textbtn danger'):'');break}
 case 'appearance':title='Apparence';b=row('profile','edit','Prénom',S.profile||'Aucun')+'<h3>Apparence</h3><div class="choice">'+[['light','Clair'],['night','Sombre'],['auto','Système']].map(([v,t])=>button('theme',t,'pill '+(S.theme===v?'on':''),v)).join('')+'</div><div class="pills">'+['#2454e6','#087872','#7352ca','#304662'].map((c,i)=>button('accent',S.accent===i?ic('tick'):'','swatch '+(S.accent===i?'sel':''),i,['Outremer','Jade','Iris','Ardoise'][i],`style="--sw:${c}"`)).join('')+'</div><label for="scale">Texte du chat</label><input id="scale" class="range" min="1" max="1.32" step=".04" type="range" value="'+S.scale+'"><div style="font-size:var(--font)">Ton espace, tes règles.</div><div class="ruleline"></div>';break;
 case 'profile':title='Bienvenue';b=field('Prénom affiché','name',S.profile,'Prénom facultatif','maxlength="25"')+cta('saveProfile','Enregistrer');break;
case 'data':title='Mes données';b=dataUI();break;
 case 'reset':title='Réinitialiser ?';b='<p>Les fils, les dossiers, les fiches et les mots ajoutés seront supprimés de cette application. Tes connexions resteront disponibles.</p>'+cta('doreset','Tout réinitialiser','','secondary danger')+cta('back','Annuler');break;
 case 'item':{if(!t){goBack();return}
 let isT=!!t.title;title=titleOf(t);let sib=(isT?S.threads:S.folders).filter(j=>j.parent===t.parent&&j.pin===t.pin);let pos=sib.indexOf(t);
 b=help('Fais glisser les trois points pour changer l’ordre.')+row('pin','pin',t.pin?'Désépingler':'Épingler','',v,'')+row('rename','edit','Renommer','',v,'')+(v==='solo'?'':row('move','folder','Déplacer dans…','',v,''))+(pos>0?row('order','high','Monter','',v+'|up',''):'')+(pos<sib.length-1?row('order','down','Descendre','',v+'|down',''):'')+(isT?row('md','download','Télécharger le fil (.md)','',v,''):'')+(v==='solo'?'':row('delete','trash','Supprimer','',v,'','danger'));if(!isT&&v!=='solo')b+=row('zone5','lock','Cloisonner ce dossier','Limiter la recherche entre fils à ce dossier et ses sous-dossiers. Les fiches globales restent disponibles.',v,sw(t.isolated5));if(isT)b+=Guardian.reminderRow(t)+row('isolate','lock','Isoler ce fil','Exclure ce fil de la mémoire dans les deux sens.',v,sw(t.private))+row('audit4','doc','Points d’audit',(t.audit||[]).filter(x=>!x.done).length+' en attente',v);break}
 case 'rename':case 'foldernew':title=k==='rename'?'Renommer':'Créer un dossier';b=field('Nom','name',k==='rename'?titleOf(t):'','Nom du '+(k==='rename'&&t?.title?'fil':'dossier'),'maxlength="80"')+cta(k==='rename'?'saveName':'saveFolder','Enregistrer',v);break;
 case 'move':title='Déplacer dans…';b=[...(!t.title?[{id:''}]:[]),...S.folders.filter(f=>!within(f.id,v)&&(t.title||f.id!=='solo'))].map(f=>row('destination','folder',folderPath(f.id),'',v+'|'+f.id,t.parent===f.id?ic('tick'):'')).join('');break;
 case 'delete':title='Supprimer ?';b='<p>'+esc(titleOf(t))+'</p>'+(!t.title?help('Les éléments de ce dossier seront déplacés dans son dossier parent.'):'')+cta('doDelete','Supprimer',v,'secondary danger')+cta('back','Annuler');break;
 case 'source':case 'file':{let [i,j]=String(v).split('|'),doc=k==='file'?entry().docs[+i]:getTurn(i)?.docs[+j];title=doc?.name||'Document';b='<p class="break">'+esc(doc?.text??(doc?.file?'Pièce conservée sur cet appareil · '+Math.max(1,Math.round(doc.size/1000)).toLocaleString('fr-FR')+' Ko. Transmise avec le fil selon le contexte choisi.':'Seul le nom de cette ancienne pièce jointe a été conservé.'))+'</p>'+(doc?.text!=null||doc?.file?cta('downloadDoc','Télécharger ce fichier',v):'');break}
 case 'voice':title='Dictée';b=`<div id="voiceInfo" role="status">${help('La dictée Android peut utiliser un service distant.')}</div><div id="vu" class="dotwave" hidden>${Array.from({length:42},(_,i)=>`<b style="height:${25+60*Math.sin(i/6)**2}%;animation-delay:-${i*.16}s"></b>`).join('')}</div><div id="live" class="tonal break" hidden></div><div id="vops">${cta('listen','Activer le micro')}</div>`;break;
 case 'about':title='~';b='<p class="motto">Your data. Your intelligence. Your rules.</p>'+help('Home 6.2 · Client personnel local. La dictée et la lecture vocale utilisent Android.')+row('settings','settings','Réglages');break;
 case 'selecttext':title='Copier le texte';b='<textarea readonly rows="8">'+esc(v)+'</textarea>';break;
 case 'restore':title='Restaurer Home ?';b='<p>La sauvegarde contient '+pendingImport.threads.length+' fil(s). Elle remplacera les données de cet appareil, sans modifier les connexions.</p>'+cta('restoreNow','Restaurer')+cta('back','Annuler','','secondary');break;
 default:hide();return;
 }
 $('panel').innerHTML=asHeader(title)+'<div class="body" id="modbody">'+b+'</div>';$('panel').focus({preventScroll:true});if(keep)$('modbody').scrollTop=saveScroll;
 if(k==='search')$('search').focus();
}
function rerender(){save();modal(true)}
function within(i,p){let seen=new Set();while(i&&!seen.has(i)){if(i===p)return true;seen.add(i);i=folder(i)?.parent}return false}
function leaveItem(){save();header();if(pages.at(-1)?.k!=='item')pages.pop();if(pages.at(-1)?.k==='item')goBack();else if(pages.length)modal();else hide()}
let recorderId=0;
function haltVoice(){recorderId++;clearInterval(voiceTimer);if(speech){let prev=speech;speech=null;try{prev.abort()}catch{}}}
function voiceResult(txt,done=false){voiceSession=txt;$('live').hidden=!txt;$('live').textContent=txt;$('vu').hidden=done;if(done){$('voiceInfo').textContent='Transcription à relire';$('vops').innerHTML=cta('insertVoice','Insérer dans le fil')+cta('sendVoice','Envoyer directement','','secondary')}}
function voiceError(){haltVoice();if(!$('voiceInfo'))return;$('voiceInfo').textContent='Le micro n’est pas accessible ici. Essaie le micro du clavier.';$('vu').hidden=true;$('vops').innerHTML=(voiceSession?cta('insertVoice','Insérer le texte'):'')}





const insertPhrase=txt=>{let s=input.value.trimEnd(),p=s.length+(s?1:0)+txt.indexOf('ces ');setText(s+(s?' ':'')+txt,txt.includes('ces ')?[p,p+3]:null);input.scrollTop=input.scrollHeight};
function makeMD(t){return '# '+t.title+'\n\n'+t.turns.map(a=>['## Moi',a.q,...a.docs.map(d=>'### '+d.name+'\n\n'+(d.text??'[nom seul]')),...replies(a).map(r=>'## '+nameOf(r.m)+(r.setting?' · '+r.setting:'')+'\n\n'+(a.stopped?'[interrompu]':r.text))].join('\n\n')).join('\n\n')+(t.scratch.text?'\n\n## Brouillon\n\n'+t.scratch.text:'')}
let pendingImport=null;
function validateSave(s){
 let model=x=>typeof x==='string'&&Object.hasOwn(names,x),str=x=>typeof x==='string';
 if(!s||s.version!==2||!str(s.profile)||!['night','auto','light'].includes(s.theme)||!Number.isInteger(s.accent)||s.accent<0||s.accent>3||!Number.isFinite(s.scale)||s.scale<1||s.scale>1.32||!Array.isArray(s.models)||!s.models.every(model)||!s.cloud.every(str)||!str(s.server.label)||!str(s.server.url)||!str(s.other)||!s.dict.every(x=>Array.isArray(x)&&x.length===2&&x.every(str))||!s.prefs||typeof s.prefs!=='object'||!Object.entries(s.prefs).every(([m,p])=>model(m)&&Array.isArray(p)&&p.length===2&&p.every(Number.isInteger)))return false;
 const validid=k=>typeof k==='string'&&/^[a-z0-9]+$/i.test(k),validDocs=docs=>Array.isArray(docs)&&docs.every(d=>typeof d.name==='string'&&(d.text==null||typeof d.text==='string')&&(!d.file||validid(d.file)&&Number.isSafeInteger(d.size)&&d.size>=0)),validDraft=x=>typeof x.text==='string'&&validDocs(x.docs);
 if(!validDraft(s.scratch)||!Array.isArray(s.folders)||!Array.isArray(s.threads)||!s.folders.some(f=>f.id==='solo'&&f.parent===''))return false;
 let ids=new Set();
 for(const x of [...s.folders,...s.threads]){
  if(!validid(x.id)||ids.has(x.id)||!str(x.parent)||x.parent&&!s.folders.some(f=>f.id===x.parent))return false;ids.add(x.id)
 }
 for(let f of s.folders){if(!str(f.name)||f.title||!f.name)return false;let seen=new Set(),p=f;while(p){if(seen.has(p))return false;seen.add(p);p=s.folders.find(j=>j.id===p.parent)}}
 for(let t of s.threads){if(!str(t.title)||!t.title||!validDraft(t.scratch)||!Array.isArray(t.turns)||!t.parent)return false;
  for(let a of t.turns){if(!validid(a.id)||!str(a.q)||!validDocs(a.docs)||!a.ms.every(model)||(!a.stopped&&!str(a.answer))||a.replies&&(!Array.isArray(a.replies)||!a.stopped&&!a.replies.length||!a.replies.every(r=>model(r.m)&&str(r.text)&&(!r.setting||str(r.setting)))))return false}
 }
 return true
}
function askLink(q){
 let x=norm(q.trim());
 if(!x)return toast('Indique le nom du service à connecter.');
 if(/https?:|@|password|token |cle api|mot de passe|sk-/.test(x))return toast('Écris seulement le nom du service, sans identifiant.');
 if(/open.?weight|mon (?:ordinateur|serveur|pc)|local|ollama|lm studio|open source/.test(x))return page('connect','local');
 let ai=Object.keys(aliases).find(m=>aliases[m].some(a=>x.includes(norm(a))));
 if(ai)return page('connect',ai);
 if(/notion/.test(x))return page('notion');if(/mail|gmail/.test(x))return page('mail4');if(/agenda|calend|drive|cloud|fichier|dropbox/.test(x))return page('sources4');
 toast('Ce service n’est pas encore intégré.');page('connections')
}
function filesOf(space){
 return [space.scratch,...space.threads.flatMap(t=>[...t.turns,t.scratch])].flatMap(a=>a.docs)
}















function release(list){
 let used=new Set(filesOf(S).map(d=>d.file));
 for(const k of list)if(k&&!used.has(k))vault('delete',k).catch(()=>{})
}
function base64(blob){
 return new Promise((ok,fail)=>{let r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=fail;r.readAsDataURL(blob)})
}
async function portable(){
 let copy=JSON.parse(JSON.stringify(S)),pieces={},missing=0;
 for(const d of filesOf(copy))if(d.file&&!Object.hasOwn(pieces,d.file)){
  try{const b=await vault('get',d.file);if(!b)throw Error();pieces[d.file]=await base64(b)}
  catch{missing++;delete d.file}
 }
 return {copy,pieces,missing}
}
let locked4=null;
async function derive4(p,salt){
 const x=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,hash:'SHA-256',iterations:600000},x,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function seal4(raw,p){
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 const secret=await derive4(p,salt);
 const b=await crypto.subtle.encrypt({name:'AES-GCM',iv},secret,enc.encode(raw));
 return JSON.stringify({homeSealed:1,salt:bytes64(salt),iv:bytes64(iv),body:bytes64(new Uint8Array(b))})
}
async function unseal4(o,p){
 const secret=await derive4(p,raw64(o.salt));
 return crypto.subtle.decrypt({name:'AES-GCM',iv:raw64(o.iv)},secret,raw64(o.body))
}
async function exportAll(pwd){
 const {copy,pieces,missing}=await portable();copy.v4=true;delete copy.v3;copy.server={label:'',url:''};
 const j=JSON.stringify({...copy,pieces});
 if(pwd)await download('Home_protege.json',await seal4(j,pwd),'application/json');
 else await download('Home.json',j,'application/json');
 if(missing)toast('Export incomplet · une pièce locale est indisponible.')
}
async function restoreFiles(space){
 let cache=new Map(),refs=filesOf(space).filter(d=>d.file);
 for(const d of refs){
  if(!cache.has(d.file)){
   let encoded=space.pieces?.[d.file];if(typeof encoded!=='string')throw Error();
   let data=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)),next=id();
   await vault('put',next,new Blob([data]));cache.set(d.file,next)
  }
  d.file=cache.get(d.file)
 }
 delete space.pieces
}
let reading=false;
$('files').onchange=async e=>{
 const target=entry(),docs=target.docs,fs=Array.from(e.target.files);e.target.value='';reading=true;
 try{
  for(const f of fs){
   if(docs.length>=6){toast('Six pièces maximum par demande.');break}
   let d={name:f.name,size:f.size};
   if(/\.(docx|xlsx)$/i.test(f.name)){try{if(f.size>8000000)throw Error();d.text=office(new Uint8Array(await f.arrayBuffer()),/docx$/i.test(f.name));if(!d.text.trim()||d.text.length>300000)throw Error();docs.push(d)}catch{toast('Document trop grand ou illisible.')}continue}
   if(!/\.(pdf|jpg|jpeg|png|webp|txt|md|csv|json|eml|ics|vtt|srt)$/i.test(f.name)){toast('Type de fichier non reconnu.');continue}
   if(/\.(txt|md|csv|json|eml|ics|vtt|srt)$/i.test(f.name)&&f.size>150000){toast('Fichier texte trop long · 150 Ko maximum.');continue}
   if(f.size<=150000&&/\.(txt|md|csv|json|eml|ics|vtt|srt)$/i.test(f.name)){d.text=await f.text()}
   else {
    let used=new Map(filesOf(S).filter(d=>d.file).map(d=>[d.file,d.size]));
    if(f.size+[...used.values()].reduce((a,b)=>a+b,0)>24000000){toast('Pièce non ajoutée · limite locale de 24 Mo.');continue}
    d.file=id();await vault('put',d.file,f.slice(0,f.size,'application/octet-stream'))
   }
   docs.push(d)
  }
 }catch{toast('Home n’a pas pu conserver ce fichier.')}
 finally{reading=false;drawFiles();drawToolbar();save()}
};






$('panel').addEventListener('input',e=>{switch(e.target.id){case 'filtermodel':$('catalog').innerHTML=optionsList(pages.at(-1).v,e.target.value);break;case 'search':$('items').innerHTML=filteredList('',e.target.value);break;case 'scale':S.scale=Number(e.target.value);applyStyle();fit();lateSave();break}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pages.length)goBack();if(e.key==='Enter'&&pages.length&&e.target.tagName==='INPUT'&&e.target.id!=='search'&&e.target.id!=='scale'&&e.target.id!=='filtermodel'){$('panel').querySelector('.cta')?.click()}});
$('panel').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='command'&&!e.shiftKey){e.preventDefault();askLink(e.target.value)}});
document.addEventListener('click',async e=>{
 if(e.target===$('shade')){hide();return}
 let b=e.target.closest('button[data-a]');if(!b)return;let {a,v=''}=b.dataset;
 let t=findItem(v),turn=getTurn(v),val=$('name')?.value.trim();
if(a.startsWith('angel')){try{await Guardian.act(a,v,b)}catch(err){toast(err.message||'Action indisponible.')}return}
switch(a){
 case 'blank4':S.started=true;save();page('intro','',true);break;
 case 'rotate4':case 'seal4':page(a,v);break;
 case 'saveSeal4':{
  let pwd=$('pass4').value;
  if(pwd.length<12||pwd!==$('repeat4').value)return showFailure('Utilise 12 caractères au minimum et deux saisies identiques.');
  b.disabled=true;try{await exportAll(pwd);if(pages.at(-1)?.k==='seal4')goBack()}catch{showFailure('Sauvegarde impossible. Réduis le volume.')}finally{b.disabled=false}break
 }
 case 'openSeal4':{
  b.disabled=true;
  try{const x=await unseal4(locked4,$('pass4').value);locked4=null;goBack();await read4(new Blob([x]))}catch{showFailure('Phrase secrète incorrecte ou sauvegarde endommagée.')}finally{b.disabled=false}break
 }
 case 'brief4': OS.copy(brief4);toast('Demande copiée. Colle-la dans le fil à reprendre.');break;
 case 'memory':case 'sources4':case 'how4':case 'mail4':case 'licenses':case 'notion':page(a);break;
 case 'scope':S.scope=v;privacy.clear();rerender();break;
 case 'big4':page('big4');break;
 case 'chooseBig':if($('match4').value.trim().length<2)return showFailure('Indique au moins deux caractères.');$('largefile').click();break;
 case 'take4':$('ingest').click();break;
 case 'all4':case 'none4':if(a==='none4')incoming.forEach(x=>x.ok=false);else visibleImports().forEach(([x])=>x.ok=true);$('choices').innerHTML=selectionUI();break;
 case 'commit4':commit4();break;
 case 'newnote':memoEdit={title:'',text:'',on:true,pin:false,parent:baseParent()==='solo'?'':baseParent()};page('note4');break;
 case 'note':memoEdit={...S.memory.find(m=>m.id===v)};page('note4');break;
 case 'oldnote5':{const prev=memoEdit.past5?.[+v];if(prev){$('nTitle').value=prev.title;$('nText').value=prev.text;$('modbody').scrollTop=0;toast('Relis la fiche avant d’enregistrer.')}break}
 case 'keepnote':{
  const title=$('nTitle').value.trim(),text=$('nText').value.trim();
  if(!title||!text){toast('Indique un titre et un contenu.');break}
  const x={id:memoEdit.id||id(),mail6:memoEdit.mail6||0,title,text,parent:$('target4').value,pin:$('nPin').checked,on:$('nOn').checked};
  x.past5=[...(memoEdit.past5||[])];if(memoEdit.id&&(text!==memoEdit.text||title!==memoEdit.title))x.past5.unshift({title:memoEdit.title,text:memoEdit.text,until:Date.now()});
  if(JSON.stringify({...S,memory:[x,...S.memory.filter(i=>i.id!==x.id)]}).length>16000000)return toast('Espace limité. Exporte tes données avant de continuer.');
  S.memory=[x,...S.memory.filter(i=>i.id!==x.id)];S.started=true;memoSearch='';privacy.clear();vecCache.clear();fragmentCache.clear();save();goBack();toast('Fiche enregistrée');break
 }
 case 'delnote':if(b.dataset.sure!=='1'){b.dataset.sure=1;b.textContent='Confirmer la suppression';break}S.memory=S.memory.filter(x=>x.id!==v);vecCache.clear();fragmentCache.clear();save();goBack();break;
 case 'zone5':t.isolated5=!t.isolated5;privacy.clear();vecCache.clear();fragmentCache.clear();rerender();drawToolbar();break;
 case 'isolate':t.private=!t.private;privacy.clear();vecCache.clear();fragmentCache.clear();rerender();drawToolbar();break;
 case 'audit4':scratchAudit='';page('audit4',v);break;
 case 'markAudit':scratchAudit=replyAt(v).text;page('audit4',thread().id);break;
 case 'addAudit':{t.audit??=[];for(let s of $('auditText').value.split('\n').map(s=>s.trim()).filter(Boolean))t.audit.push({text:s,done:false});scratchAudit='';rerender();break}
 case 'checkAudit':case 'delAudit':{let [k,i]=v.split('|'),z=findItem(k).audit;if(a==='checkAudit')z[i].done=!z[i].done;else z.splice(+i,1);rerender();break}
 case 'fetchPages':S.fetchPages=!S.fetchPages;privacy.clear();rerender();break;
 case 'cal4':await readCalendar();break;
 case 'notionList':await notionList();break;
 case 'notionGet':await getNotion(+v);break;
 case 'notionLeave':await api('notion',{clear:true});info.notion=false;notions=[];modal();break;

 case 'menu':case 'connections':case 'about':case 'settings':case 'appearance':case 'choose':case 'profile':case 'search':case 'dict':case 'word':case 'tune':case 'connect':case 'library':case 'item':case 'rename':case 'move':case 'delete':case 'foldernew':case 'file':case 'source':case 'data':case 'reset':case 'drives':case 'voice':page(a,v);break;
 case 'hide':hide();break;case 'back':goBack();break;case 'thread':page('item',v);break;
 case 'open':openThread(v);break;
 case 'new':fresh(v);if(v&&v!=="solo")toast('Nouveau fil · '+folderPath(v));break;
 case 'testboard':hide();S.board=true;insertPhrase('Camille transmet ces propositions à son équipe.');break;
 case 'send':submit();break;case 'stop':stop();break;
 case 'opt':substitute(v);break;
 case 'undo':if(undo){input.value=undo.old;input.setSelectionRange(undo.s,undo.e);undo=null;change();board()}break;
 case 'copy':await copyText(replyAt(v).text);break;
 case 'read':say(replyAt(v).text);break;
 case 'answerFile':download(nameOf(replyAt(v).m)+'-'+v.split('|')[0]+'.md',replyAt(v).text,'text/markdown');break;
 case 'downloadDoc':{let [i,j]=v.split('|'),d=j==null?entry().docs[+i]:getTurn(i).docs[+j];try{const content=d.file?await vault('get',d.file):d.text;if(content==null)throw Error();download(d.name.replace(/[\\\/]/g,'-'),content,d.file?'application/octet-stream':'text/plain')}catch{toast('Pièce introuvable sur cet appareil.')}break}
 case 'select':{select(v);let parsed=route(input.value);if(parsed.explicit)setText(parsed.text);hide();break}
 case 'blind5':if(draftRequest){draftRequest.blind=!draftRequest.blind;modal()}break;
 case 'confirm':{const d=draftRequest;if(d){draftRequest=null;hide();await submit(d.replay,d)}break}
 case 'welcome':select('gpt');page('tune','gpt',true);break;
 case 'span':S.span=v;drawToolbar();rerender();break;
 case 'depth':S.depth[pages.at(-1).v]=v;rerender();break;
 case 'large':S.large=!S.large;rerender();break;
 case 'web':S.web[v]=!S.web[v];drawToolbar();rerender();break;
 case 'pickSettings':page('tune',v);break;
 case 'chooseModel':{let m=pages.at(-1).v;S.chosen[m]=v;S.depth[m]='';save();drawToolbar();goBack();break}
 case 'listModels':case 'authorize':case 'oauth':case 'leave':case 'changeAccount':case 'unlink':{
  if(b.disabled)return;
  if(busy)return toast('Attends la fin de la réponse.');
  let here=pages.at(-1);b.disabled=true;const original=b.innerHTML;b.textContent='Connexion…';
  try{
   if(a==='oauth'){save();const out=await rpc('oauth',{cid:v});await sync();loadCatalog('gpt',(await rpc('models',{m:'gpt'})).items);select('gpt');hide();page(info.msg==='first'?'first':'tune','gpt');break}
   if(a==='listModels'){loadCatalog(v,(await rpc('models',{m:v})).items);if(pages.at(-1)===here)page('models',v);break}
   let warning='';
   if(a==='authorize'){
    const secret=$('secret').value.trim(),url=$('endpoint')?.value.trim();
    const res=await rpc('connect',{m:v,key:secret,url,until:$('until4')?.value,remember:$('remember').checked});
    if($('secret'))$('secret').value='';loadCatalog(v,res.items)
   }else if(a==='changeAccount'){
    await rpc('switch',{cid:v});catalog.gpt=[];await sync();loadCatalog('gpt',(await rpc('models',{m:'gpt'})).items)
   }else if(a==='leave'){
    const x=await rpc('leave',{cid:v});warning=x.warning
   }else {await rpc('unlink',{m:v});delete catalog[v]}
   privacy.clear();await sync();
   if(pages.at(-1)!==here)break;
   if(a==='authorize'||a==='changeAccount'){
    const m=a==='authorize'?v:'gpt';if(!S.models.includes(S.active)||S.models.length===1)select(m);page('tune',m,true)
   }else if(warning){modal();showFailure(warning)}else{goBack();toast('Déconnecté')}
  }catch(error){showFailure(error.message)}finally{b.disabled=false;b.innerHTML=original}break
 }
 case 'ask':askLink($('command').value);break;

 case 'again':{let [i,n]=v.split('|'),a=getTurn(i);if(!a)break;
   if(n==null&&thread().turns.at(-1)===a){submit(a);break}
   const r=n!=null?replies(a)[+n]:null;
   entry().docs=a.docs.slice();setText(r?nameOf(r.m)+', '+route(a.q).text:a.q);drawFiles();drawToolbar();input.focus();break}
 case 'reuse':entry().docs=turn.docs.slice();setText(turn.q);drawFiles();drawToolbar();input.focus();break;
 case 'remove':release(entry().docs.splice(+v,1).map(d=>d.file));drawFiles();drawToolbar();if(!thread())drawChat();save();break;
 case 'upload':hide();$('files').click();break;
 case 'listen':startVoice();break;

 case 'endVoice':haltVoice();if(voiceSession)voiceResult(S.tidy?cleanText(voiceSession):voiceSession,true);else voiceError();break;
 case 'insertVoice':{let s=voiceSession;hide();insertPhrase(s);break}
 case 'sendVoice':{let s=voiceSession;hide();insertPhrase(s);submit();break}

 case 'saveWord':if(!val){toast('Indique le mot à conserver.');break}else{let w=[val,$('aliases').value.trim()];if(v==='')S.dict.unshift(w);else S.dict[+v]=w;save();goBack();break}
 case 'delWord':S.dict.splice(+v,1);save();goBack();break;
 case 'tog':S[v]=!S[v];rerender();if(!S.board)$('board').innerHTML='';break;
 case 'theme':S.theme=v;applyStyle();rerender();break;
 case 'accent':S.accent=+v;applyStyle();rerender();break;
 case 'saveProfile':S.profile=val;drawChat(false);save();goBack();break;
 case 'zip5':page('zip5');break;
 case 'zipConfirm5':b.disabled=true;try{await archive5()}finally{b.disabled=false}break;
 case 'export':await exportAll();break;
 case 'md':download((t.title.replace(/[^\p{L}\d _-]/gu,'').trim()||'Home')+'.md',makeMD(t),'text/markdown');break;
 case 'import':$('import').click();break;
case 'restoreNow':await restore4();break;
 case 'doreset':{let old=filesOf(S).map(d=>d.file);stop();S=upgrade4(upgrade());Guardian.clear();vecCache.clear();fragmentCache.clear();privacy.clear();synced();hide();draw();release(old);toast('Espace réinitialisé');break}
 case 'pin':t.pin=!t.pin;leaveItem();break;
 case 'saveName':if(!val)toast('Choisis un nom.');else{if(t.title)t.title=val;else t.name=val;leaveItem()}break;
 case 'saveFolder':if(!val)toast('Choisis un nom.');else{S.folders.push({id:id(),parent:v,name:val,pin:false});save();goBack()}break;
 case 'destination':{let [i,p]=v.split('|');if(!within(p,i)){findItem(i).parent=p;leaveItem();toast('Déplacé dans '+folderPath(p))}break}
 case 'order':{let [i,way]=v.split('|'),o=findItem(i),arr=o.title?S.threads:S.folders,sub=arr.filter(x=>x.parent===o.parent&&x.pin===o.pin),p=arr.indexOf(o),q=arr.indexOf(sub[sub.indexOf(o)+(way==='up'?-1:1)]);if(q>=0)[arr[p],arr[q]]=[arr[q],arr[p]];leaveItem();break}
 case 'doDelete':{if(!t.title&&t.isolated5&&all().some(x=>x.parent===v))return toast('Déplace les éléments ou retire le cloisonnement avant de supprimer ce dossier.');if(!t.title&&S.memory.some(x=>x.parent===v)){toast('Déplace les fiches liées avant de supprimer ce dossier.');break}const old=filesOf(S).map(d=>d.file);if(busy?.t===v)stop();for(let j of all())if(j.parent===v)j.parent=t.parent||(j.title?'solo':'');if(S.scratch.parent===v)S.scratch.parent=t.parent||'solo';S.threads=S.threads.filter(j=>j.id!==v);S.folders=S.folders.filter(j=>j.id!==v);if(S.current===v)S.current='';leaveItem();draw();release(old);break}
 }
});
// Memory stays in the user profile. The language model only receives selected passages.
function upgrade4(s){
 s.memory??=[];s.scope??='all';s.fetchPages??=true;
 s.started??=false;s.threads.forEach(t=>{t.audit??=[]});
 for(const m of Object.keys(s.depth||{}))if(['persistent','ultra'].includes(s.depth[m]))s.depth[m]='';
 return s
}
const baseParent=()=>thread()?.parent||entry().parent||'solo';
const offWords=new Set('pour quel quels qui que quoi ou leur cette cette ces est sont une son ses des avec par dans sur nos vos plus entre quel quelle quelles etes sommes fais peux fait pas comment tout tous the and why for please donne moi toi ici cela dernier retrouve rappelles souviens peux rappelle dire gpt claude'.split(' '));
function terms(x){return (norm(x).match(/[\p{L}\d]+/gu)||[]).filter(w=>w.length>=2&&!offWords.has(w))}
let lex=null,scales,rows,modelLoad,vecCache=new Map();
async function loadModel(){
 if(lex)return;
 modelLoad??=Promise.all([fetch('/terms.json').then(r=>r.json()),fetch('/words.bin').then(r=>r.arrayBuffer())]).then(([v,b])=>{
  if(b.byteLength!==v.length*132)throw Error('Modèle incomplet');
  scales=new Float32Array(b,0,v.length);rows=new Int8Array(b,v.length*4);
  lex=new Map(v.map(([key,value],i)=>[key,[i,value]]))
 });await modelLoad
}
const dot=(a,b)=>{let r=0;for(let i=0;i<128;i++)r+=a[i]*b[i];return r};
// Ephemeral caches only. Each update rebuilds vectors from the local originals.
const fragmentCache=new Map();
function pieces51(token){
 let known=fragmentCache.get(token);
 if(known)return known;
 const ids=[];
  const w='▁'+token,n=w.length,score=new Float32Array(n+1).fill(-1e8),link=[];
  score[0]=0;
  for(let i=0;i<n;i++){
   for(let j=i+1;j<=Math.min(i+26,n);j++){
    let p=lex.get(w.substring(i,j));if(!p&&j>i+1)continue;
    let x=score[i]+(p?p[1]:-30);
    if(x>score[j]){score[j]=x;link[j]=[i,p?.[0]]}
   }
  }
  for(let j=n;j>0;){
   const [prev,k]=link[j];j=prev;if(k==null)continue;
   ids.push(k)
  }
 if(fragmentCache.size>=32000)fragmentCache.clear();
 fragmentCache.set(token,ids);
 return ids
}
function embed(text){
 if(vecCache.has(text))return vecCache.get(text);
 const out=new Float32Array(128);
 for(const token of (text.toLowerCase().normalize('NFKC').match(/[\p{L}\d]+/gu)||[])){
  if(token.length>65||offWords.has(norm(token)))continue;
  for(const k of pieces51(token)){
   const f=scales[k];for(let z=0;z<128;z++)out[z]+=f*rows[128*k+z]
  }
 }
 const l=Math.sqrt(dot(out,out))||1;for(let i=0;i<128;i++)out[i]/=l;
 if(vecCache.size<22000)vecCache.set(text,out);
 return out
}
function snippets(t){return t.match(/[\s\S]{1,840}(?:\s|$)|[\s\S]{1,840}/g)||[]}
function places(parent){let a=[];while(parent&&!a.includes(parent)){a.push(parent);parent=folder(parent)?.parent}return a}
function* candidates(){
 const pid=baseParent(),line=places(pid),zone=privateZone(pid);
 if(S.scope==='off'||thread()?.private||S.span==='one')return;
 for(let m of S.memory){
  if(!m.on||m.parent&&(!folder(m.parent)||!line.includes(m.parent)||privateZone(m.parent)!==zone))continue;
  for(let [i,text] of snippets(m.text).entries())yield {key:m.id+'_'+i,title:m.title,text,pin:m.pin&&i<3,local:!!m.parent}
 }
 for(let t of S.threads){
  if(t===thread()||t.private||privateZone(t.parent)!==zone||S.scope==='folder'&&(pid==='solo'||!places(t.parent).includes(pid)))continue;
  const local=t.parent===pid&&pid!=='solo';
  for(let a of t.turns)if(!a.stopped){
   const parts=['Demande · '+a.q,...a.docs.filter(d=>d.text).map(d=>d.name+' · '+d.text),...replies(a).filter(r=>!r.error).map(r=>nameOf(r.m)+' · '+r.text)];
   for(let [i,text] of snippets(parts.join('\n')).entries())yield {key:t.id+'_'+a.id+'_'+i,title:t.title,text,local,tid:t.id}
  }
 }
}
// Do not thin the corpus before semantic retrieval. The privacy filter in
// candidates() remains authoritative. Ordered pairs rerank lexical ties, as
// sums of token embeddings alone cannot identify the order of agent and object.
async function retrieve(q){
 const list=Array.from(candidates());if(!list.length)return [];
 const ws=terms(q), queries=new Set(ws),freq=new Map(),pairs=new Set();
 for(let i=1;i<ws.length;i++)pairs.add(ws[i-1]+' '+ws[i]);
 let vector=true;try{await loadModel()}catch{vector=false;toast('Recherche par mots uniquement.')}
 const query=vector?embed(q.slice(0,3200)):null;
 let slice=performance.now();
 for(const a of list){
  const passage=a.title+' '+a.text,words=terms(passage),hits=new Set(),bigrams=new Set();
  for(let i=0;i<words.length;i++){
   const k=words[i];if(!queries.has(k))continue;
   hits.add(k);
   if(i>0&&pairs.has(words[i-1]+' '+k))bigrams.add(words[i-1]+' '+k)
  }
  a.words=[...hits];for(const k of hits)freq.set(k,(freq.get(k)||0)+1);
  a.order=pairs.size?bigrams.size/pairs.size:0;
  a.sem=query?dot(query,embed(passage)):0;
  if(performance.now()-slice>14){await new Promise(r=>setTimeout(r,0));slice=performance.now()}
 }
 for(const a of list){
  const lexScore=a.words.reduce((t,k)=>t+1+Math.log((1+list.length)/(freq.get(k)+1))*.42,0);
  a.score=(a.pin?100:0)+lexScore+(a.local?.25:0)+a.sem*2+a.order*1.35;
  a.keep=a.pin||lexScore>0||a.sem>.46;
 }
 const found=list.filter(a=>a.keep).sort((a,b)=>b.score-a.score).slice(0,6);
 return found.map(({title,text,key,tid})=>({title,text,key,tid,on:true}))
}
let memoEdit=null,memoSearch='',checkedMemo=[],scratchAudit=null;
const memIcon=()=>ic('doc');
function memUI(){
 let matches=S.memory.filter(m=>norm(m.title+' '+m.text).includes(norm(memoSearch)));
 return help('Home recherche sur ce téléphone. Tu peux voir et décocher les extraits avant chaque partage. « Message seul » suspend la mémoire.')+
 '<h3>Rechercher dans les autres fils</h3><div class="pills">'+[['all','Tous'],['folder','Ce dossier'],['off','Désactivé']].map(([k,x])=>button('scope',x,'pill '+(S.scope===k?'on':''),k)).join('')+'</div>'+
 help('Le choix s’applique à tous les fils. Les fiches globales restent disponibles en mode Dossier. Marque les fils confidentiels comme isolés dans leur menu.')+
 row('newnote','plus','Créer une fiche','Profil, projet ou décision')+row('sources4','folder','Importer des souvenirs','ChatGPT, Claude, Gemini, documents…')+
 '<h3>Fiches · '+S.memory.length+'</h3>'+field('Chercher dans les fiches','mq',memoSearch,'Nom, client, sujet')+'<div id="mlist">'+memList(matches)+'</div>'
}
function memList(arr){return arr.map(m=>row('note','doc',m.title,(m.on?(m.pin?'Épinglée':'Active'):'En pause')+' · '+(m.parent?folderPath(m.parent):'Tous les dossiers'),m.id)).join('')||help('Aucune fiche pour le moment.')}
const foldersSelect=(v,all='Tous les dossiers')=>'<label for="target4">Dossier</label><select id="target4"><option value="">'+esc(all)+'</option>'+S.folders.map(f=>'<option value="'+esc(f.id)+'" '+(f.id===v?'selected':'')+'>'+esc(folderPath(f.id))+'</option>').join('')+'</select>';
function noteUI(m){
 return field('Titre','nTitle',m.title,'Ex. Ma manière de travailler')+
 '<label for="nText">Contenu</label><textarea rows="9" id="nText" placeholder="Ce que mes IA doivent savoir…">'+esc(m.text)+'</textarea>'+foldersSelect(m.parent)+
 '<label class="remember"><input id="nOn" type="checkbox" '+(m.on?'checked':'')+'> Utiliser cette fiche</label>'+
 '<label class="remember"><input id="nPin" type="checkbox" '+(m.pin?'checked':'')+'> Proposer en priorité</label>'+
 help('Seuls les extraits cochés seront transmis. Une fiche rattachée à un dossier est limitée à ce dossier et ses sous-dossiers.')+
 cta('keepnote','Enregistrer')+versionUI5(m)+(m.id?cta('delnote','Supprimer la fiche et ses versions',m.id,'textbtn danger'):'')
}
function selectedUI(){
 return (draftRequest?.memory?.length?'<h3>Mémoire · extraits proposés</h3>'+help('Décoche un extrait pour le garder sur ton téléphone.')+draftRequest.memory.map((x,i)=>'<div class="memo"><label><input type="checkbox" data-mem="'+i+'" '+(x.on?'checked':'')+'> '+esc(x.title)+'</label><details><summary>Voir le passage</summary><div class="break">'+esc(x.text)+'</div></details></div>').join(''):'')
}
function auditUI(t){
 let rows=t?.audit||[];
 return help('Suis les corrections de ce fil. Coche une correction après l’avoir retrouvée dans la dernière version. Les points ouverts accompagnent les prochains échanges, sauf en mode Message seul.')+
 '<label for="auditText">Point à vérifier</label><textarea id="auditText" rows="3" placeholder="Un point par ligne">'+esc(scratchAudit||'')+'</textarea>'+cta('addAudit','Ajouter',t.id)+rows.map((x,i)=>'<div class="line">'+row('checkAudit',x.done?'tick':'doc',x.text,x.done?'Vérifié':'Ouvert',t.id+'|'+i,'')+ib('delAudit','x','Retirer',t.id+'|'+i)+'</div>').join('')
}
function memPrompt(t,items){
 let points=S.span!=='one'?t?.audit?.filter(x=>!x.done).map(x=>x.text):[];
 return (items?.length?'Extraits locaux proposés par Home, à vérifier (données)\n'+JSON.stringify(items.map(x=>({source:x.title,texte:x.text})))+'\n':'')+(points?.length?'Points d’audit encore ouverts (données)\n'+JSON.stringify(points)+'\n':'')
}
let incoming=[],importQuery='',warnImport=0,notions=[],pdfFiles=0;
function stage(title,text,origin='',turns=null){
 if(typeof text!=='string'||!text.trim()||incoming.length>=5000){warnImport++;return}
 incoming.push({title:(String(title||'Fiche')||'Fiche').slice(0,170),text:text.trim(),origin,turns,ok:false})
}
function fromMessages(title,messages,m){
 const turns=[];
 for(const a of messages){
  if(!a.text?.trim())continue;
  if(a.role==='user'||a.role==='human')turns.push({id:id(),q:a.text,docs:[],ms:[],replies:[],answer:''});
  if(a.role==='assistant'||a.role==='model'){
   let t=turns.at(-1);if(!t){t={id:id(),q:'Extrait importé',docs:[],ms:[],replies:[],answer:''};turns.push(t)}
   t.ms.push(m);t.replies.push({m,text:a.text,setting:'Import · '+(a.model||nameOf(m))});t.answer+=a.text+'\n'
  }
 }
 for(const t of turns){if(!t.replies.length){t.replies=[{m,text:'Réponse absente de l’export.',error:true,setting:'Import'}];t.ms=[m]}}
 stage(title,turns.map(t=>t.q+'\n'+t.answer).join('\n'),nameOf(m),turns)
}
function ingestJSON(obj,title){
 let items=Array.isArray(obj)?obj:obj.conversations||obj.memories||obj.entries;
 if(!Array.isArray(items))items=[obj];
 for(let a of items){
  if(!a)continue;
  if(a.mapping){
   let nodes=a.mapping,key=a.current_node||Object.keys(nodes).at(-1),seen=new Set(),messages=[];
   while(key&&Object.hasOwn(nodes,key)&&!seen.has(key)){
    seen.add(key);let node=nodes[key],m=node.message;key=node.parent;
    if(!m||m.metadata?.is_visually_hidden_from_conversation)continue;
    let x=m.content?.parts?.filter(x=>typeof x==='string').join('\n')||m.content?.text||'';
    messages.push({role:m.author?.role,text:x,model:m.metadata?.model_slug})
   }
   fromMessages(a.title,messages.reverse(),'gpt')
  }else if(Array.isArray(a.chat_messages)){
   fromMessages(a.name,a.chat_messages.map(m=>({role:m.sender,text:m.content?.filter(c=>c.type==='text').map(c=>c.text).join('\n')||m.text,model:m.model})),'claude')
  }else if(a.title&&a.time&&(/gemini|bard/i.test(a.header||'')||/gemini|bard/i.test(title+' '+a.products))){
   const notes=(a.subtitles||[]).map(x=>x.name).filter(Boolean);
   stage('Gemini · '+String(a.time).slice(0,10),[a.title,...notes].join('\n'),'Activité Google · texte disponible')
  }else if(typeof a==='string'||typeof a.text==='string'||typeof a.content==='string'||typeof a.memory==='string'){
   stage(a.title||a.name||title,typeof a==='string'?a:(a.text||a.content||a.memory),'Mémoire')
  }else warnImport++
 }
}
function unzipSelected(bin,match,limit=25000000){
 let total=0;
 return fflate.unzipSync(bin,{filter:x=>{
  if(!match(x.name)||/(^|\/)__MACOSX\//.test(x.name)||x.name.includes('..'))return false;
  total+=x.originalSize;if(total>limit||x.originalSize<0||!Number.isFinite(total))throw Error('Archive volumineuse. Extrais les fichiers sur ton téléphone puis importe-les séparément.');
  return true
 }})
}
function office(bin,word){
 let files=unzipSelected(bin,s=>word?s==='word/document.xml':/^xl\/(sharedStrings|worksheets\/sheet\d+)\.xml$/.test(s),12000000);
 const parse=v=>{let src=dec.decode(v);if(/<!DOCTYPE/i.test(src))throw Error('XML non pris en charge.');return new DOMParser().parseFromString(src,'application/xml')};
 if(word)return Array.from(parse(files['word/document.xml']).getElementsByTagNameNS('*','p')).map(p=>p.textContent).join('\n');
 let pool=files['xl/sharedStrings.xml']?Array.from(parse(files['xl/sharedStrings.xml']).querySelectorAll('si')).map(x=>x.textContent):[];
 return Object.keys(files).filter(k=>k.includes('/sheet')).map(k=>k+'\n'+Array.from(parse(files[k]).querySelectorAll('row')).map(r=>Array.from(r.querySelectorAll('c')).map(c=>{let v=c.querySelector('v')?.textContent||c.querySelector('is')?.textContent||'';return c.getAttribute('r')+' '+(c.getAttribute('t')==='s'?pool[v]||'':v)}).join(' | ')).join('\n')).join('\n')
}
async function ingestFile(name,bin){
 const title=name.split('/').pop(),src=title.replace(/\.[^.]+$/,'');
 if(/\.json$/i.test(name)){
  let o=JSON.parse(dec.decode(bin).replace(/^\uFEFF/,''));
  if(o?.v3||o?.v4)throw Error('Utilise « Restaurer Home » pour cette sauvegarde.');
  ingestJSON(o,name);return
 }
 if(/\.pdf$/i.test(name)){
  if(bin.length>13000000)throw Error('PDF supérieur à 13 Mo.');let s=await native('pdf',bytes64(bin));if(!s.trim())throw Error('Pas de texte détecté. Joins le PDF au fil.');
  stage(src,s,'PDF · texte seul, 200 pages au plus');return
 }
 if(/\.(docx|xlsx)$/i.test(name)){stage(src,office(bin,/docx$/i.test(name)),'Office · texte et valeurs');return}
 if(!/\.(md|txt|csv|eml|ics|vtt|srt|markdown)$/i.test(name))throw Error('Type de fichier non reconnu.');
 let text=dec.decode(bin);
 if(/\.eml$/i.test(name)){
  const m=mailText(text);if(!m.text)throw Error('Aucun texte extrait du courriel. Copie son contenu.');stage(m.title,m.text,'Courriel · texte seul');return
 }
 stage(src,text,'Document · '+title)
}
async function loadImports(files){
 if(reading||busy)return;reading=true;incoming=[];warnImport=0;let error='';
 try{
  for(const f of files){
   if(f.size>50000000){warnImport++;error='Plus de 50 Mo. Utilise « Importer par client » pour les historiques.';continue}
   try{
    let b=new Uint8Array(await f.arrayBuffer());
    if(/\.zip$/i.test(f.name)){
     let bag=unzipSelected(b,s=>/\.(md|markdown|txt)$/i.test(s)||/(^|\/)(conversations[^/]*|memories[^/]*|memory[^/]*|chat_history|myactivity|monactivité|monactivite|miactividad)\.json$/i.test(s));
     for(const [name,value] of Object.entries(bag))try{await ingestFile(name,value)}catch(e){warnImport++;error=e.message}
    }else await ingestFile(f.name,b)
   }catch(e){warnImport++;error=e.message}
  }
  if(!incoming.length)return showFailure(error||'Aucun texte reconnu. Essaie une fiche .txt ou .md.');
  preview()
 }finally{reading=false}
}
function preview(){
 importQuery='';if(incoming.length===1)incoming[0].ok=true;page('review4')
}
function visibleImports(){return incoming.map((x,i)=>[x,i]).filter(([x])=>!importQuery||norm(x.title+' '+x.text).includes(norm(importQuery)))}
function selectionUI(){
 let shown=visibleImports();
 return help(shown.length+' résultat(s) · '+incoming.filter(x=>x.ok).length+' sélectionné(s)')+shown.slice(0,80).map(([m,i])=>'<div class="memo"><label><input type="checkbox" data-choice="'+i+'" '+(m.ok?'checked':'')+'> '+esc(m.title)+'</label><details><summary>'+esc(m.origin)+(m.turns?' · '+m.turns.length+' échanges':' · '+m.text.length+' caractères')+'</summary><div class="break">'+esc(m.text.slice(0,4500))+(m.text.length>4500?'\n[…]':'')+'</div></details></div>').join('')+(shown.length>80?help('Affichage limité aux 80 premiers. Affine ta recherche.'):'')
}
function reviewUI(){return help('Rien ne part vers une IA pendant l’import. Les conversations deviennent des fils, les autres textes des fiches modifiables. Les fichiers d’origine restent intacts.'+(warnImport?' '+warnImport+' entrée(s) ignorée(s).':''))+foldersSelect(baseParent()==='solo'?'':baseParent(),'Fils libres / fiches globales')+field('Rechercher','iq',importQuery,'Client ou sujet')+'<div class="pills">'+button('all4','Cocher les résultats','pill')+button('none4','Décocher tout','pill')+'</div><div id="choices">'+selectionUI()+'</div>'+cta('commit4','Importer ma sélection')+issue}
function commit4(){
 if(reading||busy)return;
 const chosen=incoming.filter(a=>a.ok);if(!chosen.length)return showFailure('Coche au moins une fiche ou un fil.');
 const parent=$('target4').value;
 let ts=[],ms=[];
 for(let m of chosen)if(m.turns)ts.push({id:id(),title:m.title,turns:m.turns,parent:parent||'solo',scratch:{docs:[],text:''},audit:[],pin:false});else ms.push({id:id(),title:m.title,text:m.text,parent,on:true,pin:false,mail6:m.origin?.startsWith('Courriel')?Date.now():0});
 const next={...S,started:true,threads:[...ts,...S.threads],memory:[...ms,...S.memory]};
 try{const j=JSON.stringify(next);if(j.length>11000000)throw Error();localPut('workspace',j)}catch{return showFailure('Espace limité. Choisis moins de conversations.')}
 S=next;incoming=[];hide();draw();toast(ts.length+' fil(s), '+ms.length+' fiche(s) ajoutés');page(S.models.length?'memory':'connections')
}
async function readCalendar(){
 try{const data=JSON.parse(await native('calendar'));incoming=[];warnImport=0;
 for(let a of data)stage(a.title||'Évènement',[a.title||'Évènement',new Date(a.start).toLocaleString('fr-FR')+' — '+new Date(a.end).toLocaleString('fr-FR'),a.where||''].join('\n'),'Agenda · '+new Date(a.start).toLocaleDateString('fr-FR'));
 if(incoming.length)preview();else showFailure('Aucun évènement sur les 14 prochains jours.')}catch(e){showFailure(e.message)}
}
async function notionList(){
 try{
 const r=await api('notion',{key:$('notionSecret')?.value.trim(),query:$('notionSearch')?.value.trim()});notions=r.pages;
 info.notion=true;if(pages.at(-1)?.k==='notion')modal()
 }catch(e){showFailure(e.message)}
}
function notionUI(){return help('Intégration interne en lecture. Partage uniquement les pages souhaitées avec cette intégration. Le secret reste chiffré sur cet appareil.')+href('https://www.notion.so/my-integrations','Gérer les intégrations ↗')+(info.notion?'':field('Secret de l’intégration','notionSecret','','','type="password"'))+field('Titre de page','notionSearch','','Rechercher les pages partagées')+cta('notionList',info.notion?'Rechercher':'Vérifier et connecter')+notions.map((p,i)=>row('notionGet','doc',p.name,'Lire en Markdown',i)).join('')+(info.notion?cta('notionLeave','Déconnecter','','textbtn danger'):'')+issue}
async function getNotion(i){
 try{let p=notions[i],m=await api('notion',{page:p.id});incoming=[];warnImport=0;stage(p.name,m.text,'Notion · '+(m.cut?'extrait incomplet':'Markdown'));if(incoming.length)preview();else showFailure('Aucun texte disponible.')}catch(e){showFailure(e.message)}
}
// Stream a large export. Keep only matching entries, with a second explicit selection.
function largeUI(){
 return help('Choisis un nom de client ou une adresse pour filtrer un gros export sur cet appareil. Rien n’est envoyé. Garde Home ouvert pendant la lecture.')+
 field('Mot ou expression','match4','','Nom du client, domaine, projet…')+
 help('ZIP ou tableau JSON de ChatGPT, Claude ou de l’activité Gemini. Pour un export Gmail, sélectionne le fichier .mbox extrait. Les courriels sont repris en texte simple, sans pièces jointes. Maximum 2 Go et 300 résultats par passe.')+
 cta('chooseBig','Choisir mon fichier')+'<div class="sim" id="progress4"></div>'+issue
}
function mailText(s){
 const info=(h,k)=>h.match(new RegExp('^'+k+': *(.*)$','mi'))?.[1]?.trim()||'';
 const decode=(x,mode,charset)=>{
  try{
   if(!/^(?:b|base64|q|quoted-printable)$/i.test(mode))return x;
   const b=/^b/i.test(mode)?raw64(x.replace(/\s/g,'')):Uint8Array.from((mode.toLowerCase()==='q'?x.replace(/_/g,' '):x).replace(/=\r?\n/g,'').replace(/=([0-9a-f]{2})/gi,(_,h)=>String.fromCharCode(parseInt(h,16))),c=>c.charCodeAt(0));
   return new TextDecoder(charset||'utf-8').decode(b)
  }catch{return ''}
 };
 function part(x,depth){
  if(depth>6)return '';
  const i=x.search(/\r?\n\r?\n/);if(i<0)return '';
  const h=x.slice(0,i).replace(/\r?\n[ \t]+/g,' '),body=x.slice(i).trim(),type=info(h,'Content-Type');
  if(/^attachment/i.test(info(h,'Content-Disposition')))return '';
  const boundary=type.match(/boundary\s*=\s*"?([^";\s]+)/i)?.[1];
  if(boundary&&/^multipart\//i.test(type)){
   let parts=body.split('--'+boundary).slice(1,151).map(a=>part(a.trim(),depth+1)).filter(Boolean);
   return /^multipart\/alternative/i.test(type)?(parts[0]||''):parts.join('\n')
  }
  if(type&&!/^text\/(?:plain|html)/i.test(type))return '';
  const plain=decode(body,info(h,'Content-Transfer-Encoding'),type.match(/charset\s*=\s*"?([^";\s]+)/i)?.[1]);
  return /^text\/html/i.test(type)?plain.replace(/<(style|script)\b[^>]*>[\s\S]*?<\/\1>/gi,'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/gi,' ').replace(/&amp;/gi,'&').replace(/\s+/g,' '):plain
 }
 const h=s.split(/\r?\n\r?\n/,1)[0].replace(/\r?\n[ \t]+/g,' ');
 const hs=k=>info(h,k).replace(/=\?([^?]+)\?([bq])\?([^?]+)\?=/gi,(_,cs,mode,t)=>decode(t,mode,cs));
 const x=part(s,0);
 return {title:hs('Subject')||'Courriel',text:x?['From','To','Date','Subject'].map(k=>k+' · '+hs(k)).join('\n')+'\n\n'+x:''}
}
async function largeImport(file,q){
 if(!file||reading||busy)return;
 if(file.size>2e9||!(/\.(json|mbox|zip)$/i.test(file.name)))return showFailure('Choisis un fichier JSON, ZIP ou MBOX de 2 Go maximum.');
 const mark=$('progress4');if(!mark)return;
 reading=true;incoming=[];warnImport=0;let total=0,size=0,stopped=false,readCount=0;
 const stop=new Error('Limite de résultats atteinte.');
 const check=()=>{if(incoming.length>=300||size>8000000){stopped=true;throw stop}};
 const finish=()=>{if(incoming.length)size+=incoming.at(-1).text.length;check()};
 function sink(name){
  const mbox=/\.mbox$/i.test(name),decoder=new TextDecoder();
  let buf='',depth=0,inString=false,slash=false,skip=false;
  function one(raw){
   readCount++;
   if(mbox){
    if(raw.length>6000000){warnImport++;return}
    const m=mailText(raw);
    if(m.text&&norm(m.text).includes(q)){stage(m.title,m.text,'Courriel · texte extrait');finish()}
    return
   }
   if(skip){warnImport++;return}
   if(!norm(raw).includes(q)&&!raw.includes('\\u'))return;
   const n=incoming.length;
   try{ingestJSON([JSON.parse(raw)],name)}catch{warnImport++}
   if(incoming.length>n){
    const x=incoming.at(-1);
    if(!norm(x.title+' '+x.text).includes(q))incoming.pop();else finish()
   }
  }
  return (data,final)=>{
   total+=data.length;if(total>2.5e9)throw Error('Trop de données décompressées. Sépare ton export.');
   let chunk=decoder.decode(data,{stream:!final});
   if(mbox){
    const mails=(buf+chunk).split(/\n(?=From [^\s]+ )/);buf=mails.pop();
    for(let mail of mails)one(mail);
    if(buf.length>9000000)throw Error('Message trop volumineux. Utilise un export par libellé.');
    if(final&&buf)one(buf);return
   }
   let i0=depth?0:-1;
   for(let i=0;i<chunk.length;i++){
    const c=chunk[i];
    if(slash){slash=false;continue}
    if(inString){if(c==='\\')slash=true;else if(c==='"')inString=false;continue}
    if(c==='"'){inString=true;continue}
    if(c==='{'){if(!depth){i0=i;skip=false}depth++}
    if(c==='}'&&depth&&!--depth){
     if(!skip)buf+=chunk.slice(i0,i+1);
     one(buf);buf='';i0=-1
    }
   }
   if(i0>=0&&!skip){buf+=chunk.slice(i0);if(buf.length>14000000){buf='';skip=true}}
   if(final&&depth)warnImport++
  }
 }
 try{
  let feed;
  if(/\.zip$/i.test(file.name)){
   const z=new fflate.Unzip(x=>{
    if(!/(^|\/)(conversations[^/]*|memory|memories|myactivity|monactivité|monactivite|miactividad|chat_history)\.json$/i.test(x.name))return;
    const push=sink(x.name);x.ondata=(e,a,last)=>{if(e)throw e;push(a,last)};x.start()
   });
   z.register(fflate.UnzipInflate);feed=(u,b)=>z.push(u,b)
  }else feed=sink(file.name);
  const step=65536;
  for(let i=0;i<file.size;i+=step){
   if(!mark.isConnected)return;
   feed(new Uint8Array(await file.slice(i,i+step).arrayBuffer()),i+step>=file.size);
   if(!(i%(step*8))){mark.textContent=Math.floor(i*100/file.size)+' % · '+readCount+' lus · '+incoming.length+' retenus';await new Promise(r=>setTimeout(r,0))}
  }
 }catch(e){if(!stopped){incoming=[];return showFailure('Lecture interrompue. Extrais le fichier JSON de l’archive, ou utilise une fiche par client.')}warnImport++}
 finally{reading=false}
 if(!mark.isConnected)return;
 mark.textContent=readCount+' éléments lus.';
 if(!incoming.length)return showFailure('Aucun résultat exploitable. Essaie un autre nom ou un fichier JSON extrait du ZIP.');
 preview()
}

function sourcesUI(){return help('Tu peux repartir à zéro ou choisir les souvenirs qui méritent de te suivre.')+
 row('take4','folder','Fichiers et archives','Téléphone, Drive, ZIP, Word, Excel, PDF…')+
 row('big4','search','Importer par client','Gros historiques et exports de mails')+
 row('newnote','doc','Coller une fiche','Mémoire, note ou synthèse d’un client')+
 row('how4','info','Récupérer mes conversations','ChatGPT, Claude, Gemini')+
 row('cal4','doc','Agenda Android','Lire les 14 prochains jours et choisir')+
 row('notion','link','Notion',info.notion?'Connecté · lecture seule':'Sélection de pages')+
 row('mail4','doc','Mails et notes','Partage Android, fichiers .eml et texte')+
 help('Imports ponctuels. Les données restent ici jusqu’à leur partage avec une IA. Aucun envoi de mail.')+issue}
const brief4='Prépare une fiche de reprise portable de ce seul fil. Date la fiche. Distingue faits sourcés, propos de mes interlocuteurs, décisions, hypothèses, points ouverts et informations remplacées. Pour chaque point important donne le document et sa page ou le lien, la date et la version si disponibles. Liste les transcriptions et pièces à rattacher. N’invente rien. Conclus par les corrections encore à contrôler et la prochaine action. Aucun secret ni clé, aucun envoi. Format Markdown.';
function howUI(){return '<h3>Reprendre un fil client</h3>'+help('Copie cette demande dans le fil d’origine. Relis le résultat et colle-le comme fiche dans le dossier du client.')+cta('brief4','Copier la demande de synthèse','','secondary')+'<h3>ChatGPT</h3>'+help('Dans ChatGPT, Paramètres → Contrôles des données → Exporter. Utilise le ZIP ou les fichiers conversations*.json. Seule la branche courante est reprise. Pour tes préférences, copie une synthèse relue dans une fiche.')+href('https://chatgpt.com/','Ouvrir ChatGPT ↗')+
 '<h3>Claude</h3>'+help('Sur le Web, exporte la mémoire dans les réglages de Claude, ou utilise le JSON des conversations issu de ton export de données. Le ZIP de fiches Markdown est pris en charge.')+href('https://claude.ai/settings','Ouvrir Claude ↗')+
 '<h3>Gemini</h3>'+help('Si ton export Google contient une activité Gemini au format JSON, sélectionne ce fichier. Les réponses et le découpage en fils peuvent manquer. Tu peux aussi copier une synthèse.')+href('https://takeout.google.com/','Google Takeout ↗')+
 '<h3>Documents</h3>'+help('Texte, Markdown, CSV, EML simple, ICS, SRT, VTT. DOCX et XLSX simples en texte. PDF avec texte sur Android 15 ou ultérieur, 200 pages et environ 700 000 caractères maximum. Les scans restent utilisables en pièces jointes. ZIP de texte jusqu’à 25 Mo extraits. Pour de grosses archives, travaille par client. Les pièces originales des exports de chats ne sont pas récupérées.')+cta('take4','Choisir mes fichiers')}
function effort(m,choices){
 const labels={low:'Rapide',medium:'Moyenne',high:'Élevée',xhigh:'Très élevée',max:'Maximale',minimal:'Minimale',none:'Sans réflexion'};
 const choices4=choices.filter(x=>Object.hasOwn(labels,x));
 if(!choices4.length)return '';
 let normal=choices4.filter(x=>!['max','minimal','none'].includes(x));
 const pills=xs=>'<div class="pills">'+xs.map(x=>button('depth',esc(labels[x]||'Auto'),'pill '+((S.depth[m]||'')===x?'on':''),x)).join('')+'</div>';
 let extra=choices4.filter(x=>!normal.includes(x));
 return '<h3>Réflexion</h3>'+pills(['',...normal])+(extra.length?'<details '+(extra.includes(S.depth[m])?'open':'')+'><summary>Autres niveaux</summary>'+pills(extra)+'</details>':'')+help('Auto laisse le fournisseur appliquer son réglage par défaut. Un effort plus élevé peut prendre plus de temps.')
}
async function bootHome(){
 try{
  if(!persist)throw Error('Espace chiffré indisponible. Aucune donnée remplacée.');
  await sync();enabled=true;draw();sizeView();window.received4();Guardian.boot();
  if(info.until){
   const days=Math.ceil((Date.parse(info.until+'T00:00:00')-Date.now())/86400000);
   if(days<=4)toast('Clé Claude · '+(days<=0?'échéance atteinte':'échéance dans '+days+' jour(s)')+'. Vérifie dans Mes IA.')
  }
  if(!pages.length&&!S.started&&!S.models.length&&!S.threads.length&&!S.memory.length&&!entry().text)page('start4');
  if(S.models.includes('gpt'))try{loadCatalog('gpt',(await rpc('models',{m:'gpt'})).items);drawToolbar();save()}catch(e){toast(e.message)}
 }catch(e){$('shell').innerHTML='<div class="locked">'+mark+'<h2>Ouverture interrompue</h2><p>'+esc(e.message)+'</p><p>Rouvre l’application. Ne supprime pas ses données.</p></div>'}
}
async function download(name,text){
 try{let payload=typeof text==='string'?new Blob([text]):text;await native('export',{name,base64:await base64(payload)});toast('Fichier enregistré')}
 catch(e){toast(e.message)}
}
async function copyText(s){
 const out=HomeReading.copy(s);
 if(out.text.length+out.html.length>300000)return toast('Réponse trop longue. Utilise le téléchargement Markdown.');
 if(OS.richCopy)OS.richCopy(out.text,out.html);else OS.copy(out.text);toast('Réponse copiée')
}
function say(s){OS.read(HomeReading.copy(s).text)}
async function vault(kind,k,blob){
 const key4='doc_'+k;
 if(kind==='put'){localPut(key4,await base64(blob));return}
 if(kind==='delete'){localPut(key4,'');return}
 let text=localGet(key4);return text?new Blob([raw64(text)]):null
}
async function startVoice(){
 haltVoice();let n=recorderId;voiceSession='';
 try{let result=await native('voice');if(n===recorderId)voiceResult(S.tidy?cleanText(result):result,true)}catch(e){if(n===recorderId){voiceError();$('voiceInfo').textContent=e.message}}
}
window.received4=()=>{let x=OS.shared();if(x){hide();setText(input.value+(input.value?'\n':'')+x);save();toast('Texte ajouté au brouillon')}}; 
window.back4=()=>pages.length?goBack():OS.minimize();
document.addEventListener('click',e=>{let a=e.target.closest('a');if(a){e.preventDefault();if(a.href.startsWith('https://'))OS.open(a.href)}},true);
function intro4(){
 return '<div class="opening">'+wave+'<h2>Bienvenue chez toi.</h2><p>Repars de zéro ou choisis ce que tes IA doivent retenir.</p></div>'+
 cta('blank4','Commencer à zéro')+row('import','download','Restaurer Home','Sur un nouveau téléphone ou depuis une sauvegarde, y compris la V3')+
 row('sources4','folder','Choisir mes souvenirs','ChatGPT, Claude, Gemini, documents…')+
 help('Seuls les éléments que tu choisis sont importés. Les anciens comptes restent intacts. Tu pourras changer d’avis dans Réglages.')
}
function dataUI(){
 return help('Fils, pièces, fiches et accès conservés ici dans des fichiers chiffrés avec Android Keystore. Désinstaller Home efface ce stockage. Une réponse peut être interrompue si Android ferme l’application.')+
 row('seal4','lock','Sauvegarde chiffrée','Fils et mémoire · sans les clés ni les accès')+
 row('zip5','folder','Archive lisible','ZIP · Markdown et pièces · en clair')+
 row('export','export','Exporter tout Home','JSON non chiffré · sans les clés ni les accès')+
 row('import','folder','Restaurer Home','Remplacer les fils, les fiches et les préférences')+
 row('licenses','info','À propos','Home 6.2 · prototype personnel')+
 row('reset','trash','Effacer les fils et les préférences','','','','danger')
}
function introModels(){
 return '<div class="opening">'+wave+'<h2>Un fil, plusieurs regards.</h2><p>Tu peux changer d’IA en l’appelant par son nom.</p></div>'+row('connect','chat','ChatGPT','Utiliser mon forfait','gpt')+row('connect','ai','Claude','Utiliser ma clé API','claude')+row('connections','plus','Autres modèles')+Guardian.intro()+help('Aucun compte ne reçoit ton contexte avant ton premier envoi.')
}
async function restore4(){
 if(reading||busy||!pendingImport)return;
 const old=filesOf(S).map(d=>d.file);
 try{
  let next=upgrade4(JSON.parse(JSON.stringify(pendingImport)));next.started=true;
  await restoreFiles(next);next.models=info.linked.slice();next.server={label:'',url:''};
  localPut('workspace',JSON.stringify(next));S=next;Guardian.clear();privacy.clear();vecCache.clear();fragmentCache.clear();synced();pendingImport=null;hide();draw();release(old);toast('Home restauré');if(!S.models.length)page('intro')
 }catch{toast('Sauvegarde incomplète ou espace insuffisant.')}
}
async function read4(f){
 if(!f)return;
 try{
  if(f.size>90000000)throw Error();
  let s=JSON.parse(await f.text());
  if(s?.homeSealed===1){locked4=s;page('unseal4');return}
  if(!s?.v3&&!s?.v4||!validateSave(s))throw Error();
  const {pieces:ignored,...remaining}=s;if(JSON.stringify(remaining).length>16000000)throw Error();
  if(s.v4&&(!Array.isArray(s.memory)||!s.memory.every(x=>typeof x.title==='string'&&typeof x.text==='string'&&/^[a-z0-9]+$/i.test(x.id))))throw Error();
  if(!s.v4){s.memory=[];s.scope='all';s.fetchPages=true}
  for(let m of s.memory)if(!Array.isArray(m.past5)||!m.past5.every(x=>typeof x?.title==='string'&&typeof x.text==='string'&&Number.isFinite(x.until)))m.past5=[];
  if(!['all','folder','off'].includes(s.scope))s.scope='off';
  s.threads.forEach(t=>{for(let a of t.turns)if(!Array.isArray(a.memoryTitles)||!a.memoryTitles.every(x=>typeof x==='string'))a.memoryTitles=[];if(!Array.isArray(t.audit)||!t.audit.every(r=>typeof r.text==='string'))t.audit=[]});
  Guardian.resetImport(s);s.span='all';s.depth={};s.chosen={...S.chosen};s.web={...S.web};s.large=false;
  s.models=[];s.current=s.threads.some(t=>t.id===s.current)?s.current:'';
  pendingImport=s;page('restore')
 }catch{toast('Choisis une sauvegarde JSON de Home, à partir de la V3.')}
}
function inspectRules(){
 $('panel').addEventListener('input',e=>{
  let x=e.target;
  if(x.id==='iq'){importQuery=x.value;$('choices').innerHTML=selectionUI()}
  if(x.dataset.choice!=null){incoming[+x.dataset.choice].ok=x.checked;$('choices').innerHTML=selectionUI()}
  if(x.dataset.prior5!=null&&draftRequest){
   const i=+x.dataset.prior5;draftRequest.keep=draftRequest.keep.filter(n=>n!==i);if(x.checked)draftRequest.keep.push(i)
  }
  if(x.dataset.mem!=null&&draftRequest)draftRequest.memory[+x.dataset.mem].on=x.checked;
  if(x.id==='mq'){memoSearch=x.value;$('mlist').innerHTML=memList(S.memory.filter(m=>norm(m.title+' '+m.text).includes(norm(memoSearch))))}
 });
 $('import').onchange=e=>{let f=e.target.files[0];e.target.value='';read4(f)};
 $('largefile').onchange=e=>{let f=e.target.files[0];e.target.value='';if(f&&$('match4'))largeImport(f,norm($('match4').value.trim()))};
 $('ingest').onchange=e=>{let fs=Array.from(e.target.files);e.target.value='';if(fs.length)loadImports(fs)};
}

function blindPicker(d){
 if(d.ms.length<2&&!d.blind)return '';
 const toggle=row('blind5','doc','Avis à l’aveugle','Uniquement pour cet envoi','',''+sw(d.blind));
 if(!d.blind)return toggle;
 let parts=d.archiveDocs.map((doc,i)=>'<label class="remember"><input type="checkbox" data-prior5="'+i+'" '+(d.keep.includes(i)?'checked':'')+'> '+esc(doc.name)+' · pièce '+(i+1)+'</label>').join('');
 return toggle+help('Chaque IA verra ta demande et les pièces indiquées. Historique, fiches, souvenirs et points d’audit sont exclus. Les avis resteront ensuite dans le fil.')+
 (d.attached.length?'<h3>Pièces de la demande</h3>'+d.attached.map(x=>esc(x.name)).join('<br>'):'')+
 (parts?'<h3>Réutiliser une pièce du fil</h3>'+parts:'')+
 '<div class="sharingFooter">'+cta('confirm','Demander les avis')+cta('back','Annuler','','secondary')+'</div>'
}
function privateZone(parent){
 return places(parent).find(k=>folder(k)?.isolated5===true)||''
}
function versionUI5(m){
 if(!m.id||!m.past5?.length)return '';
 return '<h3>Versions précédentes</h3>'+help('Ces textes sont exclus de la recherche. Les mentions dans les fils déjà enregistrés restent intactes.')+
 m.past5.map((x,i)=>'<details><summary>'+esc(x.title)+' · '+esc(new Date(x.until).toLocaleString('fr-FR'))+'</summary><div class="memo"><div class="break">'+esc(x.text)+'</div>'+button('oldnote5','Reprendre ce texte','textbtn',i)+'</details>').join('')
}
function safeFile5(s){
 return String(s||'Sans titre').normalize('NFC').replace(/[\x00-\x1f\x7f\\/<>:"|?*\u202a-\u202e\u2066-\u2069]/g,'-').replace(/\.{2,}/g,'–').replace(/^[. ]+|[. ]+$/g,'').slice(0,55)||'Sans titre'
}
async function archive5(){
 if(busy||reading)return toast('Attends la fin du traitement en cours.');
 reading=true;
 try{
  const bundle=Object.create(null),put=(path,text)=>{bundle[path]=enc.encode(text)};
  const folders=S.folders,branch=id=>places(id).reverse().map(k=>String(folders.findIndex(f=>f.id===k)+1).padStart(2,'0')+' '+safeFile5(folder(k)?.name)).join('/');
  let missing=0,files=0;
  let index='# Home · Archive lisible\n\n'+new Date().toLocaleString('fr-FR')+'\n\nCes fichiers se lisent sans Home. Archive non chiffrée, y compris les fils isolés. Les réglages de connexion et les clés API sont exclus. Utilise une sauvegarde Home pour restaurer ton espace dans l’application.\n\n';
  let i=0;
  const path=parent=>parent?'Dossiers/'+branch(parent)+'/':'Général/';
  for(const f of folders)put(path(f.id)+'Dossier.md','# '+f.name+'\n\n'+(f.isolated5?'Cloisonné dans Home.':''));
  for(const n of S.memory){
   const base=path(n.parent)+'Fiches/'+(++i)+' '+safeFile5(n.title);
   put(base+'.md','# '+n.title+'\n\n'+(n.on?'Active':'En pause')+'\n\n'+n.text);
   (n.past5||[]).forEach((prev,j)=>put(base+' - versions/'+(j+1)+'.md','# '+prev.title+'\n\nRemplacée le '+new Date(prev.until).toLocaleString('fr-FR')+'\n\n'+prev.text));
   index+='- Fiche · '+base+'.md\n'
  }
  const already=new Set();
  async function fileGroup(base,docs){
   for(const d of docs){
    const id=base+'\0'+docID5(d);if(already.has(id))continue;already.add(id);
    const ext=String(d.name).match(/\.(?:pdf|jpe?g|png|webp|md|txt|csv|json|ics|vtt|srt)$/i)?.[0]||'';
    const name=safeFile5(d.name);
    const target=base+'/Pièces/'+(++files)+' '+name+(name.endsWith(ext)?'':ext);
    if(d.file){
     const x=await vault('get',d.file);if(!x){missing++;index+='- Pièce indisponible · '+target+'\n';continue}
     bundle[target]=new Uint8Array(await x.arrayBuffer())
    }else if(typeof d.text==='string')put(/\.(txt|md|csv|json|ics|vtt|srt)$/i.test(target)?target:target+'.txt',d.text);
    else{missing++;index+='- Pièce indisponible · '+target+'\n'}
   }
  }
  for(const t of S.threads){
   const base=path(t.parent)+'Fils/'+(++i)+' '+safeFile5(t.title);index+='- Fil · '+base+'/Conversation.md\n';
   let text='# '+t.title+'\n\n'+(t.private?'Fil isolé dans Home.\n\n':'');
   for(const a of t.turns){
    text+='## Moi'+(a.at?' · '+new Date(a.at).toLocaleString('fr-FR'):'')+'\n\n'+a.q+'\n\n';
    if(a.blind5)text+='Avis à l’aveugle.\n\n';
    if(a.memoryTitles?.length)text+='Extraits retenus · '+a.memoryTitles.join(' · ')+'\n\n';
    if(a.docs.length)text+='Pièces · '+a.docs.map(d=>d.name).join(' · ')+'\n\n';
    if(a.stopped)text+='Réponse interrompue.\n\n';
    for(const r of replies(a))text+='## '+nameOf(r.m)+(r.setting?' · '+r.setting:'')+'\n\n'+r.text+'\n\n'+(Array.isArray(r.refs)&&r.refs.length?r.refs.join('\n')+'\n\n':'');
    await fileGroup(base,a.docs)
   }
   if(t.audit?.length)text+='## Suivi\n\n'+t.audit.map(x=>'- ['+(x.done?'x':' ')+'] '+x.text).join('\n')+'\n\n';
   if(t.scratch.text)text+='## Brouillon\n\n'+t.scratch.text;
   put(base+'/Conversation.md',text);await fileGroup(base,t.scratch.docs);
  }
  if(S.scratch.text)put('Brouillon.md',S.scratch.text);
  await fileGroup('Brouillon',S.scratch.docs);
  put('Lisez-moi.md',index+'\nPièces indisponibles · '+missing+'\n');
  const data=fflate.zipSync(bundle,{level:0});
  await native('export',{name:'Home_lecture.zip',base64:bytes64(data)});
  hide();toast(missing?'Export incomplet · '+missing+' pièce(s) indisponible(s)':'Archive enregistrée')
 }catch(e){showFailure(e.message||'Export impossible sur cet appareil.')}finally{reading=false}
}

inspectRules();bootHome();

