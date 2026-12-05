/* teals.js - GENERATED bundle of the teals components. Do not edit; run `npm run build` in the framework repo. Imports the Lit runtime from ./lit-vendor.js */
var Wt=Object.defineProperty;var _t=Object.getOwnPropertyDescriptor;var r=(o,n,e,t)=>{for(var i=t>1?void 0:t?_t(n,e):n,a=o.length-1,l;a>=0;a--)(l=o[a])&&(i=(t?l(n,e,i):l(i))||i);return t&&i&&Wt(n,e,i),i};var we={default:"blue",accents:[{name:"teal",hex:"#3fbdbd",hue:195},{name:"blue",hex:"#5b8def",hue:262},{name:"purple",hex:"#9d7bef",hue:295},{name:"pink",hex:"#ffa6c9",hue:355},{name:"red",hex:"#ff355e",hue:16},{name:"orange",hex:"#ffa800",hue:72},{name:"yellow",hex:"#ffee8c",hue:100},{name:"lime",hex:"#ccff00",hue:123},{name:"green",hex:"#80ef80",hue:144}]};var fe=we.accents,Ce=fe.map(o=>o.hex),ft=fe.find(o=>o.name===we.default)?.hex??Ce[0],Me=fe.map(o=>({name:o.name,hue:o.hue,hex:o.hex})),$e=Me.map(o=>o.name),bt=we.default,He="neutral";function z(o){return`${document.body?.dataset.tealsSlug||"teals"}-${o}`}function gt(o){return[parseInt(o.slice(1,3),16),parseInt(o.slice(3,5),16),parseInt(o.slice(5,7),16)]}function je(o,n,e){return`#${(1<<24|o<<16|n<<8|e).toString(16).slice(1)}`}function ut(o,n,e){let t=i=>{let a=i/255;return a<=.03928?a/12.92:Math.pow((a+.055)/1.055,2.4)};return .2126*t(o)+.7152*t(n)+.0722*t(e)}var Yt=4.5,Xt=3;function mt(o,n,e,t=Yt){let i=1.05/t-.05;if(ut(o,n,e)<=i)return[o,n,e];let a=0,l=1;for(let s=0;s<18;s++){let c=(a+l)/2;ut(o*c,n*c,e*c)>i?l=c:a=c}return[Math.round(o*a),Math.round(n*a),Math.round(e*a)]}function xt(o,n,e){let t=document.documentElement,i=Ee==="light",[a,l,s]=i?mt(o,n,e):[o,n,e],[c,p,g]=i?mt(o,n,e,Xt):[o,n,e];return t.style.setProperty("--accent",je(a,l,s)),t.style.setProperty("--accent-rgb",`${a}, ${l}, ${s}`),t.style.setProperty("--accent-mark",je(c,p,g)),t.style.setProperty("--accent-soft",i?`rgba(${c}, ${p}, ${g}, 0.16)`:`rgba(${o}, ${n}, ${e}, 0.18)`),je(o,n,e)}var ee=null;function Ae(o){o!==ee&&(ee=o,Zt(),Le&&wt(Le))}function yt(o){if(!(ee instanceof SVGSVGElement))return"";let n=ee.cloneNode(!0);for(let e of["slot","class","style","width","height"])n.removeAttribute(e);return n.setAttribute("color",o),new XMLSerializer().serializeToString(n)}function wt(o){let n=document.querySelector("link[rel='icon'][data-tl-tint]"),e=yt(o);!n||!e||(n.href="data:image/svg+xml,"+encodeURIComponent(e))}function de(o){Le=o;let[n,e,t]=gt(o);xt(n,e,t),wt(o)}function kt(o){localStorage.setItem(z("accent"),o)}function Qt(){let o=localStorage.getItem(z("accent"));de(/^#[0-9a-f]{6}$/i.test(o||"")?o:ft)}function Zt(){let o=document.documentElement.style,n=yt("#000"),e=n?`url("data:image/svg+xml,${encodeURIComponent(n)}")`:ee instanceof HTMLImageElement&&ee.src?`url("${ee.src}")`:"";e?o.setProperty("--tl-empty-mark",e):o.removeProperty("--tl-empty-mark")}var D=["auto","light","dark"],Be="auto",ce=Be,Ee="dark",Le=ft,ke=null;function Jt(){return ke?.matches?"light":"dark"}function eo(){ce==="auto"&&oe("auto")}function te(){return Ee}function be(){return ce}function oe(o){ce=D.includes(o)?o:Be,ce==="auto"&&!ke&&(ke=window.matchMedia("(prefers-color-scheme: light)"),ke.addEventListener("change",eo)),Ee=ce==="auto"?Jt():ce,document.documentElement.dataset.theme=Ee;let[n,e,t]=gt(Le);xt(n,e,t)}function Et(o){localStorage.setItem(z("theme"),o)}function Ke(){let o=localStorage.getItem(z("theme"));return o&&D.includes(o)?o:Be}function pe(o){let n=document.documentElement;if(o===He){Se();return}let e=Me.find(t=>t.name===o);e&&(n.style.setProperty("--flavor-hue",String(e.hue)),n.style.setProperty("--flavor-on","1"))}function Se(){let o=document.documentElement;o.style.removeProperty("--flavor-hue"),o.style.removeProperty("--flavor-on")}function Lt(o){localStorage.setItem(z("flavor"),o)}function Ue(){let o=localStorage.getItem(z("flavor"));return o===He||$e.includes(o||"")?o:null}function to(){let o=Ue();o&&pe(o)}function vt(){oe(Ke()),Qt(),to()}document.body?vt():document.addEventListener("DOMContentLoaded",vt);import{css as ro,html as Ct,LitElement as io,nothing as Te}from"./lit-vendor.js";import{customElement as no,property as he}from"./lit-vendor.js";import{css as oo}from"./lit-vendor.js";var h=oo`
    :host([hidden]) {
        display: none;
    }
`;var F=class extends io{constructor(){super(...arguments);this.variant="default";this.type="button";this.disabled=!1;this.active=!1;this.toggle=!1;this.loading=!1}onClick(e){if(this.loading)return;if(this.toggle){this.active=!this.active,this.dispatchEvent(new CustomEvent("toggle-change",{detail:{active:this.active},bubbles:!0}));return}if(this.type!=="submit")return;let t=this.closest("form");t&&(e.preventDefault(),t.requestSubmit())}render(){return Ct`
            <button
                part="button"
                ?disabled=${this.disabled}
                aria-pressed=${this.toggle?String(this.active):Te}
                aria-busy=${this.loading?"true":Te}
                @click=${this.onClick}
            >
                <span class="label"><slot></slot></span>
                ${this.loading?Ct`<span class="spinner" aria-hidden="true"></span>`:Te}
            </button>
        `}};F.styles=[ro`
            :host {
                display: inline-flex;
            }

            button {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 6px;
                padding: 6px 14px;
                border-radius: var(--radius);
                border: 1px solid var(--border);
                background: var(--bg-raised);
                color: var(--text);
                font: inherit;
                font-size: 0.85rem;
                cursor: pointer;
                transition:
                    background var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    border-color var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    box-shadow var(--tl-dur, 0.2s) var(--tl-ease, ease);
            }

            button:focus-visible {
                outline: none;
                box-shadow: var(--focus-ring);
            }

            button:hover {
                background: var(--bg-hover);
                border-color: var(--tl-accent, var(--accent));
            }

            :host([active]) button {
                background: var(--tl-accent-soft, var(--accent-soft));
                border-color: var(--tl-accent, var(--accent));
                color: var(--tl-accent, var(--accent));
            }

            /* dark text, pastel accents give no contrast for white */
            :host([variant="primary"]) button {
                background: var(--tl-accent, var(--accent));
                border-color: var(--tl-accent, var(--accent));
                color: var(--bg);
                font-weight: 600;
            }

            :host([variant="primary"]) button:hover {
                filter: brightness(1.12);
            }

            :host([variant="danger"]) button:hover {
                border-color: var(--danger);
                color: var(--danger);
            }

            /* soft: colored text on translucent wash, border shows on hover */
            :host([variant="soft"]) button {
                background: var(--tl-accent-soft, var(--accent-soft));
                border-color: transparent;
                color: var(--tl-accent, var(--accent));
            }

            :host([variant="soft"]) button:hover {
                background: var(--tl-accent-soft, var(--accent-soft));
                border-color: var(--tl-accent, var(--accent));
            }

            :host([variant="soft-danger"]) button {
                background: var(--danger-soft);
                border-color: transparent;
                color: var(--danger);
            }

            :host([variant="soft-danger"]) button:hover {
                background: var(--danger-soft);
                border-color: var(--danger);
            }

            /* outline: the dropdown-trigger look — base bg, accent border at rest */
            :host([variant="outline"]) button {
                background: var(--tl-select-bg, var(--bg));
                border-color: var(--tl-accent, var(--accent));
            }

            :host([variant="outline"]) button:hover {
                background: var(--bg-hover);
                border-color: var(--tl-accent, var(--accent));
            }

            :host([disabled]) button {
                opacity: 0.45;
                cursor: default;
                pointer-events: none;
            }

            /* loading: the label stays (so the button keeps its width and the page
               does not jump) but fades out behind a centered spinner */
            :host([loading]) button {
                cursor: default;
                pointer-events: none;
                position: relative;
            }

            .label {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                transition: opacity var(--tl-dur, 0.2s) var(--tl-ease, ease);
            }

            :host([loading]) .label {
                opacity: 0.25;
            }

            .spinner {
                position: absolute;
                width: 13px;
                height: 13px;
                border: 2px solid transparent;
                border-top-color: currentColor;
                border-right-color: currentColor;
                border-radius: 50%;
                animation: tl-btn-spin 0.7s linear infinite;
            }

            @keyframes tl-btn-spin {
                to {
                    transform: rotate(360deg);
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .spinner {
                    animation-duration: 2.4s;
                }
            }
        `,h],r([he()],F.prototype,"variant",2),r([he()],F.prototype,"type",2),r([he({type:Boolean,reflect:!0})],F.prototype,"disabled",2),r([he({type:Boolean,reflect:!0})],F.prototype,"active",2),r([he({type:Boolean})],F.prototype,"toggle",2),r([he({type:Boolean,reflect:!0})],F.prototype,"loading",2),F=r([no("teals-button")],F);import{css as ao,html as so,LitElement as lo,nothing as co}from"./lit-vendor.js";import{customElement as po,property as $t,state as ho,unsafeHTML as uo}from"./lit-vendor.js";var We=new Map,Ne=new Set;function _e(o,n){We.set(o,n);for(let e of Ne)e()}function Ge(o){for(let[n,e]of Object.entries(o))We.set(n,e);for(let n of Ne)n()}function Ye(o){return We.get(o)}function Mt(o){return Ne.add(o),()=>Ne.delete(o)}var Y=class extends lo{constructor(){super(...arguments);this.name="";this.size="";this.rev=0}connectedCallback(){super.connectedCallback(),this.unsubscribe=Mt(()=>this.rev++)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.()}willUpdate(e){e.has("size")&&(this.size?(this.style.width=this.size,this.style.height=this.size):(this.style.removeProperty("width"),this.style.removeProperty("height")))}render(){let e=this.name?Ye(this.name):void 0;return e?so`${uo(e)}`:co}};Y.styles=[ao`
            :host {
                display: inline-flex;
                width: 1em;
                height: 1em;
                line-height: 0;
                flex-shrink: 0;
            }

            /* override any width/height="24" on the registered svg (CSS beats attrs) */
            svg {
                width: 100%;
                height: 100%;
                display: block;
            }
        `,h],r([$t()],Y.prototype,"name",2),r([$t()],Y.prototype,"size",2),r([ho()],Y.prototype,"rev",2),Y=r([po("teals-icon")],Y);import{css as mo,html as ge,LitElement as vo,nothing as Ht}from"./lit-vendor.js";import{customElement as fo,property as P}from"./lit-vendor.js";var L=class extends vo{constructor(){super(...arguments);this.variant="default";this.label="";this.icon="";this.href="";this.active=!1;this.toggle=!1;this.circle=!1;this.small=!1;this.loading=!1}onClick(){this.loading||!this.toggle||(this.active=!this.active,this.dispatchEvent(new CustomEvent("toggle-change",{detail:{active:this.active},bubbles:!0})))}render(){let e=this.loading?ge`<span class="spinner" aria-hidden="true"></span>`:this.icon?ge`<teals-icon name=${this.icon} size=${this.small?"14px":"18px"}></teals-icon>`:ge`<slot></slot>`;return this.href?ge`<a part="button" href=${this.href} title=${this.label} aria-label=${this.label}>${e}</a>`:ge`<button
                  part="button"
                  title=${this.label}
                  aria-label=${this.label}
                  aria-pressed=${this.toggle?String(this.active):Ht}
                  aria-busy=${this.loading?"true":Ht}
                  @click=${this.onClick}
              >
                  ${e}
              </button>`}};L.styles=[mo`
            :host {
                display: inline-flex;
            }

            button,
            a {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 36px;
                height: 36px;
                border-radius: var(--radius);
                border: 1px solid var(--tl-icon-btn-border, var(--border));
                background: none;
                color: var(--tl-icon-btn-color, var(--text-muted));
                cursor: pointer;
                font: inherit;
                transition:
                    background var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    color var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    border-color var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    box-shadow var(--tl-dur, 0.2s) var(--tl-ease, ease);
            }

            button:focus-visible,
            a:focus-visible {
                outline: none;
                box-shadow: var(--focus-ring);
            }

            ::slotted(svg),
            slot {
                width: 18px;
                height: 18px;
            }

            :host([circle]) button,
            :host([circle]) a {
                border-radius: 50%;
            }

            /* soft: colored icon on a translucent wash at rest, border on hover
               (mirrors teals-button's soft / soft-danger variants) */
            :host([variant="soft"]) button,
            :host([variant="soft"]) a {
                background: var(--tl-accent-soft, var(--accent-soft));
                border-color: transparent;
                color: var(--tl-accent, var(--accent));
            }

            :host([variant="soft"]) button:hover,
            :host([variant="soft"]) a:hover {
                background: var(--tl-accent-soft, var(--accent-soft));
                border-color: var(--tl-accent, var(--accent));
                color: var(--tl-accent, var(--accent));
            }

            :host([variant="soft-danger"]) button,
            :host([variant="soft-danger"]) a {
                background: var(--danger-soft);
                border-color: transparent;
                color: var(--danger);
            }

            :host([variant="soft-danger"]) button:hover,
            :host([variant="soft-danger"]) a:hover {
                background: var(--danger-soft);
                border-color: var(--danger);
                color: var(--danger);
            }

            :host([small]) button,
            :host([small]) a {
                width: 28px;
                height: 28px;
            }

            :host([small]) ::slotted(svg),
            :host([small]) slot {
                width: 14px;
                height: 14px;
            }

            button:hover,
            a:hover {
                background: var(--tl-icon-btn-hover-bg, var(--bg-hover));
                color: var(--tl-icon-btn-hover-color, var(--text));
            }

            :host([active]) button,
            :host([active]) a {
                background: var(--tl-accent-soft, var(--accent-soft));
                border-color: var(--tl-accent, var(--accent));
                color: var(--tl-accent, var(--accent));
            }

            :host([loading]) button {
                cursor: default;
                pointer-events: none;
            }

            .spinner {
                width: 14px;
                height: 14px;
                border: 2px solid transparent;
                border-top-color: currentColor;
                border-right-color: currentColor;
                border-radius: 50%;
                animation: tl-btn-spin 0.7s linear infinite;
            }

            :host([small]) .spinner {
                width: 11px;
                height: 11px;
                border-width: 1.5px;
            }

            @keyframes tl-btn-spin {
                to {
                    transform: rotate(360deg);
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .spinner {
                    animation-duration: 2.4s;
                }
            }
        `,h],r([P()],L.prototype,"variant",2),r([P()],L.prototype,"label",2),r([P()],L.prototype,"icon",2),r([P()],L.prototype,"href",2),r([P({type:Boolean,reflect:!0})],L.prototype,"active",2),r([P({type:Boolean})],L.prototype,"toggle",2),r([P({type:Boolean,reflect:!0})],L.prototype,"circle",2),r([P({type:Boolean,reflect:!0})],L.prototype,"small",2),r([P({type:Boolean,reflect:!0})],L.prototype,"loading",2),L=r([fo("teals-icon-button")],L);import{css as bo,html as Xe,LitElement as go,svg as xo}from"./lit-vendor.js";import{customElement as yo,state as wo}from"./lit-vendor.js";var ue=class extends go{constructor(){super(...arguments);this.open=!1;this.onOutsideClick=e=>{this.open&&!e.composedPath().includes(this)&&(this.open=!1)}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.onOutsideClick)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this.onOutsideClick)}pick(e){de(e),kt(e),this.open=!1}render(){let e=xo`
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
                <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
            </svg>`;return Xe`
            <button class="trigger" title="Accent color" aria-label="Accent color" @click=${()=>this.open=!this.open}>
                ${e}
            </button>
            ${this.open?Xe`
                      <div class="popover">
                          ${fe.map(t=>Xe`
                                  <button
                                      class="swatch"
                                      style="background: ${t.hex}"
                                      title=${t.name}
                                      @click=${()=>this.pick(t.hex)}
                                  ></button>
                              `)}
                      </div>
                  `:null}
        `}};ue.styles=[bo`
            :host {
                display: inline-flex;
                position: relative;
            }

            button.trigger {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 36px;
                height: 36px;
                border-radius: var(--radius);
                border: 1px solid var(--border);
                background: none;
                color: var(--text-muted);
                cursor: pointer;
                transition:
                    background var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    color var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    box-shadow var(--tl-dur, 0.2s) var(--tl-ease, ease);
            }

            button.trigger:focus-visible {
                outline: none;
                box-shadow: var(--focus-ring);
            }

            button.trigger:hover {
                background: var(--bg-hover);
                color: var(--text);
            }

            button.trigger svg {
                width: 19px;
                height: 19px;
            }

            @keyframes pop-in {
                from {
                    opacity: 0;
                    transform: translateY(-6px) scale(0.95);
                }

                to {
                    opacity: 1;
                    transform: none;
                }
            }

            .popover {
                position: absolute;
                top: calc(100% + 8px);
                right: 0;
                z-index: 60;
                display: grid;
                grid-template-columns: repeat(3, auto);
                gap: 10px;
                padding: 12px;
                background: var(--bg-raised);
                border: 1px solid var(--border);
                border-radius: var(--radius);
                box-shadow: var(--shadow);
                animation: pop-in 0.16s ease-out;
            }

            .swatch {
                width: 26px;
                height: 26px;
                border-radius: 50%;
                border: 2px solid transparent;
                cursor: pointer;
                padding: 0;
                transition: transform 0.12s, border-color 0.15s;
            }

            .swatch:hover {
                transform: scale(1.15);
                border-color: var(--text);
            }
        `,h],r([wo()],ue.prototype,"open",2),ue=r([yo("teals-accent-picker")],ue);import{css as ko,html as Qe,LitElement as Eo,svg as Lo}from"./lit-vendor.js";import{customElement as Co,state as At}from"./lit-vendor.js";var re=class extends Eo{constructor(){super(...arguments);this.open=!1;this.current=null;this.onOutsideClick=e=>{this.open&&!e.composedPath().includes(this)&&(this.open=!1)}}connectedCallback(){super.connectedCallback(),this.current=Ue(),document.addEventListener("click",this.onOutsideClick)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this.onOutsideClick)}pick(e){pe(e),Lt(e),this.current=e,this.open=!1}isActive(e){return(!this.current||this.current===He?bt:this.current)===e}render(){let e=Lo`
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7z" />
            </svg>`,t=(i,a)=>Qe`
            <button
                class="swatch ${this.isActive(i)?"active":""}"
                style="background: ${a}"
                title=${i}
                aria-label=${i}
                @click=${()=>this.pick(i)}
            ></button>
        `;return Qe`
            <button class="trigger" title="Surface flavor" aria-label="Surface flavor" @click=${()=>this.open=!this.open}>
                ${e}
            </button>
            ${this.open?Qe`
                      <div class="popover">
                          ${Me.map(i=>t(i.name,i.hex))}
                      </div>
                  `:null}
        `}};re.styles=[ko`
            :host {
                display: inline-flex;
                position: relative;
            }

            button.trigger {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 36px;
                height: 36px;
                border-radius: var(--radius);
                border: 1px solid var(--border);
                background: none;
                color: var(--text-muted);
                cursor: pointer;
                transition: background 0.15s, color 0.15s;
            }

            button.trigger:hover {
                background: var(--bg-hover);
                color: var(--text);
            }

            button.trigger svg {
                width: 19px;
                height: 19px;
            }

            @keyframes pop-in {
                from {
                    opacity: 0;
                    transform: translateY(-6px) scale(0.95);
                }

                to {
                    opacity: 1;
                    transform: none;
                }
            }

            .popover {
                position: absolute;
                top: calc(100% + 8px);
                right: 0;
                z-index: 60;
                display: grid;
                grid-template-columns: repeat(3, auto);
                gap: 10px;
                padding: 12px;
                background: var(--bg-raised);
                border: 1px solid var(--border);
                border-radius: var(--radius);
                box-shadow: var(--shadow);
                animation: pop-in 0.16s ease-out;
            }

            .swatch {
                width: 26px;
                height: 26px;
                border-radius: 50%;
                border: 2px solid transparent;
                cursor: pointer;
                padding: 0;
                transition: transform 0.12s, border-color 0.15s;
            }

            .swatch:hover {
                transform: scale(1.15);
                border-color: var(--text);
            }

            /* the tint is subtle on the surfaces, so the popover marks the pick */
            .swatch.active {
                border-color: var(--tl-accent, var(--accent));
            }

        `,h],r([At()],re.prototype,"open",2),r([At()],re.prototype,"current",2),re=r([Co("teals-flavor-picker")],re);import{css as Mo,html as $o,LitElement as Ho,svg as Ze}from"./lit-vendor.js";import{customElement as Ao,state as St}from"./lit-vendor.js";var So={auto:"Theme: follow system",light:"Theme: light",dark:"Theme: dark"},ie=class extends Ho{constructor(){super(...arguments);this.theme="auto";this.resolved="dark";this.media=window.matchMedia("(prefers-color-scheme: light)");this.onSystemChange=()=>{this.resolved=te()}}connectedCallback(){super.connectedCallback(),this.theme=Ke(),this.resolved=te(),this.media.addEventListener("change",this.onSystemChange)}disconnectedCallback(){super.disconnectedCallback(),this.media.removeEventListener("change",this.onSystemChange)}cycle(){let e=D[(D.indexOf(be())+1)%D.length];oe(e),Et(e),this.theme=e,this.resolved=te(),this.dispatchEvent(new CustomEvent("theme-change",{detail:{theme:e,resolved:this.resolved},bubbles:!0,composed:!0}))}render(){let e=Ze`
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />`,t=Ze`<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />`,i=Ze`
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" stroke="none" />`,a=this.theme==="auto"?i:this.theme==="light"?e:t,l=So[this.theme]+(this.theme==="auto"?` (${this.resolved})`:"");return $o`
            <button title=${l} aria-label=${l} @click=${()=>this.cycle()}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    ${a}
                </svg>
            </button>
        `}};ie.styles=[Mo`
            :host {
                display: inline-flex;
            }

            button {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 36px;
                height: 36px;
                border-radius: var(--radius);
                border: 1px solid var(--border);
                background: none;
                color: var(--text-muted);
                cursor: pointer;
                transition:
                    background var(--tl-dur-fast) var(--tl-ease),
                    color var(--tl-dur-fast) var(--tl-ease);
            }

            button:hover {
                background: var(--bg-hover);
                color: var(--text);
            }

            button:focus-visible {
                outline: none;
                box-shadow: var(--focus-ring);
            }

            svg {
                width: 19px;
                height: 19px;
            }

            /* the icon turns as the state does, so the cycle reads as one control
               rather than three unrelated glyphs */
            svg {
                transition: transform var(--tl-dur) var(--tl-ease);
            }

            button:hover svg {
                transform: rotate(18deg);
            }
        `,h],r([St()],ie.prototype,"theme",2),r([St()],ie.prototype,"resolved",2),ie=r([Ao("teals-theme-toggle")],ie);import{css as No,html as Je,LitElement as Fo,svg as Nt}from"./lit-vendor.js";import{customElement as Io,property as et,state as Oo}from"./lit-vendor.js";var V=class extends Fo{constructor(){super(...arguments);this.brand="";this.glow="";this.logoutHref="";this.hasSidenav=!1;this.syncSidenav=()=>{queueMicrotask(()=>this.hasSidenav=!!document.querySelector("teals-sidenav"))}}connectedCallback(){super.connectedCallback(),this.syncSidenav(),window.addEventListener("teals-sidenav-change",this.syncSidenav)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("teals-sidenav-change",this.syncSidenav)}onLogoChange(e){Ae(e.target.assignedElements()[0]??null)}openSidenav(){document.querySelector("teals-sidenav")?.toggleDrawer()}render(){let e=Nt`
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
            </svg>`,t=Nt`
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" x2="9" y1="12" y2="12" />
            </svg>`;return Je`
            <header>
                ${this.hasSidenav?Je`<teals-icon-button class="menu" label="Menu" @click=${this.openSidenav}>${e}</teals-icon-button>`:null}
                <div class="brand">
                    <slot name="logo" @slotchange=${this.onLogoChange}></slot>
                    <h1><slot name="title">${this.brand}</slot></h1>
                </div>
                <nav class="tabs-region">
                    <slot></slot>
                </nav>
                <div class="actions">
                    <slot name="actions"></slot>
                    <teals-theme-toggle></teals-theme-toggle>
                    <teals-flavor-picker></teals-flavor-picker>
                    <teals-accent-picker></teals-accent-picker>
                    ${this.logoutHref?Je`<teals-icon-button label="Logout" href=${this.logoutHref}>${t}</teals-icon-button>`:null}
                </div>
            </header>
        `}};V.styles=[No`
            :host {
                display: block;
            }

            header {
                display: flex;
                align-items: center;
                gap: 24px;
                padding: 12px 22px;
                border-bottom: 1px solid var(--border);
                background: var(--tl-navbar-bg);
            }

            /* opens the <teals-sidenav> drawer; only where the drawer is off-canvas */
            .menu {
                display: none;
                margin-right: -12px;
            }

            @media (max-width: 900px) {
                .menu {
                    display: inline-flex;
                }
            }

            .brand {
                display: flex;
                align-items: center;
                gap: 10px;
            }

            .brand h1 {
                margin: 0;
                font-size: 1.25rem;
                font-weight: 650;
                letter-spacing: 0.02em;
            }

            /* the app's logo: the graphic accent (brighter than text on a light page)
               for an svg drawn in currentColor; tone classes do not recolor the brand */
            ::slotted([slot="logo"]) {
                display: block;
                width: 28px;
                height: 28px;
                flex-shrink: 0;
                color: var(--accent-mark, var(--accent));
                object-fit: contain;
            }

            /* the glow follows the shape (drop-shadow reads the alpha) */
            :host([glow~="logo"]) ::slotted([slot="logo"]) {
                filter: var(--tl-glow-logo);
            }

            :host([glow~="title"]) h1 {
                text-shadow: var(--tl-glow-title);
            }

            /* The tab strip scrolls inside the bar instead of widening the page:
               min-width 0 lets the flex item shrink below its content. */
            .tabs-region {
                display: flex;
                gap: 4px;
                flex: 1;
                min-width: 0;
                overflow-x: auto;
                scrollbar-width: none;
            }

            .tabs-region::-webkit-scrollbar {
                display: none;
            }

            .actions {
                display: flex;
                align-items: center;
                gap: 8px;
                flex-shrink: 0;
            }

            /* narrow: keep the brand, tabs and actions on one line by giving up
               the wide gaps and the wordmark rather than by wrapping */
            @media (max-width: 720px) {
                header {
                    gap: 12px;
                    padding: 10px 12px;
                }

                .brand h1 {
                    display: none;
                }
            }
        `,h],r([et()],V.prototype,"brand",2),r([et({reflect:!0})],V.prototype,"glow",2),r([et({attribute:"logout-href"})],V.prototype,"logoutHref",2),r([Oo()],V.prototype,"hasSidenav",2),V=r([Io("teals-navbar")],V);import{css as Ft,html as It,LitElement as Ot}from"./lit-vendor.js";import{customElement as Rt,property as tt}from"./lit-vendor.js";var ne=class extends Ot{constructor(){super(...arguments);this.panel="";this.active=!1}render(){return It`<button part="tab"><slot></slot></button>`}};ne.styles=[Ft`
            :host {
                display: inline-flex;
            }

            button {
                background: none;
                border: none;
                color: var(--text-muted);
                font: inherit;
                padding: 7px 14px;
                border-radius: var(--radius);
                white-space: nowrap;
                cursor: pointer;
                transition:
                    background var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    color var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    box-shadow var(--tl-dur, 0.2s) var(--tl-ease, ease);
            }

            button:hover {
                background: var(--bg-hover);
                color: var(--text);
            }

            button:focus-visible {
                outline: none;
                box-shadow: var(--focus-ring);
            }

            :host([active]) button {
                background: var(--tl-accent-soft, var(--accent-soft));
                color: var(--tl-accent, var(--accent));
            }
        `,h],r([tt()],ne.prototype,"panel",2),r([tt({type:Boolean,reflect:!0})],ne.prototype,"active",2),ne=r([Rt("teals-tab")],ne);var me=class extends Ot{constructor(){super(...arguments);this.active="";this.onTabClick=e=>{let t=e.target.closest("teals-tab");!t||!t.panel||(this.active=t.panel,this.dispatchEvent(new CustomEvent("tab-change",{detail:{panel:t.panel},bubbles:!0})))}}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.onTabClick)}firstUpdated(){if(!this.active){let e=this.querySelector("teals-tab");e&&(this.active=e.panel)}this.sync()}updated(){this.sync()}sync(){for(let e of this.querySelectorAll("teals-tab"))e.active=e.panel===this.active;for(let e of document.querySelectorAll("[data-tab-panel]"))e.classList.toggle("active",e.dataset.tabPanel===this.active)}render(){return It`<slot></slot>`}};me.styles=[Ft`
            /* The strip scrolls inside itself instead of widening the page: min-width
               0 lets it shrink below its content. Same treatment the navbar gives its
               tabs region, for a strip placed in content. */
            :host {
                display: flex;
                gap: 4px;
                flex: 1;
                min-width: 0;
                overflow-x: auto;
                scrollbar-width: none;
            }

            :host::-webkit-scrollbar {
                display: none;
            }
        `,h],r([tt()],me.prototype,"active",2),me=r([Rt("teals-tabs")],me);import{css as Ro,html as qt,LitElement as qo}from"./lit-vendor.js";import{customElement as zo,property as ot}from"./lit-vendor.js";var X=class extends qo{constructor(){super(...arguments);this.active="";this.heading="";this.boxed=!1;this.onTabClick=e=>{let t=e.target.closest("teals-tab");!t||t.parentElement!==this||!t.panel||t.panel!==this.active&&(this.active=t.panel,this.dispatchEvent(new CustomEvent("subtab-change",{detail:{panel:t.panel}})),this.dispatchEvent(new CustomEvent("tab-change",{detail:{panel:t.panel},bubbles:!0})))}}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.onTabClick)}firstUpdated(){if(!this.active){let e=this.querySelector(":scope > teals-tab");e&&(this.active=e.panel)}this.sync()}updated(){this.sync()}sync(){for(let e of this.querySelectorAll(":scope > teals-tab"))e.active=e.panel===this.active;for(let e of this.querySelectorAll(":scope > [data-subtab-panel]"))e.classList.toggle("active",e.dataset.subtabPanel===this.active)}render(){return qt`
            <header>
                ${this.heading?qt`<span class="heading">${this.heading}</span>`:null}
                <div class="strip"><slot name="tab"></slot></div>
            </header>
            <div class="body"><slot></slot></div>
        `}};X.styles=[Ro`
            :host {
                display: flex;
                flex-direction: column;
                flex: 1;
                min-height: 0;
            }

            header {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 12px;
            }

            .heading {
                font-weight: 600;
                font-size: 0.9rem;
                /* accent by default; retarget with --tl-subtabs-heading-color */
                color: var(--tl-subtabs-heading-color, var(--tl-accent, var(--accent)));
            }

            .strip {
                display: flex;
                gap: 4px;
                flex: 1;
                flex-wrap: wrap;
            }

            /* default: bare header above, content in its own bordered box */
            .body {
                display: flex;
                flex-direction: column;
                flex: 1;
                min-height: 0;
                padding: 14px;
                border: 1px solid var(--border);
                border-radius: var(--radius);
                background: var(--tl-panel-body-bg, var(--bg-raised));
                overflow: hidden;
            }

            /* boxed: header and body merge into one card, split by a divider —
               a lit header bar over a raised body, the same split .tl-card uses.
               Retarget with --tl-panel-header-bg / --tl-panel-body-bg. */
            :host([boxed]) {
                border: 1px solid var(--border);
                border-radius: var(--radius);
                background: var(--tl-panel-header-bg, var(--bg-header));
                overflow: hidden;
            }

            :host([boxed]) header {
                margin-bottom: 0;
                padding: 8px 10px;
                border-bottom: 1px solid var(--border);
                background: var(--tl-panel-header-bg, var(--bg-header));
            }

            :host([boxed]) .heading {
                padding-left: 4px;
            }

            :host([boxed]) .body {
                border: 0;
                border-radius: 0;
                background: var(--tl-panel-body-bg, var(--bg-raised));
            }
        `,h],r([ot()],X.prototype,"active",2),r([ot()],X.prototype,"heading",2),r([ot({type:Boolean,reflect:!0})],X.prototype,"boxed",2),X=r([zo("teals-subtabs")],X);import{css as Do,html as rt,LitElement as Po}from"./lit-vendor.js";import{customElement as Vo,property as Fe}from"./lit-vendor.js";var j=class extends Po{constructor(){super(...arguments);this.brand="";this.version="";this.author="";this.github=""}render(){return rt`
            <footer>
                <span>
                    ${this.brand}${this.version?` v${this.version}`:""}
                    ${this.github?rt`&middot; <a href=${this.github} target="_blank" rel="noopener">${this.author||this.github}</a>`:this.author?rt`&middot; ${this.author}`:null}
                    <slot></slot>
                </span>
            </footer>
        `}};j.styles=[Do`
            :host {
                display: block;
            }

            footer {
                padding: 12px 22px;
                text-align: center;
                color: var(--text-muted);
                font-size: 0.8rem;
                border-top: 1px solid var(--border);
            }

            a {
                color: var(--tl-accent, var(--accent));
                text-decoration: none;
            }
        `,h],r([Fe()],j.prototype,"brand",2),r([Fe()],j.prototype,"version",2),r([Fe()],j.prototype,"author",2),r([Fe()],j.prototype,"github",2),j=r([Vo("teals-footer")],j);import{html as zt,LitElement as jo}from"./lit-vendor.js";import{customElement as Bo,property as xe}from"./lit-vendor.js";var B=class extends jo{constructor(){super(...arguments);this.brand="";this.action="/login";this.error="";this.subtitle="Sign in to continue";this.glow="";this.logo=null;this.titleContent=null}connectedCallback(){this.logo??=this.querySelector(':scope > [slot="logo"]'),this.titleContent??=this.querySelector(':scope > [slot="title"]'),this.logo?.remove(),this.titleContent?.remove(),super.connectedCallback(),Ae(this.logo)}createRenderRoot(){return this}render(){return zt`
            <form class="tl-login-card" method="post" action=${this.action}>
                <div class="tl-login-brand">
                    ${this.logo}
                    <h1>${this.titleContent??this.brand}</h1>
                </div>
                <p class="tl-login-subtitle">${this.subtitle}</p>
                ${this.error?zt`<p class="tl-form-error">${this.error}</p>`:null}
                <label>
                    Username
                    <input type="text" name="username" required autofocus autocomplete="username" />
                </label>
                <label>
                    Password
                    <input type="password" name="password" required autocomplete="current-password" />
                </label>
                <button type="submit" class="tl-login-submit">Sign in</button>
            </form>
        `}};r([xe()],B.prototype,"brand",2),r([xe()],B.prototype,"action",2),r([xe()],B.prototype,"error",2),r([xe()],B.prototype,"subtitle",2),r([xe({reflect:!0})],B.prototype,"glow",2),B=r([Bo("teals-login-card")],B);import{html as Ko,LitElement as Uo,nothing as To}from"./lit-vendor.js";import{customElement as Wo,property as K}from"./lit-vendor.js";var H=class extends Uo{constructor(){super(...arguments);this.name="";this.placeholder="";this.label="";this.value="";this.rows=3;this.maxlength=-1;this.autosize=!1;this.disabled=!1;this.required=!1}createRenderRoot(){return this}get textarea(){return this.querySelector("textarea")}focus(){this.textarea?.focus()}onInput(e){this.value=e.target.value,this.autosize&&this.resize()}resize(){let e=this.textarea;if(e){if(!e.value){e.style.height="";return}e.style.height="auto",e.style.height=`${e.scrollHeight+2}px`}}updated(e){this.autosize&&(e.has("value")||e.has("rows")||e.has("autosize"))&&this.resize()}render(){return Ko`<textarea name=${this.name} rows=${this.rows} placeholder=${this.placeholder} aria-label=${this.label||To} maxlength=${this.maxlength} ?disabled=${this.disabled} ?required=${this.required} .value=${this.value} @input=${this.onInput}></textarea>`}};r([K()],H.prototype,"name",2),r([K()],H.prototype,"placeholder",2),r([K()],H.prototype,"label",2),r([K()],H.prototype,"value",2),r([K({type:Number})],H.prototype,"rows",2),r([K({type:Number})],H.prototype,"maxlength",2),r([K({type:Boolean,reflect:!0})],H.prototype,"autosize",2),r([K({type:Boolean})],H.prototype,"disabled",2),r([K({type:Boolean})],H.prototype,"required",2),H=r([Wo("teals-textarea")],H);import{css as Qo,html as se,LitElement as Zo}from"./lit-vendor.js";import{customElement as Jo,property as Re,state as qe}from"./lit-vendor.js";import{css as Go,html as C,LitElement as Yo,nothing as Ie}from"./lit-vendor.js";import{customElement as Xo,property as U,query as Dt,state as Oe}from"./lit-vendor.js";function _o(o,n,e,t,i){i&&n instanceof HTMLElement&&(o.style.minWidth=`${n.offsetWidth}px`);let a=n.getBoundingClientRect(),l=o.getBoundingClientRect(),s=window.innerWidth,c=window.innerHeight,[p,g="start"]=e.split("-"),b=0,m=0;p==="bottom"||p==="top"?(b=p==="bottom"?a.bottom+t:a.top-l.height-t,p==="bottom"&&b+l.height>c-t&&a.top-l.height-t>0?b=a.top-l.height-t:p==="top"&&b<0&&a.bottom+l.height+t<c&&(b=a.bottom+t),m=g==="end"?a.right-l.width:a.left):(m=p==="right"?a.right+t:a.left-l.width-t,p==="right"&&m+l.width>s&&a.left-l.width-t>0?m=a.left-l.width-t:p==="left"&&m<0&&a.right+l.width+t<s&&(m=a.right+t),b=a.top),m=Math.max(t,Math.min(m,s-l.width-t)),b=Math.max(t,Math.min(b,c-l.height-t)),o.style.left=`${m}px`,o.style.top=`${b}px`}function ae(o,n,e={}){let t=e.placement??"bottom-start",i=e.gap??6,a=e.matchWidth??!1;Object.assign(o.style,{position:"fixed",margin:"0",inset:"auto",maxWidth:`calc(100vw - ${2*i}px)`});let l=!1;if(o.hasAttribute("popover"))try{o.showPopover(),l=!0}catch{}let s=()=>_o(o,n,t,i,a);return window.addEventListener("scroll",s,!0),window.addEventListener("resize",s),s(),{update:s,release(){if(window.removeEventListener("scroll",s,!0),window.removeEventListener("resize",s),l)try{o.hidePopover()}catch{}}}}var Pt=100,x=class extends Yo{constructor(){super(...arguments);this.name="";this.value="";this.placeholder="Select...";this.label="";this.filter=!1;this.free=!1;this.multiple=!1;this.min=0;this.compact=!1;this.open=!1;this.options=[];this.query="";this.active=-1;this.hiddenInputs=[];this.dragMoved=!1;this.onOutsideClick=e=>{this.open&&!e.composedPath().includes(this)&&(this.open=!1)};this.onKeydown=e=>{this.open&&e.key==="Escape"&&(this.open=!1)};this.onOwnKeydown=e=>{if(!this.open){(e.key==="ArrowDown"||this.multiple&&(e.key==="Enter"||e.key===" "))&&(e.preventDefault(),this.open=!0);return}let{rows:t}=this.visible();if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!t.length)return;let i=e.key==="ArrowDown"?1:-1;this.active=(this.active+i+t.length)%t.length}else if(e.key==="Enter"){let i=t[this.active],a=this.query.trim();i?(e.preventDefault(),this.select(i)):this.free&&a&&(e.preventDefault(),this.select({value:a,label:a}))}else e.key==="Tab"&&(this.open=!1)}}get values(){return this.multiple?this.value.split(",").map(e=>e.trim()).filter(Boolean):this.value?[this.value]:[]}set values(e){this.value=e.join(",")}connectedCallback(){super.connectedCallback(),this.readOptions(),this.observer=new MutationObserver(()=>this.readOptions()),this.observer.observe(this,{childList:!0,subtree:!0,characterData:!0}),document.addEventListener("click",this.onOutsideClick),document.addEventListener("keydown",this.onKeydown),this.addEventListener("keydown",this.onOwnKeydown)}disconnectedCallback(){super.disconnectedCallback(),this.observer?.disconnect(),document.removeEventListener("click",this.onOutsideClick),document.removeEventListener("keydown",this.onKeydown),this.removeEventListener("keydown",this.onOwnKeydown),this.pin?.release(),this.pin=void 0}readOptions(){this.options=[...this.querySelectorAll("option")].map(e=>({value:e.getAttribute("value")??e.textContent?.trim()??"",label:e.textContent?.trim()??""}))}labelFor(e){return this.options.find(t=>t.value===e)?.label??e}visible(){let e=this.options;if(this.multiple){let i=new Set(this.values);e=e.filter(a=>!i.has(a.value))}if(!this.filter)return{rows:e,more:0};let t=this.query.trim().toLowerCase();if(t){let i=e.filter(l=>l.label.toLowerCase().includes(t)||l.value.toLowerCase().includes(t)),a=l=>l.label.toLowerCase().startsWith(t)||l.value.toLowerCase().startsWith(t);e=[...i.filter(a),...i.filter(l=>!a(l))]}return{rows:e.slice(0,Pt),more:Math.max(0,e.length-Pt)}}onFilterInput(e){this.query=e.target.value;let t=this.query.trim().toLowerCase(),{rows:i}=this.visible();this.active=t?this.free?i.findIndex(a=>a.label.toLowerCase()===t||a.value.toLowerCase()===t):0:-1}select(e){if(this.multiple){let t=this.values,i=e.value.replace(/,/g," ");t.includes(i)||(this.values=[...t,i]),this.query="",this.active=-1}else this.value=e.value,this.open=!1;this.syncHiddenInputs(),this.commit()}unpick(e){let t=this.values;t.length<=this.min||(this.values=t.filter(i=>i!==e),this.syncHiddenInputs(),this.commit())}move(e,t){let i=this.values;if(e===t||t<0||t>=i.length)return!1;let[a]=i.splice(e,1);return i.splice(t,0,a),this.values=i,!0}onPillKeydown(e,t){let i=e.key==="ArrowLeft"||e.key==="ArrowUp",a=e.key==="ArrowRight"||e.key==="ArrowDown";if(e.altKey&&(i||a)){e.preventDefault(),e.stopPropagation();let l=t+(i?-1:1);this.move(t,l)&&(this.refocus=l,this.syncHiddenInputs(),this.commit())}else if(e.key==="Delete"||e.key==="Backspace"){e.preventDefault(),e.stopPropagation();let l=this.values;if(l.length<=this.min)return;this.refocus=Math.min(t,l.length-2),this.unpick(l[t])}}commit(){this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value,values:this.values},bubbles:!0}))}syncHiddenInputs(){if(!this.name)return;let e=this.multiple?this.values:[this.value];for(;this.hiddenInputs.length>e.length;)this.hiddenInputs.pop()?.remove();for(;this.hiddenInputs.length<e.length;){let t=document.createElement("input");t.type="hidden",t.name=this.name,this.appendChild(t),this.hiddenInputs.push(t)}e.forEach((t,i)=>this.hiddenInputs[i].value=t)}willUpdate(e){e.has("open")&&this.open&&(this.query="",this.active=this.multiple?-1:this.visible().rows.findIndex(t=>t.value===this.value))}updated(e){if(this.syncHiddenInputs(),e.has("open")?this.open?this.showMenu():this.hideMenu():this.open&&this.pin?.update(),this.open&&e.has("active")&&this.renderRoot.querySelector(".item.active")?.scrollIntoView({block:"nearest"}),this.refocus!==void 0){let t=this.renderRoot.querySelectorAll(".pill");t[Math.max(0,Math.min(this.refocus,t.length-1))]?.focus(),this.refocus=void 0}}showMenu(){this.pin=ae(this.menu,this.trigger,{matchWidth:!0}),this.filter&&this.renderRoot.querySelector(".filter")?.focus()}hideMenu(){this.pin?.release(),this.pin=void 0}chevron(){return C`<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>`}pills(){let e=this.values;if(!e.length)return C`<span class="text placeholder">${this.placeholder}</span>`;let t=e.length<=this.min,i=e.length>1;return C`<span class="pills"
            >${e.map((a,l)=>C`<span
                    part="pill"
                    class="pill ${this.dragFrom===l?"dragging":""}"
                    tabindex="0"
                    draggable=${i?"true":"false"}
                    aria-label=${i?`${this.labelFor(a)}, ${l+1} of ${e.length}. Alt+arrow keys reorder.`:this.labelFor(a)}
                    @keydown=${s=>this.onPillKeydown(s,l)}
                    @click=${s=>s.stopPropagation()}
                    @dragstart=${s=>{this.dragFrom=l,this.dragMoved=!1,s.dataTransfer?.setData("text/plain",a),s.dataTransfer&&(s.dataTransfer.effectAllowed="move"),this.requestUpdate()}}
                    @dragover=${s=>{this.dragFrom!==void 0&&(s.preventDefault(),this.move(this.dragFrom,l)&&(this.dragFrom=l,this.dragMoved=!0))}}
                    @dragend=${()=>{this.dragFrom=void 0,this.dragMoved&&(this.dragMoved=!1,this.syncHiddenInputs(),this.commit()),this.requestUpdate()}}
                    ><span title=${this.labelFor(a)}>${this.labelFor(a)}</span
                    ><button
                        type="button"
                        part="pill-remove"
                        class="pill-remove"
                        aria-label="Remove ${this.labelFor(a)}"
                        ?disabled=${t}
                        @click=${s=>{s.stopPropagation(),this.unpick(a)}}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                    </button></span
                >`)}</span
        >`}render(){let t=this.options.find(c=>c.value===this.value)?.label??(this.free?this.value:""),{rows:i,more:a}=this.visible(),l=this.query.trim(),s=new Set(this.values);return C`
            ${this.multiple?C`<div
                      part="trigger"
                      class="trigger ${this.open?"open":""}"
                      role="combobox"
                      tabindex="0"
                      aria-haspopup="listbox"
                      aria-expanded=${this.open}
                      aria-label=${this.label||this.placeholder}
                      @click=${()=>this.open=!this.open}
                  >
                      ${this.pills()}${this.chevron()}
                  </div>`:C`<button
                      type="button"
                      part="trigger"
                      class="trigger ${this.open?"open":""}"
                      aria-haspopup="listbox"
                      aria-expanded=${this.open}
                      aria-label=${this.label||this.placeholder}
                      @click=${()=>this.open=!this.open}
                  >
                      ${t?C`<span class="text" title=${t}>${t}</span>`:C`<span class="text placeholder">${this.placeholder}</span>`}${this.chevron()}
                  </button>`}
            <div part="menu" class="menu ${this.open?"open":""}" popover="manual">
                ${this.filter?C`<input
                          part="filter"
                          class="filter"
                          type="text"
                          autocomplete="off"
                          spellcheck="false"
                          placeholder=${this.free?"Filter or type a value\u2026":"Filter\u2026"}
                          aria-label="Filter options"
                          .value=${this.query}
                          @input=${this.onFilterInput}
                      />`:Ie}
                <div class="list" role="listbox" aria-multiselectable=${this.multiple?"true":"false"}>
                    ${i.map((c,p)=>C`<button
                            type="button"
                            part="item"
                            class="item ${s.has(c.value)?"selected":""} ${p===this.active?"active":""}"
                            role="option"
                            aria-selected=${s.has(c.value)}
                            title=${c.label}
                            @click=${()=>this.select(c)}
                        >
                            ${c.label}
                        </button>`)}
                    ${a?C`<div class="note">${a} more — keep typing to narrow</div>`:Ie}
                    ${this.filter&&l&&(this.free?this.active<0:!i.length)?C`<div class="note">${this.free?`Enter uses \u201C${l}\u201D`:"No match"}</div>`:Ie}
                    ${this.multiple&&!i.length&&!l?C`<div class="note">Nothing left to pick</div>`:Ie}
                </div>
            </div>
        `}};x.styles=[Go`
            /* the page's box-sizing reset does not pierce the shadow root; without
               this the menu's min-width:100% ends up wider than the trigger */
            *,
            *::before,
            *::after {
                box-sizing: border-box;
            }

            :host {
                display: inline-flex;
                position: relative;
                /* a narrow host (a side panel, a toolbar) shrinks the select and
                   ellipsizes its label instead of wrapping onto a second row */
                min-width: 0;
                max-width: 100%;
            }

            /* the trigger's density: tl-shell-compact sets these for a panel-width
               host, [compact] for one crowded control on any page */
            :host([compact]) {
                --tl-select-pad: 3px 6px;
                --tl-select-chev: 11px;
            }

            .trigger {
                display: inline-flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                width: 100%;
                /* a floor when there is room, never a reason to overflow */
                min-width: min(130px, 100%);
                padding: var(--tl-select-pad, 6px 10px);
                border-radius: var(--radius);
                border: 1px solid var(--border);
                /* match the light-DOM form controls (--bg), not the raised card */
                background: var(--tl-select-bg, var(--bg));
                color: var(--text);
                font: inherit;
                font-size: 0.85rem;
                text-align: left;
                cursor: pointer;
                transition:
                    border-color var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    box-shadow var(--tl-dur, 0.2s) var(--tl-ease, ease);
            }

            :host([compact]) .trigger {
                gap: 4px;
                min-width: min(64px, 100%);
            }

            .trigger:hover,
            .trigger:focus-visible,
            .trigger.open {
                outline: none;
                border-color: var(--tl-accent, var(--accent));
            }

            .trigger:focus-visible {
                box-shadow: var(--focus-ring);
            }

            .text {
                min-width: 0;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }

            .trigger .placeholder {
                color: var(--text-muted);
            }

            .chev {
                width: var(--tl-select-chev, 14px);
                height: var(--tl-select-chev, 14px);
                flex-shrink: 0;
                color: var(--text-muted);
                transition: transform 0.15s;
            }

            .trigger.open .chev {
                transform: rotate(180deg);
            }

            /* multiple: the picks live in the trigger as removable pills, which
               wrap — the control grows downward instead of clipping the list */
            .pills {
                display: flex;
                flex-wrap: wrap;
                gap: 4px;
                min-width: 0;
            }

            .pill {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                max-width: 100%;
                padding: 1px 4px 1px 7px;
                border-radius: 999px;
                background: var(--tl-accent-soft, var(--accent-soft));
                color: var(--tl-accent, var(--accent));
                font-size: 0.78rem;
                line-height: 1.5;
            }

            .pill:focus-visible {
                outline: none;
                box-shadow: var(--focus-ring);
            }

            .pill[draggable="true"] {
                cursor: grab;
            }

            .pill.dragging {
                opacity: 0.5;
            }

            .pill > span {
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }

            .pill-remove {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                width: 14px;
                height: 14px;
                padding: 0;
                border: none;
                border-radius: 999px;
                background: none;
                color: inherit;
                font: inherit;
                cursor: pointer;
                opacity: 0.7;
            }

            .pill-remove:hover {
                opacity: 1;
                background: var(--bg-hover);
            }

            .pill-remove[disabled] {
                display: none;
            }

            .pill-remove svg {
                width: 10px;
                height: 10px;
            }

            /* the menu renders in the top layer (native popover) and is positioned
               against the viewport, so an overflow:auto ancestor — a scrolling
               table, a .tl-dialog — can neither clip it nor inherit its height.
               display:none when closed keeps it out of layout entirely: an
               absolutely-laid-out closed menu used to inflate the scrollHeight of
               whatever contained it and paint a phantom scrollbar. anchor() caps
               its width at the viewport; long labels ellipsize. */
            .menu {
                position: fixed;
                margin: 0;
                inset: auto;
                z-index: 60;
                display: none;
                flex-direction: column;
                gap: 2px;
                padding: 4px;
                max-height: min(260px, 60vh);
                overflow: hidden;
                background: var(--tl-select-bg, var(--bg));
                border: 1px solid var(--tl-accent, var(--accent));
                border-radius: var(--radius);
                box-shadow: var(--shadow);
            }

            .menu.open {
                display: flex;
                opacity: 1;
                transform: none;
                transition: opacity 0.12s ease, transform 0.12s ease;
            }

            @starting-style {
                .menu.open {
                    opacity: 0;
                    transform: translateY(-4px);
                }
            }

            /* the filter box stays put; only the option list scrolls */
            .list {
                display: flex;
                flex-direction: column;
                gap: 2px;
                min-height: 0;
                overflow-y: auto;
            }

            .filter {
                flex-shrink: 0;
                margin: 0 0 4px;
                padding: 5px 8px;
                border: 1px solid var(--border);
                border-radius: var(--radius-sm, 6px);
                background: var(--bg-dim);
                color: var(--text);
                font: inherit;
                font-size: 0.85rem;
                outline: none;
            }

            .filter:focus {
                border-color: var(--tl-accent, var(--accent));
            }

            .item {
                flex-shrink: 0;
                padding: 6px 10px;
                border: none;
                border-radius: calc(var(--radius) - 4px);
                background: none;
                color: var(--text);
                font: inherit;
                font-size: 0.85rem;
                text-align: left;
                cursor: pointer;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }

            .item:hover,
            .item.active {
                background: var(--bg-hover);
            }

            .item.selected {
                background: var(--tl-accent-soft, var(--accent-soft));
                color: var(--tl-accent, var(--accent));
            }

            .note {
                padding: 6px 10px;
                color: var(--text-muted);
                font-size: 0.8rem;
            }
        `,h],r([U()],x.prototype,"name",2),r([U()],x.prototype,"value",2),r([U()],x.prototype,"placeholder",2),r([U()],x.prototype,"label",2),r([U({type:Boolean})],x.prototype,"filter",2),r([U({type:Boolean})],x.prototype,"free",2),r([U({type:Boolean})],x.prototype,"multiple",2),r([U({type:Number})],x.prototype,"min",2),r([U({type:Boolean,reflect:!0})],x.prototype,"compact",2),r([Oe()],x.prototype,"open",2),r([Oe()],x.prototype,"options",2),r([Oe()],x.prototype,"query",2),r([Oe()],x.prototype,"active",2),r([Dt(".trigger")],x.prototype,"trigger",2),r([Dt(".menu")],x.prototype,"menu",2),x=r([Xo("teals-select")],x);var er=["DEBUG","INFO","WARNING","ERROR","CRITICAL"],A=class extends Zo{constructor(){super(...arguments);this.src="";this.poll=0;this.boxed=!1;this.heading="Log";this.entries=[];this.level="";this.follow=!0;this.error="";this.onVisibilityHint=()=>{requestAnimationFrame(()=>this.visible?this.start():this.stop())}}connectedCallback(){super.connectedCallback(),document.addEventListener("tab-change",this.onVisibilityHint),this.visible&&this.start()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("tab-change",this.onVisibilityHint),this.stop()}get visible(){return this.offsetParent!==null}start(){this.refresh(),this.stop(),this.poll>0&&(this.timer=window.setInterval(()=>this.refresh(),this.poll*1e3))}stop(){this.timer!==void 0&&(window.clearInterval(this.timer),this.timer=void 0)}async refresh(){if(this.src)try{let e=await fetch(this.src);if(!e.ok)throw new Error(`${e.status} ${e.statusText}`);let t=await e.json();this.entries=Array.isArray(t)?t:t.entries??[],this.error=""}catch(e){this.error=e instanceof Error?e.message:String(e)}}updated(){if(!this.follow)return;let e=this.renderRoot.querySelector(".wrap");e&&(e.scrollTop=e.scrollHeight)}onFilter(e){this.level=e.detail.value}onFollowToggle(e){this.follow=e.target.active}renderLine(e){return!e.time&&!e.level&&!e.source?se`<div class="line raw"><span class="message">${e.message}</span></div>`:se`<div class="line">
            <span class="time">${e.time}</span>
            <span class="level ${e.level??""}">${e.level}</span>
            <span class="source">${e.source}</span>
            <span class="message">${e.message}</span>
        </div>`}render(){let e=this.level?this.entries.filter(t=>t.level===this.level):this.entries;return se`
            <header>
                ${this.boxed?se`<span class="heading">${this.heading}</span>`:null}
                <span class="spacer"></span>
                <teals-select label="Filter log level" .value=${this.level} @change=${this.onFilter}>
                    <option value="">All levels</option>
                    ${er.map(t=>se`<option value=${t}>${t}</option>`)}
                </teals-select>
                <teals-icon-button
                    toggle
                    ?active=${this.follow}
                    label="Follow tail"
                    @toggle-change=${this.onFollowToggle}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="3" x2="12" y2="15" /><polyline points="6 9 12 15 18 9" /><line x1="5" y1="21" x2="19" y2="21" /></svg>
                </teals-icon-button>
                <teals-icon-button label="Refresh" @click=${this.refresh}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" /></svg>
                </teals-icon-button>
            </header>
            <div class="wrap">
                ${this.error?se`<div class="error">Failed to load log: ${this.error}</div>`:e.length?e.map(t=>this.renderLine(t)):se`<div class="empty">No log entries.</div>`}
            </div>
        `}};A.styles=[Qo`
            :host {
                display: flex;
                flex-direction: column;
                flex: 1;
                min-height: 0;
                gap: 10px;
            }

            header {
                display: flex;
                align-items: center;
                gap: 10px;
            }

            .spacer {
                flex: 1;
            }

            .wrap {
                overflow: auto;
                flex: 1;
                min-height: 0;
                border: 1px solid var(--border);
                border-radius: var(--radius);
                background: var(--tl-panel-body-bg, var(--bg-dim));
                font-family: ui-monospace, "Cascadia Code", monospace;
                font-size: 0.78rem;
            }

            .line {
                display: grid;
                grid-template-columns: auto auto auto 1fr;
                gap: 0 14px;
                padding: 5px 10px;
                border-bottom: 1px solid var(--border);
                white-space: pre-wrap;
                word-break: break-word;
            }

            .line.raw {
                grid-template-columns: 1fr;
            }

            /* narrow: the message column would be squeezed to a couple of
               characters between three fixed ones, so the metadata takes a line of
               its own and the message gets the full width underneath */
            @media (max-width: 720px) {
                .line {
                    grid-template-columns: auto auto 1fr;
                    gap: 0 8px;
                    padding: 5px 8px;
                }

                .message {
                    grid-column: 1 / -1;
                    margin-top: 2px;
                }
            }

            .line:last-child {
                border-bottom: 0;
            }

            .time,
            .source {
                color: var(--text-muted);
                white-space: nowrap;
            }

            .level {
                font-weight: 700;
                white-space: nowrap;
            }

            .level.DEBUG { color: var(--text-muted); }
            .level.INFO { color: var(--tl-accent, var(--accent)); }
            .level.WARNING { color: var(--warn); }
            .level.ERROR, .level.CRITICAL { color: var(--danger); }

            .empty,
            .error {
                padding: 12px;
                color: var(--text-muted);
            }

            .error {
                color: var(--danger);
            }

            /* boxed: the tl-card look with the controls in the header line — a
               lit header bar over a sunken body well, the same split .tl-card
               uses. Retarget with --tl-panel-header-bg / --tl-panel-body-bg. */
            :host([boxed]) {
                gap: 0;
                border: 1px solid var(--border);
                border-radius: var(--radius);
                background: var(--tl-panel-header-bg, var(--bg-header));
                overflow: hidden;
            }

            :host([boxed]) header {
                padding: 8px 14px;
                border-bottom: 1px solid var(--border);
                background: var(--tl-panel-header-bg, var(--bg-header));
            }

            .heading {
                font-weight: 600;
                font-size: 0.9rem;
            }

            :host([boxed]) .wrap {
                border: 0;
                border-radius: 0;
                background: var(--tl-panel-body-bg, var(--bg-dim));
            }
        `,h],r([Re()],A.prototype,"src",2),r([Re({type:Number})],A.prototype,"poll",2),r([Re({type:Boolean,reflect:!0})],A.prototype,"boxed",2),r([Re()],A.prototype,"heading",2),r([qe()],A.prototype,"entries",2),r([qe()],A.prototype,"level",2),r([qe()],A.prototype,"follow",2),r([qe()],A.prototype,"error",2),A=r([Jo("teals-log-view")],A);import{css as tr,html as or,LitElement as rr}from"./lit-vendor.js";import{customElement as ir,property as it}from"./lit-vendor.js";var Q=class extends rr{constructor(){super(...arguments);this.value=0;this.max=100;this.indeterminate=!1}render(){let e=this.max>0?Math.min(100,Math.max(0,this.value/this.max*100)):0;return or`<div
            class="track"
            role="progressbar"
            aria-valuemin="0"
            aria-valuemax=${this.max}
            aria-valuenow=${this.indeterminate?"":this.value}
        >
            <div class="fill" style=${this.indeterminate?"":`width: ${e}%`}></div>
        </div>`}};Q.styles=[tr`
            :host {
                display: block;
            }

            .track {
                height: 6px;
                border-radius: 999px;
                background: var(--border);
                overflow: hidden;
            }

            .fill {
                height: 100%;
                border-radius: 999px;
                background: var(--tl-accent, var(--accent));
                transition: width 0.2s ease;
            }

            :host([indeterminate]) .fill {
                width: 35%;
                animation: sweep 1.2s ease-in-out infinite;
            }

            @keyframes sweep {
                0% {
                    transform: translateX(-100%);
                }
                100% {
                    transform: translateX(300%);
                }
            }
        `,h],r([it({type:Number})],Q.prototype,"value",2),r([it({type:Number})],Q.prototype,"max",2),r([it({type:Boolean,reflect:!0})],Q.prototype,"indeterminate",2),Q=r([ir("teals-progress")],Q);import{html as nr,LitElement as ar}from"./lit-vendor.js";import{customElement as sr,property as ze}from"./lit-vendor.js";var Z=class extends ar{constructor(){super(...arguments);this.name="";this.placeholder="Search";this.value="";this.debounce=150}createRenderRoot(){return this}get input(){return this.querySelector("input")}focus(){this.input?.focus()}onInput(e){this.value=e.target.value,window.clearTimeout(this.timer),this.timer=window.setTimeout(()=>{this.dispatchEvent(new CustomEvent("search",{detail:{value:this.value},bubbles:!0}))},this.debounce)}render(){return nr`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg><input type="search" name=${this.name} placeholder=${this.placeholder} .value=${this.value} @input=${this.onInput} aria-label=${this.placeholder} />`}};r([ze()],Z.prototype,"name",2),r([ze()],Z.prototype,"placeholder",2),r([ze()],Z.prototype,"value",2),r([ze({type:Number})],Z.prototype,"debounce",2),Z=r([sr("teals-search")],Z);import{css as lr,html as nt,LitElement as cr}from"./lit-vendor.js";import{customElement as dr,property as Vt}from"./lit-vendor.js";for(let o of["--tl-dots-lit","--tl-dots-rest"])try{CSS.registerProperty({name:o,syntax:"<color>",inherits:!0,initialValue:"transparent"})}catch{}var jt=["flash","fade","wave","pulse"],pr={flash:"dots-flash",fade:"dots-bbl",wave:"dots-wave",pulse:"dots-pulse"},le=class extends cr{constructor(){super(...arguments);this.variant="";this.look="smooth";this.picked=jt[Math.floor(Math.random()*jt.length)]}render(){let e=this.variant||this.picked,t=this.look==="classic"?nt`<div class=${pr[e]}></div>`:nt`<div class="smooth ${e}"><span></span><span></span><span></span></div>`;return nt`<div role="status" aria-label="waiting">${t}</div>`}};le.styles=[lr`
            :host {
                --tl-dots-lit: var(--tl-dots-on, var(--tl-accent, var(--accent)));
                --tl-dots-rest: var(--tl-dots-off, var(--border-strong));
                display: inline-block;
                animation: appear 0.24s ease-in-out both;
            }

            @keyframes appear {
                from {
                    opacity: 0;
                }
                to {
                    opacity: 1;
                }
            }

            /* ================= classic ================= */

            /* flash — static dots, the lit one runs left to right and back */
            .dots-flash {
                width: 10px;
                height: 10px;
                margin: 0 20px;
                border-radius: 50%;
                background-color: var(--tl-dots-rest);
                box-shadow:
                    -20px 0 var(--tl-dots-lit),
                    20px 0 var(--tl-dots-rest);
                position: relative;
                animation: flash 0.8s linear infinite alternate;
            }

            @keyframes flash {
                0% {
                    background-color: var(--tl-dots-rest);
                    box-shadow:
                        -20px 0 var(--tl-dots-lit),
                        20px 0 var(--tl-dots-rest);
                }
                50% {
                    background-color: var(--tl-dots-lit);
                    box-shadow:
                        -20px 0 var(--tl-dots-rest),
                        20px 0 var(--tl-dots-rest);
                }
                100% {
                    background-color: var(--tl-dots-rest);
                    box-shadow:
                        -20px 0 var(--tl-dots-rest),
                        20px 0 var(--tl-dots-lit);
                }
            }

            /* fade (bblFadInOut) — the dots fade in and out, left to right */
            .dots-bbl,
            .dots-bbl:before,
            .dots-bbl:after {
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background-color: var(--tl-dots-lit);
                animation-fill-mode: both;
                animation: bblFadInOut 1.8s infinite ease-in-out;
            }

            .dots-bbl {
                margin: 0 20px;
                position: relative;
                transform: translateZ(0);
                animation-delay: -0.16s;
            }

            .dots-bbl:before,
            .dots-bbl:after {
                content: "";
                position: absolute;
                top: 0;
            }

            .dots-bbl:before {
                left: -20px;
                animation-delay: -0.32s;
            }

            .dots-bbl:after {
                left: 20px;
            }

            @keyframes bblFadInOut {
                0%,
                80%,
                100% {
                    background-color: transparent;
                }
                40% {
                    background-color: var(--tl-dots-lit);
                }
            }

            /* wave — the dots hop left to right; the element sits 20px low and
               draws its three dots 20px up, so the hop (-25px) has room above */
            .dots-wave {
                width: 10px;
                height: 10px;
                margin: 0 20px;
                border-radius: 50%;
                position: relative;
                top: 20px;
                box-shadow:
                    -20px -20px var(--tl-dots-rest),
                    0 -20px var(--tl-dots-rest),
                    20px -20px var(--tl-dots-rest);
                animation: wave 1.3s ease-in-out infinite;
            }

            /* 2% & 98%: symmetric pause for the left/right dot; -25px is the height of the jump */
            @keyframes wave {
                0%,
                2%,
                98%,
                100% {
                    box-shadow:
                        -20px -20px var(--tl-dots-rest),
                        0 -20px var(--tl-dots-rest),
                        20px -20px var(--tl-dots-rest);
                }
                30% {
                    box-shadow:
                        -20px -25px var(--tl-dots-lit),
                        0 -20px var(--tl-dots-rest),
                        20px -20px var(--tl-dots-rest);
                }
                50% {
                    box-shadow:
                        -20px -20px var(--tl-dots-rest),
                        0 -25px var(--tl-dots-lit),
                        20px -20px var(--tl-dots-rest);
                }
                70% {
                    box-shadow:
                        -20px -20px var(--tl-dots-rest),
                        0 -20px var(--tl-dots-rest),
                        20px -25px var(--tl-dots-lit);
                }
            }

            /* pulse (new, built the classic way) — box-shadows laid out like wave; a negative
               spread shrinks a resting dot to 72% (7.2px), the lit one swells to
               full size, left to right */
            .dots-pulse {
                width: 10px;
                height: 10px;
                margin: 0 20px;
                border-radius: 50%;
                position: relative;
                top: 20px;
                box-shadow:
                    -20px -20px 0 -1.4px var(--tl-dots-rest),
                    0 -20px 0 -1.4px var(--tl-dots-rest),
                    20px -20px 0 -1.4px var(--tl-dots-rest);
                animation: pulse 1.4s ease-in-out infinite;
            }

            @keyframes pulse {
                0%,
                85%,
                100% {
                    box-shadow:
                        -20px -20px 0 -1.4px var(--tl-dots-rest),
                        0 -20px 0 -1.4px var(--tl-dots-rest),
                        20px -20px 0 -1.4px var(--tl-dots-rest);
                }
                25% {
                    box-shadow:
                        -20px -20px 0 0 var(--tl-dots-lit),
                        0 -20px 0 -1.4px var(--tl-dots-rest),
                        20px -20px 0 -1.4px var(--tl-dots-rest);
                }
                45% {
                    box-shadow:
                        -20px -20px 0 -1.4px var(--tl-dots-rest),
                        0 -20px 0 0 var(--tl-dots-lit),
                        20px -20px 0 -1.4px var(--tl-dots-rest);
                }
                65% {
                    box-shadow:
                        -20px -20px 0 -1.4px var(--tl-dots-rest),
                        0 -20px 0 -1.4px var(--tl-dots-rest),
                        20px -20px 0 0 var(--tl-dots-lit);
                }
            }

            /* ================= smooth ================= */

            .smooth {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                height: 1em;
            }

            .smooth span {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: var(--tl-dots-lit);
                /* the animated properties never touch layout or paint */
                will-change: transform, opacity;
            }

            /* pulse — each dot breathes in turn */
            .smooth.pulse span {
                animation: s-pulse 1.4s ease-in-out infinite both;
            }

            @keyframes s-pulse {
                0%,
                70%,
                100% {
                    opacity: 0.3;
                    transform: scale(0.72);
                }
                35% {
                    opacity: 1;
                    transform: scale(1);
                }
            }

            /* wave — a swell travels along the row */
            .smooth.wave span {
                animation: s-wave 1.3s ease-in-out infinite both;
            }

            @keyframes s-wave {
                0%,
                60%,
                100% {
                    opacity: 0.35;
                    transform: translateY(0);
                }
                30% {
                    opacity: 1;
                    transform: translateY(-4px);
                }
            }

            /* fade — the row lights up left to right */
            .smooth.fade span {
                animation: s-fade 1.6s ease-in-out infinite both;
            }

            @keyframes s-fade {
                0%,
                65%,
                100% {
                    opacity: 0.25;
                }
                30% {
                    opacity: 1;
                }
            }

            /* the stagger comes after the variants: the animation shorthand above
               resets animation-delay, and at equal specificity the later rule wins */
            .smooth span:nth-child(2) {
                animation-delay: 0.16s;
            }

            .smooth span:nth-child(3) {
                animation-delay: 0.32s;
            }

            /* flash — one light runs left to right and back. Not a stagger: each dot
               has its own keyframes on one shared clock, so the delays are undone */
            .smooth.flash span {
                animation: 0.8s ease-in-out infinite alternate both;
                animation-delay: 0s;
            }

            .smooth.flash span:nth-child(1) {
                animation-name: s-flash-1;
            }

            .smooth.flash span:nth-child(2) {
                animation-name: s-flash-2;
                animation-delay: 0s;
            }

            .smooth.flash span:nth-child(3) {
                animation-name: s-flash-3;
                animation-delay: 0s;
            }

            @keyframes s-flash-1 {
                0% {
                    opacity: 1;
                }
                50%,
                100% {
                    opacity: 0.3;
                }
            }

            @keyframes s-flash-2 {
                0%,
                100% {
                    opacity: 0.3;
                }
                50% {
                    opacity: 1;
                }
            }

            @keyframes s-flash-3 {
                0%,
                50% {
                    opacity: 0.3;
                }
                100% {
                    opacity: 1;
                }
            }

            /* the framework zeroes its motion tokens here, so follow suit: resting dots, no motion */
            @media (prefers-reduced-motion: reduce) {
                :host,
                .dots-flash,
                .dots-bbl,
                .dots-bbl:before,
                .dots-bbl:after,
                .dots-wave,
                .dots-pulse,
                .smooth span {
                    animation: none !important;
                }

                .dots-bbl,
                .dots-bbl:before,
                .dots-bbl:after {
                    background-color: var(--tl-dots-rest);
                }

                .smooth span {
                    opacity: 0.6;
                }
            }
        `,h],r([Vt()],le.prototype,"variant",2),r([Vt({reflect:!0})],le.prototype,"look",2),le=r([dr("teals-dots")],le);import{css as hr,html as Bt,LitElement as ur,nothing as mr}from"./lit-vendor.js";import{customElement as vr,property as at,state as Kt}from"./lit-vendor.js";var O=class extends ur{constructor(){super(...arguments);this.sender="assistant";this.label="";this.streaming=!1;this.hasActions=!1;this.empty=!0}disconnectedCallback(){super.disconnectedCallback(),this.unwatch()}willUpdate(e){e.has("streaming")&&(this.streaming?(this.checkEmpty(),this.observer=new MutationObserver(()=>this.checkEmpty()),this.observer.observe(this,{childList:!0,subtree:!0,characterData:!0})):this.unwatch())}unwatch(){this.observer?.disconnect(),this.observer=void 0}checkEmpty(){this.empty=![...this.childNodes].some(e=>!(e instanceof Element&&e.slot==="actions")&&(e.textContent?.trim()||e instanceof Element&&e.querySelector("img, svg, video, canvas")))}onActionsSlotChange(e){this.hasActions=e.target.assignedElements().length>0}render(){let e=this.label||(this.sender==="user"?"You":"Assistant");return Bt`<div class="bubble">
            <div class="label">${e}</div>
            <slot></slot>
            ${this.streaming?Bt`<teals-dots
                      class="wait"
                      look=${this.empty?"classic":"smooth"}
                      variant=${this.empty?"":"pulse"}
                  ></teals-dots>`:mr}
            <div class="actions" ?hidden=${!this.hasActions||this.streaming}>
                <slot name="actions" @slotchange=${this.onActionsSlotChange}></slot>
            </div>
        </div>`}};O.styles=[hr`
            :host {
                display: flex;
                margin: 0 0 10px;
            }

            :host([sender="user"]) {
                justify-content: flex-end;
            }

            .bubble {
                max-width: 80%;
                padding: 8px 14px 10px;
                border-radius: var(--radius);
                background: var(--bg);
                border: 1px solid var(--border);
                color: var(--text);
                overflow-wrap: break-word;
            }

            :host([sender="user"]) .bubble {
                background: var(--tl-accent-soft, var(--accent-soft));
                border-color: var(--tl-accent-soft, var(--accent-soft));
            }

            .label {
                font-size: 0.8rem;
                font-weight: 600;
                margin-bottom: 2px;
                color: var(--text-muted);
            }

            :host([sender="user"]) .label {
                color: var(--tl-accent, var(--accent));
            }

            .actions {
                display: flex;
                gap: 6px;
                margin-top: 8px;
            }

            /* accent-outlined action buttons on the tinted user bubble */
            :host([sender="user"]) .actions {
                --tl-icon-btn-color: var(--tl-accent, var(--accent));
                --tl-icon-btn-border: color-mix(in srgb, var(--tl-accent, var(--accent)) 60%, var(--bg));
                --tl-icon-btn-hover-bg: var(--tl-accent-soft, var(--accent-soft));
                --tl-icon-btn-hover-color: var(--tl-accent, var(--accent));
            }

            .actions[hidden] {
                display: none;
            }

            .wait {
                display: block;
                margin-top: 4px;
            }

            /* the classic look draws its dots 20px above its own box */
            .wait[look="classic"] {
                margin: 22px 0 4px;
            }
        `,h],r([at({reflect:!0})],O.prototype,"sender",2),r([at()],O.prototype,"label",2),r([at({type:Boolean,reflect:!0})],O.prototype,"streaming",2),r([Kt()],O.prototype,"hasActions",2),r([Kt()],O.prototype,"empty",2),O=r([vr("teals-chat-message")],O);import{css as fr,html as ye,LitElement as br}from"./lit-vendor.js";import{customElement as gr,property as T,state as xr}from"./lit-vendor.js";var k=class extends br{constructor(){super(...arguments);this.heading="";this.searchable=!1;this.searchPlaceholder="Filter";this.filter="";this.sortable=!1;this.sort="";this.direction="asc";this.emptyText="Nothing matches that filter.";this.boxed=!1;this.emptyVisible=!1}connectedCallback(){super.connectedCallback(),this.observer=new MutationObserver(()=>this.apply()),this.observe()}disconnectedCallback(){super.disconnectedCallback(),this.observer?.disconnect()}firstUpdated(){this.apply()}updated(e){(e.has("filter")||e.has("sort")||e.has("direction")||e.has("sortable"))&&this.apply()}observe(){this.observer?.observe(this,{childList:!0,subtree:!0})}get table(){return this.querySelector("table")}get rows(){return[...this.table?.tBodies[0]?.rows??[]]}headers(){return[...this.table?.tHead?.rows[0]?.cells??[]]}key(e){return e.dataset.key||(e.textContent??"").trim()}refresh(){this.apply()}setFilter(e){this.filter=e}onSearch(e){this.filter=e.target.value,this.dispatchEvent(new CustomEvent("table-filter",{detail:{value:this.filter,visible:this.rows.filter(t=>!t.hidden).length},bubbles:!0}))}onHeadClick(e){if(!this.sortable)return;let t=e.target.closest("th");if(!t||t.dataset.sort==="none"||!this.headers().includes(t))return;let i=this.key(t);this.direction=this.sort===i&&this.direction==="asc"?"desc":"asc",this.sort=i,this.dispatchEvent(new CustomEvent("table-sort",{detail:{key:i,direction:this.direction},bubbles:!0}))}cellValue(e,t){let i=e.cells[t];return(i?.dataset.value??i?.textContent??"").trim()}apply(){let e=this.table;if(!e)return;this.observer?.disconnect();let t=this.headers();for(let s of t){let c=this.sortable&&s.dataset.sort!=="none";c&&!s.hasAttribute("data-sort")&&s.setAttribute("data-sort",""),c&&this.key(s)===this.sort?s.setAttribute("aria-sort",this.direction==="asc"?"ascending":"descending"):s.removeAttribute("aria-sort")}let i=t.findIndex(s=>this.key(s)===this.sort&&s.dataset.sort!=="none");if(this.sortable&&i!==-1){let s=this.direction==="desc"?-1:1,c=this.rows.sort((g,b)=>{let m=this.cellValue(g,i),v=this.cellValue(b,i),f=Number(m),y=Number(v);return(m!==""&&v!==""&&!Number.isNaN(f)&&!Number.isNaN(y)?f-y:m.localeCompare(v,void 0,{numeric:!0,sensitivity:"base"}))*s}),p=e.tBodies[0];for(let g of c)p.appendChild(g)}let a=this.filter.trim().toLowerCase(),l=0;for(let s of this.rows){let c=!a||(s.textContent??"").toLowerCase().includes(a);s.hidden=!c,c&&l++}this.observer?.takeRecords(),this.observe(),this.emptyVisible=this.rows.length>0&&l===0}render(){let e=this.heading||this.searchable?ye`<header>
                      ${this.heading?ye`<span class="heading">${this.heading}</span>`:""}
                      <span class="spacer"></span>
                      ${this.searchable?ye`<input
                                type="search"
                                .value=${this.filter}
                                placeholder=${this.searchPlaceholder}
                                aria-label=${this.searchPlaceholder}
                                @input=${this.onSearch}
                            />`:""}
                  </header>`:"";return ye`${e}
            <div class="wrap" @click=${this.onHeadClick}><slot></slot></div>
            ${this.emptyVisible?ye`<div class="empty">${this.emptyText}</div>`:""}`}};k.styles=[fr`
            :host {
                display: flex;
                flex-direction: column;
                min-height: 0;
            }

            header {
                display: flex;
                align-items: center;
                gap: 10px;
                margin-bottom: 8px;
            }

            .heading {
                font-weight: 600;
                font-size: 0.9rem;
            }

            .spacer {
                flex: 1;
            }

            input {
                width: 180px;
                max-width: 40vw;
                padding: 5px 10px;
                border: 1px solid var(--border);
                border-radius: var(--radius-sm, 6px);
                background: var(--tl-select-bg, var(--bg-dim));
                color: var(--text);
                font: inherit;
                font-size: 0.85rem;
                transition:
                    border-color var(--tl-dur, 0.2s) var(--tl-ease, ease),
                    box-shadow var(--tl-dur, 0.2s) var(--tl-ease, ease);
            }

            input:focus {
                outline: none;
                border-color: var(--tl-accent, var(--accent));
                box-shadow: var(--focus-ring);
            }

            input::placeholder {
                color: var(--text-muted);
            }

            .wrap {
                flex: 1;
                min-height: 0;
                overflow: auto;
            }

            .empty {
                padding: 18px;
                text-align: center;
                color: var(--text-muted);
                font-size: 0.85rem;
            }

            /* boxed: the tl-card look — a lit header bar over the table well */
            :host([boxed]) {
                border: 1px solid var(--border);
                border-radius: var(--radius);
                background: var(--tl-panel-body-bg, var(--bg-dim));
                overflow: hidden;
            }

            :host([boxed]) header {
                margin-bottom: 0;
                padding: 6px 10px;
                border-bottom: 1px solid var(--border);
                background: var(--tl-panel-header-bg, var(--bg-header));
            }
        `,h],r([T()],k.prototype,"heading",2),r([T({type:Boolean})],k.prototype,"searchable",2),r([T({attribute:"search-placeholder"})],k.prototype,"searchPlaceholder",2),r([T()],k.prototype,"filter",2),r([T({type:Boolean})],k.prototype,"sortable",2),r([T()],k.prototype,"sort",2),r([T()],k.prototype,"direction",2),r([T({attribute:"empty-text"})],k.prototype,"emptyText",2),r([T({type:Boolean,reflect:!0})],k.prototype,"boxed",2),r([xr()],k.prototype,"emptyVisible",2),k=r([gr("teals-table")],k);import{css as yr,html as Ut,LitElement as wr,nothing as kr}from"./lit-vendor.js";import{customElement as Er,property as st,query as Lr,state as Cr}from"./lit-vendor.js";var S=6,R=class extends wr{constructor(){super(...arguments);this.text="";this.placement="top";this.disabled=!1;this.open=!1;this.show=()=>{this.open||!this.text||this.disabled||(this.open=!0,this.updateComplete.then(()=>{let e=this.bubble;if(e){try{e.showPopover()}catch{}this.position()}}))};this.hide=()=>{if(this.open){this.open=!1;try{this.bubble?.hidePopover()}catch{}}};this.onKeydown=e=>{this.open&&e.key==="Escape"&&this.hide()}}connectedCallback(){super.connectedCallback(),this.addEventListener("mouseenter",this.show),this.addEventListener("mouseleave",this.hide),this.addEventListener("focusin",this.show),this.addEventListener("focusout",this.hide),this.addEventListener("keydown",this.onKeydown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.show),this.removeEventListener("mouseleave",this.hide),this.removeEventListener("focusin",this.show),this.removeEventListener("focusout",this.hide),this.removeEventListener("keydown",this.onKeydown)}position(){let e=this.bubble;if(!e)return;let t=this.getBoundingClientRect(),i=e.getBoundingClientRect(),a=window.innerWidth,l=window.innerHeight,s=0,c=0;this.placement==="top"||this.placement==="bottom"?(s=this.placement==="top"?t.top-i.height-S:t.bottom+S,this.placement==="top"&&s<0?s=t.bottom+S:this.placement==="bottom"&&s+i.height>l&&(s=t.top-i.height-S),c=t.left+t.width/2-i.width/2):(c=this.placement==="left"?t.left-i.width-S:t.right+S,this.placement==="left"&&c<0?c=t.right+S:this.placement==="right"&&c+i.width>a&&(c=t.left-i.width-S),s=t.top+t.height/2-i.height/2),c=Math.max(S,Math.min(c,a-i.width-S)),s=Math.max(S,Math.min(s,l-i.height-S)),e.style.left=`${c}px`,e.style.top=`${s}px`}render(){return Ut`
            <slot></slot>
            ${this.text&&!this.disabled?Ut`<span class="bubble ${this.open?"open":""}" popover="manual" role="tooltip">${this.text}</span>`:kr}
        `}};R.styles=[yr`
            :host {
                position: relative;
                display: inline-flex;
            }

            .bubble {
                position: fixed;
                margin: 0;
                inset: auto;
                z-index: 70;
                max-width: 240px;
                width: max-content;
                padding: 5px 9px;
                border-radius: var(--radius);
                border: 1px solid var(--border);
                background: var(--bg-raised);
                color: var(--text);
                box-shadow: var(--shadow);
                font-size: 0.78rem;
                line-height: 1.35;
                text-align: left;
                white-space: normal;
                opacity: 0;
                transition: opacity 0.12s ease;
            }

            .bubble.open {
                opacity: 1;
            }
        `,h],r([st()],R.prototype,"text",2),r([st({reflect:!0})],R.prototype,"placement",2),r([st({type:Boolean})],R.prototype,"disabled",2),r([Cr()],R.prototype,"open",2),r([Lr(".bubble")],R.prototype,"bubble",2),R=r([Er("teals-tooltip")],R);import{css as Mr,html as $r,LitElement as Hr}from"./lit-vendor.js";import{customElement as Ar,property as Sr,query as Tt,state as Nr}from"./lit-vendor.js";var W=class extends Hr{constructor(){super(...arguments);this.placement="bottom-start";this.open=!1;this.onTriggerClick=e=>{this.open?this.hide():this.show(e.detail===0)};this.onPanelClick=e=>{let t=e.target.closest?.(".tl-menu-item");t&&t.matches("button, a")&&!t.hasAttribute("data-keep-open")&&this.hide()};this.onOutsideClick=e=>{this.open&&!e.composedPath().includes(this)&&this.hide()};this.onKeydown=e=>{if(this.open){if(e.key==="Escape"){let t=this.contains(document.activeElement);if(this.hide(),t){let i=this.querySelector("[slot=trigger]");(i?.shadowRoot?.querySelector("button, a")??i)?.focus()}return}(this.contains(document.activeElement)||e.composedPath().includes(this))&&this.moveFocus(e)}}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.onOutsideClick),document.addEventListener("keydown",this.onKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this.onOutsideClick),document.removeEventListener("keydown",this.onKeydown),this.pin?.release()}show(e=!1){this.open||(this.open=!0,this.updateComplete.then(()=>{this.pin=ae(this.panel,this.anchor,{placement:this.placement}),e&&this.menuItems()[0]?.focus(),this.dispatchEvent(new CustomEvent("popover-toggle",{detail:{open:!0},bubbles:!0}))}))}hide(){this.open&&(this.open=!1,this.pin?.release(),this.pin=void 0,this.dispatchEvent(new CustomEvent("popover-toggle",{detail:{open:!1},bubbles:!0})))}toggle(){this.open?this.hide():this.show()}menuItems(){return[...this.querySelectorAll(":scope > .tl-menu .tl-menu-item, :scope > .tl-menu-item")].filter(e=>!e.matches(":disabled, [aria-disabled='true']")&&e.getClientRects().length>0)}moveFocus(e){let t=this.menuItems();if(!t.length)return;let i=t.indexOf(document.activeElement),a=-1;e.key==="ArrowDown"?a=i<0?0:(i+1)%t.length:e.key==="ArrowUp"?a=i<=0?t.length-1:i-1:e.key==="Home"?a=0:e.key==="End"&&(a=t.length-1),!(a<0)&&(e.preventDefault(),t[a].focus())}render(){return $r`
            <span class="anchor" @click=${this.onTriggerClick}>
                <slot name="trigger"></slot>
            </span>
            <div class="panel ${this.open?"open":""}" popover="manual" role="dialog" @click=${this.onPanelClick}>
                <slot></slot>
            </div>
        `}};W.styles=[Mr`
            :host {
                display: inline-flex;
                position: relative;
            }

            .anchor {
                display: inline-flex;
            }

            .panel {
                position: fixed;
                margin: 0;
                inset: auto;
                z-index: 60;
                min-width: 160px;
                max-height: min(70vh, 420px);
                overflow: auto;
                padding: 6px;
                background: var(--bg-raised);
                border: 1px solid var(--tl-accent, var(--accent));
                border-radius: var(--radius);
                box-shadow: var(--shadow);
                color: var(--text);
                opacity: 0;
                transform: translateY(-4px);
                transition: opacity 0.12s ease, transform 0.12s ease;
            }

            .panel:popover-open {
                opacity: 1;
                transform: none;
            }

            /* fallback for engines without :popover-open */
            .panel.open {
                opacity: 1;
                transform: none;
            }
        `,h],r([Sr()],W.prototype,"placement",2),r([Nr()],W.prototype,"open",2),r([Tt(".anchor")],W.prototype,"anchor",2),r([Tt(".panel")],W.prototype,"panel",2),W=r([Ar("teals-popover")],W);import{css as Fr,html as Ir,LitElement as Or,svg as Rr}from"./lit-vendor.js";import{customElement as qr,property as De}from"./lit-vendor.js";var zr="(max-width: 900px)",_=class extends Or{constructor(){super(...arguments);this.active="";this.collapsed=!1;this.open=!1;this.label="Main";this.titled=new WeakSet;this.onClick=e=>{let t=e.target.closest?.(".tl-nav-item");if(!t||!this.contains(t))return;if(t.matches(".tl-nav-sub > summary")&&this.collapsed&&!matchMedia(zr).matches){this.toggleCollapsed(!1);return}if(t.tagName==="SUMMARY")return;let i=t.dataset.panel;i&&(this.active=i,this.dispatchEvent(new CustomEvent("tab-change",{detail:{panel:i},bubbles:!0}))),this.open&&this.toggleDrawer(!1)};this.onKeydown=e=>{e.key==="Escape"&&this.open&&this.toggleDrawer(!1)}}connectedCallback(){super.connectedCallback(),this.collapsed=localStorage.getItem(z("sidenav"))==="rail",this.addEventListener("click",this.onClick),document.addEventListener("keydown",this.onKeydown),window.dispatchEvent(new CustomEvent("teals-sidenav-change"))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this.onClick),document.removeEventListener("keydown",this.onKeydown),window.dispatchEvent(new CustomEvent("teals-sidenav-change"))}firstUpdated(){let e=this.panelItems();e.length&&!this.active&&(this.active=e[0].dataset.panel??""),!e.length&&!this.querySelector(".tl-nav-item[aria-current]")&&this.markCurrentLink();for(let t of this.querySelectorAll("details.tl-nav-sub"))t.querySelector(":scope > :not(summary)[aria-current]")&&(t.open=!0)}updated(){this.syncPanels(),this.syncTitles()}toggleDrawer(e){let t=e??!this.open;t!==this.open&&(this.open=t,this.dispatchEvent(new CustomEvent("drawer-toggle",{detail:{open:t},bubbles:!0})),t&&this.updateComplete.then(()=>{(this.querySelector(".tl-nav-item[aria-current]")??this.querySelector(".tl-nav-item"))?.focus()}))}toggleCollapsed(e){this.collapsed=e??!this.collapsed,localStorage.setItem(z("sidenav"),this.collapsed?"rail":"full")}panelItems(){return[...this.querySelectorAll(".tl-nav-item[data-panel]")]}markCurrentLink(){let e=location.pathname.replace(/\/+$/,"")||"/",t,i=-1;for(let a of this.querySelectorAll("a.tl-nav-item[href]")){let l=new URL(a.href,location.href).pathname.replace(/\/+$/,"")||"/";(l===e||l!=="/"&&e.startsWith(l+"/")||l==="/"&&e==="/")&&l.length>i&&(t=a,i=l.length)}t?.setAttribute("aria-current","page")}syncPanels(){let e=this.panelItems();if(e.length){for(let t of e)t.dataset.panel===this.active?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current");for(let t of document.querySelectorAll("[data-tab-panel]"))t.classList.toggle("active",t.dataset.tabPanel===this.active)}}syncTitles(){for(let e of this.querySelectorAll(".tl-nav-item"))if(this.collapsed&&!e.title){let t=e.querySelector(":scope > span:not(.tl-badge)")??e;e.title=t.textContent?.trim().replace(/\s+/g," ")??"",this.titled.add(e)}else!this.collapsed&&this.titled.has(e)&&(e.removeAttribute("title"),this.titled.delete(e))}render(){let e=Rr`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/></svg>`;return Ir`
            <div class="scrim" @click=${()=>this.toggleDrawer(!1)}></div>
            <div class="panel" part="panel">
                <nav aria-label=${this.label} part="nav"><slot></slot></nav>
                <div class="foot">
                    <button
                        class="collapse"
                        part="collapse"
                        aria-label=${this.collapsed?"Expand navigation":"Collapse navigation"}
                        title=${this.collapsed?"Expand":"Collapse"}
                        aria-expanded=${String(!this.collapsed)}
                        @click=${()=>this.toggleCollapsed()}
                    >
                        ${e}
                    </button>
                </div>
            </div>
        `}};_.styles=[Fr`
            :host {
                display: block;
                box-sizing: border-box;
                width: var(--tl-sidenav-width, 232px);
                transition: width var(--tl-dur, 0.2s) var(--tl-ease, ease);
            }

            :host([collapsed]) {
                width: var(--tl-sidenav-rail, 58px);
            }

            .panel {
                display: flex;
                flex-direction: column;
                box-sizing: border-box;
                height: 100%;
                border-right: 1px solid var(--border);
                background: var(--tl-sidenav-bg, var(--bg));
            }

            nav {
                display: flex;
                flex: 1;
                flex-direction: column;
                gap: 1px;
                min-height: 0;
                padding: 12px 10px;
                overflow-x: hidden;
                overflow-y: auto;
                scrollbar-width: thin;
            }

            :host([collapsed]) nav {
                padding-inline: 8px;
            }

            .foot {
                display: flex;
                justify-content: flex-end;
                padding: 6px 10px;
                border-top: 1px solid var(--border-muted);
            }

            :host([collapsed]) .foot {
                justify-content: center;
            }

            .collapse {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 30px;
                height: 30px;
                padding: 0;
                border: 0;
                border-radius: var(--radius-sm);
                background: none;
                color: var(--text-muted);
                cursor: pointer;
            }

            .collapse:hover {
                background: var(--bg-hover);
                color: var(--text);
            }

            .collapse:focus-visible {
                outline: none;
                box-shadow: var(--focus-ring);
            }

            .collapse svg {
                width: 16px;
                height: 16px;
                transition: transform var(--tl-dur, 0.2s) var(--tl-ease, ease);
            }

            :host([collapsed]) .collapse svg {
                transform: rotate(180deg);
            }

            .scrim {
                display: none;
            }

            /* off-canvas: the host covers the viewport without catching the
               pointer until open; the panel slides in over a scrim */
            @media (max-width: 900px) {
                :host,
                :host([collapsed]) {
                    position: fixed;
                    inset: 0;
                    z-index: 70;
                    width: auto;
                    pointer-events: none;
                }

                .scrim {
                    display: block;
                    position: absolute;
                    inset: 0;
                    background: var(--tl-scrim);
                    opacity: 0;
                    transition: opacity var(--tl-dur, 0.2s) var(--tl-ease, ease);
                }

                .panel {
                    position: absolute;
                    top: 0;
                    bottom: 0;
                    left: 0;
                    width: min(280px, 85vw);
                    box-shadow: var(--shadow);
                    transform: translateX(-100%);
                    visibility: hidden;
                    transition:
                        transform var(--tl-dur, 0.2s) var(--tl-ease, ease),
                        visibility 0s linear var(--tl-dur, 0.2s);
                }

                :host([open]) {
                    pointer-events: auto;
                }

                :host([open]) .scrim {
                    opacity: 1;
                }

                :host([open]) .panel {
                    transform: none;
                    visibility: visible;
                    transition: transform var(--tl-dur, 0.2s) var(--tl-ease, ease);
                }

                :host([collapsed]) nav {
                    padding-inline: 10px;
                }

                .foot {
                    display: none;
                }
            }
        `,h],r([De()],_.prototype,"active",2),r([De({type:Boolean,reflect:!0})],_.prototype,"collapsed",2),r([De({type:Boolean,reflect:!0})],_.prototype,"open",2),r([De()],_.prototype,"label",2),_=r([qr("teals-sidenav")],_);function lt(o,n="info",e=3e3){let t=document.querySelector(".tl-toast-stack");t||(t=document.createElement("div"),t.className="tl-toast-stack",document.body.appendChild(t));let i=document.createElement("div");return i.className=`tl-toast ${n}`,i.setAttribute("role","status"),i.textContent=o,t.appendChild(i),window.setTimeout(()=>{i.classList.add("out"),i.addEventListener("transitionend",()=>i.remove(),{once:!0}),window.setTimeout(()=>i.remove(),600)},e),i}function J(o,n){let e=document.createElement("teals-button");return n&&e.setAttribute("variant",n),e.textContent=o,e}function Pe(o){let n=document.createElement("dialog");return n.className="tl-dialog",o(n),n.addEventListener("close",()=>n.remove(),{once:!0}),document.body.appendChild(n),n.showModal(),n}function ct(o={}){let{title:n,content:e,actions:t=[],dismissable:i=!0}=o,a=Pe(l=>{if(n){let s=document.createElement("h3");s.textContent=n,l.append(s)}if(typeof e=="string"){let s=document.createElement("p");s.className="tl-dialog-text",s.textContent=e,l.append(s)}else e&&l.append(e);if(t.length){let s=document.createElement("div");s.className="tl-dialog-actions";for(let c of t){let p=J(c.label,c.variant);c.danger&&p.classList.add("tl-danger"),p.addEventListener("click",()=>{c.onClick?c.onClick(l):c.close!==!1&&l.close()}),s.append(p)}l.append(s)}});return i||a.addEventListener("cancel",l=>l.preventDefault()),a}function dt(o,n={}){let{title:e="Confirm",confirmLabel:t="Confirm",cancelLabel:i="Cancel",danger:a=!1}=n;return new Promise(l=>{let s=!1;Pe(p=>{let g=document.createElement("h3");g.textContent=e;let b=document.createElement("p");b.className="tl-dialog-text",b.textContent=o;let m=J(i);m.addEventListener("click",()=>p.close());let v=J(t,"primary");a&&v.classList.add("tl-danger"),v.addEventListener("click",()=>{s=!0,p.close()});let f=document.createElement("div");f.className="tl-dialog-actions",f.append(m,v),p.append(g,b,f)}).addEventListener("close",()=>l(s),{once:!0})})}function pt(o,n={}){let{title:e="Input",placeholder:t="",value:i="",confirmLabel:a="OK",cancelLabel:l="Cancel"}=n;return new Promise(s=>{let c=null,p=document.createElement("input");Pe(b=>{let m=document.createElement("h3");m.textContent=e;let v=document.createElement("p");v.className="tl-dialog-text",v.textContent=o,p.type="text",p.className="tl-dialog-input",p.placeholder=t,p.value=i;let f=()=>{c=p.value,b.close()};p.addEventListener("keydown",G=>{G.key==="Enter"&&(G.preventDefault(),f())});let y=J(l);y.addEventListener("click",()=>b.close());let N=J(a,"primary");N.addEventListener("click",f);let M=document.createElement("div");M.className="tl-dialog-actions",M.append(y,N),b.append(m,v,p,M)}).addEventListener("close",()=>s(c),{once:!0}),requestAnimationFrame(()=>{p.focus(),p.select()})})}function ht(o,n){let{title:e="Input",fields:t,confirmLabel:i="OK",cancelLabel:a="Cancel",danger:l=!1}=n;return new Promise(s=>{let c=null,p=[],g=null;Pe(m=>{let v=document.createElement("h3");if(v.textContent=e,m.append(v),o){let d=document.createElement("p");d.className="tl-dialog-text",d.textContent=o,m.append(d)}let f=document.createElement("div");f.className="tl-stack tl-dialog-fields";for(let d of t){if(d.type==="static"){f.append(Vr(d));continue}let w=document.createElement("div");w.className="tl-field";let $=document.createElement("span");$.className="tl-label",$.textContent=d.label??d.name,w.append($);let E,I=()=>null;if(d.type==="select"){let u=document.createElement("teals-select");u.setAttribute("name",d.name),u.setAttribute("label",d.label??d.name),d.placeholder&&u.setAttribute("placeholder",d.placeholder);for(let ve of d.options??[]){let Ve=document.createElement("option");Ve.value=ve.value,Ve.textContent=ve.label,u.append(Ve)}d.value!==void 0&&u.setAttribute("value",String(d.value)),w.append(u),E=()=>u.value??""}else if(d.type==="textarea"){let u=document.createElement("teals-textarea");u.label=d.label??d.name,d.placeholder&&(u.placeholder=d.placeholder),d.rows!==void 0&&(u.rows=d.rows),u.autosize=d.autosize===!0,u.value=d.value===void 0?"":String(d.value),w.append(u),I=()=>u.textarea,E=()=>u.value}else if(d.type==="pairs"){let u=Pr(d,()=>y());w.append(u.el),E=u.read}else if(d.type==="checkbox"){let u=document.createElement("input");u.type="checkbox",u.checked=d.value===!0,w.classList.add("tl-field-row"),w.prepend(u),I=()=>u,E=()=>u.checked}else{let u=document.createElement("input");u.type=d.type??"text",d.placeholder&&(u.placeholder=d.placeholder),d.min!==void 0&&(u.min=String(d.min)),d.max!==void 0&&(u.max=String(d.max)),d.step!==void 0&&(u.step=String(d.step)),u.value=d.value===void 0?"":String(d.value),u.addEventListener("keydown",ve=>{ve.key==="Enter"&&(ve.preventDefault(),y())}),w.append(u),I=()=>u,E=()=>d.type==="number"?u.value.trim()===""?null:Number(u.value):u.value}g||(g=w.querySelector("input, teals-textarea, teals-select"));let q=null;d.hint&&(q=document.createElement("span"),q.className="tl-hint",q.textContent=d.hint,w.append(q)),p.push({field:d,wrap:w,hint:q,read:E,control:I}),f.append(w)}let y=()=>{let d={};for(let $ of p)d[$.field.name]=$.read();let w=!0;for(let $ of p){let E=d[$.field.name],I=null,q=$.control();$.field.required&&(E===""||E===null||E===!1||Number.isNaN(E)||Array.isArray(E)&&E.length===0)?I="Required.":q&&!q.checkValidity()?I=q.validationMessage:$.field.validate&&(I=$.field.validate(E,d)??null),jr($,I),I&&(w=!1)}w&&(c=d,m.close())},N=J(a);N.addEventListener("click",()=>m.close());let M=J(i,"primary");l&&M.classList.add("tl-danger"),M.addEventListener("click",y);let G=document.createElement("div");G.className="tl-dialog-actions",G.append(N,M),m.append(f,G)}).addEventListener("close",()=>s(c),{once:!0}),requestAnimationFrame(()=>g?.focus())})}var Dr='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';function Pr(o,n){let e=o.keyLabel??"Key",t=o.valueLabel??"Value",i=document.createElement("div");i.className="tl-pairs",i.setAttribute("role","group"),i.setAttribute("aria-label",o.label??o.name);let a=document.createElement("div");a.className="tl-pairs-head",a.setAttribute("aria-hidden","true");for(let m of[e,t]){let v=document.createElement("span");v.textContent=m,a.append(v)}let l=document.createElement("div");l.className="tl-pairs-list";let s=(m,v,f)=>{let y=document.createElement("input");return y.type="text",y.value=m,y.placeholder=f,y.setAttribute("aria-label",v),y.addEventListener("keydown",N=>{N.key==="Enter"&&(N.preventDefault(),n())}),y},c=(m="",v="")=>{let f=document.createElement("div");f.className="tl-pairs-row";let y=s(m,e,o.placeholder??""),N=s(v,t,""),M=document.createElement("teals-icon-button");return M.setAttribute("small",""),M.setAttribute("label","Remove row"),M.innerHTML=Dr,M.addEventListener("click",()=>{let G=f.nextElementSibling??f.previousElementSibling;f.remove(),l.children.length||c(),(G??l.firstElementChild)?.querySelector("input")?.focus()}),f.append(y,N,M),l.append(f),y},p=Array.isArray(o.value)?o.value:[];for(let[m,v]of p)c(String(m??""),String(v??""));p.length||c();let g=J(o.addLabel??"Add");return g.className="tl-pairs-add",g.addEventListener("click",()=>c().focus()),i.append(a,l,g),{el:i,read:()=>[...l.querySelectorAll(".tl-pairs-row")].map(m=>{let[v,f]=m.querySelectorAll("input");return[v.value,f.value]}).filter(([m,v])=>m.trim()!==""||v.trim()!=="")}}function Vr(o){let n=document.createElement("div");n.className="tl-field";let e=document.createElement("span");e.className="tl-label",e.textContent=o.label??o.name;let t=s=>{let c=document.createElement("div");return c.className=o.mono?"tl-static mono":"tl-static",c.textContent=s,c},i=o.value,a;if(Array.isArray(i)&&i.length>0&&i.every(s=>Array.isArray(s))){a=document.createElement("div"),a.className="tl-static-pairs";for(let[s,c]of i){let p=document.createElement("div");p.className="tl-pairs-row",p.append(t(String(s??"")),t(String(c??""))),a.append(p)}}else{let s=Array.isArray(i)?i.map(String):i===void 0||i===""?[]:[String(i)];a=t(s.length?s.join(`
`):o.placeholder??"\u2014"),s.length||a.classList.add("empty")}if(n.append(e,a),o.hint){let s=document.createElement("span");s.className="tl-hint",s.textContent=o.hint,n.append(s)}return n}function jr(o,n){if(o.wrap.classList.toggle("invalid",!!n),!n&&!o.field.hint){o.hint?.remove(),o.hint=null;return}o.hint||(o.hint=document.createElement("span"),o.hint.className="tl-hint",o.wrap.append(o.hint)),o.hint.textContent=n??o.field.hint??""}window.teals={toast:lt,confirm:dt,prompt:pt,form:ht,modal:ct,registerIcon:_e,registerIcons:Ge,applyAccent:de,ACCENTS:Ce,applyFlavor:pe,clearFlavor:Se,FLAVORS:$e,applyTheme:oe,currentTheme:be,resolvedTheme:te,THEMES:D,anchor:ae};export{Ce as ACCENTS,$e as FLAVORS,D as THEMES,ae as anchor,de as applyAccent,pe as applyFlavor,oe as applyTheme,Se as clearFlavor,dt as confirm,be as currentTheme,ht as form,Ye as getIcon,ct as modal,pt as prompt,_e as registerIcon,Ge as registerIcons,te as resolvedTheme,lt as toast};
