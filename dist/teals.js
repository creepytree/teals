/* teals - GENERATED npm entry point. Do not edit; run `npm run build` in the framework repo. Lit stays external, so it dedupes with the consuming app. */
var Ve=Object.defineProperty;var je=Object.getOwnPropertyDescriptor;var rt=Object.getOwnPropertyNames;var it=Object.prototype.hasOwnProperty;var Pe=(r,a,t,o)=>{if(a&&typeof a=="object"||typeof a=="function")for(let n of rt(a))!it.call(r,n)&&n!==t&&Ve(r,n,{get:()=>a[n],enumerable:!(o=je(a,n))||o.enumerable});return r},S=(r,a,t)=>(Pe(r,a,"default"),t&&Pe(t,a,"default"));var i=(r,a,t,o)=>{for(var n=o>1?void 0:o?je(a,t):a,s=r.length-1,c;s>=0;s--)(c=r[s])&&(n=(o?c(a,t,n):c(n))||n);return o&&n&&Ve(a,t,n),n};var ue={default:"blue",accents:[{name:"teal",hex:"#3fbdbd",hue:195},{name:"blue",hex:"#5b8def",hue:262},{name:"purple",hex:"#9d7bef",hue:295},{name:"pink",hex:"#ffa6c9",hue:355},{name:"red",hex:"#ff355e",hue:16},{name:"orange",hex:"#ffa800",hue:72},{name:"yellow",hex:"#ffee8c",hue:100},{name:"lime",hex:"#ccff00",hue:123},{name:"green",hex:"#80ef80",hue:144}]};var pe=ue.accents,be=pe.map(r=>r.hex),Te=pe.find(r=>r.name===ue.default)?.hex??be[0],ge=pe.map(r=>({name:r.name,hue:r.hue,hex:r.hex})),xe=ge.map(r=>r.name),We=ue.default,ye="neutral";function D(r){return`${document.body?.dataset.tealsSlug||"teals"}-${r}`}function _e(r){return[parseInt(r.slice(1,3),16),parseInt(r.slice(3,5),16),parseInt(r.slice(5,7),16)]}function Me(r,a,t){return`#${(1<<24|r<<16|a<<8|t).toString(16).slice(1)}`}function Be(r,a,t){let o=n=>{let s=n/255;return s<=.03928?s/12.92:Math.pow((s+.055)/1.055,2.4)};return .2126*o(r)+.7152*o(a)+.0722*o(t)}var at=4.5,st=3;function Ke(r,a,t,o=at){let n=1.05/o-.05;if(Be(r,a,t)<=n)return[r,a,t];let s=0,c=1;for(let l=0;l<18;l++){let d=(s+c)/2;Be(r*d,a*d,t*d)>n?c=d:s=d}return[Math.round(r*s),Math.round(a*s),Math.round(t*s)]}function Ge(r,a,t){let o=document.documentElement,n=ve==="light",[s,c,l]=n?Ke(r,a,t):[r,a,t],[d,h,x]=n?Ke(r,a,t,st):[r,a,t];return o.style.setProperty("--accent",Me(s,c,l)),o.style.setProperty("--accent-rgb",`${s}, ${c}, ${l}`),o.style.setProperty("--accent-mark",Me(d,h,x)),o.style.setProperty("--accent-soft",n?`rgba(${d}, ${h}, ${x}, 0.16)`:`rgba(${r}, ${a}, ${t}, 0.18)`),Me(r,a,t)}var Q=null;function we(r){r!==Q&&(Q=r,ct(),fe&&Xe(fe))}function Ye(r){if(!(Q instanceof SVGSVGElement))return"";let a=Q.cloneNode(!0);for(let t of["slot","class","style","width","height"])a.removeAttribute(t);return a.setAttribute("color",r),new XMLSerializer().serializeToString(a)}function Xe(r){let a=document.querySelector("link[rel='icon'][data-tl-tint]"),t=Ye(r);!a||!t||(a.href="data:image/svg+xml,"+encodeURIComponent(t))}function ae(r){fe=r;let[a,t,o]=_e(r);Ge(a,t,o),Xe(r)}function Qe(r){localStorage.setItem(D("accent"),r)}function lt(){let r=localStorage.getItem(D("accent"));ae(/^#[0-9a-f]{6}$/i.test(r||"")?r:Te)}function ct(){let r=document.documentElement.style,a=Ye("#000"),t=a?`url("data:image/svg+xml,${encodeURIComponent(a)}")`:Q instanceof HTMLImageElement&&Q.src?`url("${Q.src}")`:"";t?r.setProperty("--tl-empty-mark",t):r.removeProperty("--tl-empty-mark")}var P=["auto","light","dark"],$e="auto",ne=$e,ve="dark",fe=Te,me=null;function dt(){return me?.matches?"light":"dark"}function pt(){ne==="auto"&&J("auto")}function Z(){return ve}function he(){return ne}function J(r){ne=P.includes(r)?r:$e,ne==="auto"&&!me&&(me=window.matchMedia("(prefers-color-scheme: light)"),me.addEventListener("change",pt)),ve=ne==="auto"?dt():ne,document.documentElement.dataset.theme=ve;let[a,t,o]=_e(fe);Ge(a,t,o)}function Ze(r){localStorage.setItem(D("theme"),r)}function He(){let r=localStorage.getItem(D("theme"));return r&&P.includes(r)?r:$e}function se(r){let a=document.documentElement;if(r===ye){ke();return}let t=ge.find(o=>o.name===r);t&&(a.style.setProperty("--flavor-hue",String(t.hue)),a.style.setProperty("--flavor-on","1"))}function ke(){let r=document.documentElement;r.style.removeProperty("--flavor-hue"),r.style.removeProperty("--flavor-on")}function Je(r){localStorage.setItem(D("flavor"),r)}function Ae(){let r=localStorage.getItem(D("flavor"));return r===ye||xe.includes(r||"")?r:null}function ht(){let r=Ae();r&&se(r)}function Ue(){J(He()),lt(),ht()}document.body?Ue():document.addEventListener("DOMContentLoaded",Ue);var e={};S(e,Mt);S(e,$t);S(e,Ht);import*as Mt from"lit";import*as $t from"lit/decorators.js";import*as Ht from"lit/directives/unsafe-html.js";var u=e.css`
    :host([hidden]) {
        display: none;
    }
`;var I=class extends e.LitElement{constructor(){super(...arguments);this.variant="default";this.type="button";this.disabled=!1;this.active=!1;this.toggle=!1;this.loading=!1}onClick(t){if(this.loading)return;if(this.toggle){this.active=!this.active,this.dispatchEvent(new CustomEvent("toggle-change",{detail:{active:this.active},bubbles:!0}));return}if(this.type!=="submit")return;let o=this.closest("form");o&&(t.preventDefault(),o.requestSubmit())}render(){return e.html`
            <button
                part="button"
                ?disabled=${this.disabled}
                aria-pressed=${this.toggle?String(this.active):e.nothing}
                aria-busy=${this.loading?"true":e.nothing}
                @click=${this.onClick}
            >
                <span class="label"><slot></slot></span>
                ${this.loading?e.html`<span class="spinner" aria-hidden="true"></span>`:e.nothing}
            </button>
        `}};I.styles=[e.css`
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
        `,u],i([(0,e.property)()],I.prototype,"variant",2),i([(0,e.property)()],I.prototype,"type",2),i([(0,e.property)({type:Boolean,reflect:!0})],I.prototype,"disabled",2),i([(0,e.property)({type:Boolean,reflect:!0})],I.prototype,"active",2),i([(0,e.property)({type:Boolean})],I.prototype,"toggle",2),i([(0,e.property)({type:Boolean,reflect:!0})],I.prototype,"loading",2),I=i([(0,e.customElement)("teals-button")],I);var Se=new Map,Ee=new Set;function Ne(r,a){Se.set(r,a);for(let t of Ee)t()}function Fe(r){for(let[a,t]of Object.entries(r))Se.set(a,t);for(let a of Ee)a()}function Ie(r){return Se.get(r)}function et(r){return Ee.add(r),()=>Ee.delete(r)}var W=class extends e.LitElement{constructor(){super(...arguments);this.name="";this.size="";this.rev=0}connectedCallback(){super.connectedCallback(),this.unsubscribe=et(()=>this.rev++)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.()}willUpdate(t){t.has("size")&&(this.size?(this.style.width=this.size,this.style.height=this.size):(this.style.removeProperty("width"),this.style.removeProperty("height")))}render(){let t=this.name?Ie(this.name):void 0;return t?e.html`${(0,e.unsafeHTML)(t)}`:e.nothing}};W.styles=[e.css`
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
        `,u],i([(0,e.property)()],W.prototype,"name",2),i([(0,e.property)()],W.prototype,"size",2),i([(0,e.state)()],W.prototype,"rev",2),W=i([(0,e.customElement)("teals-icon")],W);var C=class extends e.LitElement{constructor(){super(...arguments);this.variant="default";this.label="";this.icon="";this.href="";this.active=!1;this.toggle=!1;this.circle=!1;this.small=!1;this.loading=!1}onClick(){this.loading||!this.toggle||(this.active=!this.active,this.dispatchEvent(new CustomEvent("toggle-change",{detail:{active:this.active},bubbles:!0})))}render(){let t=this.loading?e.html`<span class="spinner" aria-hidden="true"></span>`:this.icon?e.html`<teals-icon name=${this.icon} size=${this.small?"14px":"18px"}></teals-icon>`:e.html`<slot></slot>`;return this.href?e.html`<a part="button" href=${this.href} title=${this.label} aria-label=${this.label}>${t}</a>`:e.html`<button
                  part="button"
                  title=${this.label}
                  aria-label=${this.label}
                  aria-pressed=${this.toggle?String(this.active):e.nothing}
                  aria-busy=${this.loading?"true":e.nothing}
                  @click=${this.onClick}
              >
                  ${t}
              </button>`}};C.styles=[e.css`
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
        `,u],i([(0,e.property)()],C.prototype,"variant",2),i([(0,e.property)()],C.prototype,"label",2),i([(0,e.property)()],C.prototype,"icon",2),i([(0,e.property)()],C.prototype,"href",2),i([(0,e.property)({type:Boolean,reflect:!0})],C.prototype,"active",2),i([(0,e.property)({type:Boolean})],C.prototype,"toggle",2),i([(0,e.property)({type:Boolean,reflect:!0})],C.prototype,"circle",2),i([(0,e.property)({type:Boolean,reflect:!0})],C.prototype,"small",2),i([(0,e.property)({type:Boolean,reflect:!0})],C.prototype,"loading",2),C=i([(0,e.customElement)("teals-icon-button")],C);var le=class extends e.LitElement{constructor(){super(...arguments);this.open=!1;this.onOutsideClick=t=>{this.open&&!t.composedPath().includes(this)&&(this.open=!1)}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.onOutsideClick)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this.onOutsideClick)}pick(t){ae(t),Qe(t),this.open=!1}render(){let t=e.svg`
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
                <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
            </svg>`;return e.html`
            <button class="trigger" title="Accent color" aria-label="Accent color" @click=${()=>this.open=!this.open}>
                ${t}
            </button>
            ${this.open?e.html`
                      <div class="popover">
                          ${pe.map(o=>e.html`
                                  <button
                                      class="swatch"
                                      style="background: ${o.hex}"
                                      title=${o.name}
                                      @click=${()=>this.pick(o.hex)}
                                  ></button>
                              `)}
                      </div>
                  `:null}
        `}};le.styles=[e.css`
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
        `,u],i([(0,e.state)()],le.prototype,"open",2),le=i([(0,e.customElement)("teals-accent-picker")],le);var ee=class extends e.LitElement{constructor(){super(...arguments);this.open=!1;this.current=null;this.onOutsideClick=t=>{this.open&&!t.composedPath().includes(this)&&(this.open=!1)}}connectedCallback(){super.connectedCallback(),this.current=Ae(),document.addEventListener("click",this.onOutsideClick)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this.onOutsideClick)}pick(t){se(t),Je(t),this.current=t,this.open=!1}isActive(t){return(!this.current||this.current===ye?We:this.current)===t}render(){let t=e.svg`
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7z" />
            </svg>`,o=(n,s)=>e.html`
            <button
                class="swatch ${this.isActive(n)?"active":""}"
                style="background: ${s}"
                title=${n}
                aria-label=${n}
                @click=${()=>this.pick(n)}
            ></button>
        `;return e.html`
            <button class="trigger" title="Surface flavor" aria-label="Surface flavor" @click=${()=>this.open=!this.open}>
                ${t}
            </button>
            ${this.open?e.html`
                      <div class="popover">
                          ${ge.map(n=>o(n.name,n.hex))}
                      </div>
                  `:null}
        `}};ee.styles=[e.css`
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

        `,u],i([(0,e.state)()],ee.prototype,"open",2),i([(0,e.state)()],ee.prototype,"current",2),ee=i([(0,e.customElement)("teals-flavor-picker")],ee);var ut={auto:"Theme: follow system",light:"Theme: light",dark:"Theme: dark"},te=class extends e.LitElement{constructor(){super(...arguments);this.theme="auto";this.resolved="dark";this.media=window.matchMedia("(prefers-color-scheme: light)");this.onSystemChange=()=>{this.resolved=Z()}}connectedCallback(){super.connectedCallback(),this.theme=He(),this.resolved=Z(),this.media.addEventListener("change",this.onSystemChange)}disconnectedCallback(){super.disconnectedCallback(),this.media.removeEventListener("change",this.onSystemChange)}cycle(){let t=P[(P.indexOf(he())+1)%P.length];J(t),Ze(t),this.theme=t,this.resolved=Z(),this.dispatchEvent(new CustomEvent("theme-change",{detail:{theme:t,resolved:this.resolved},bubbles:!0,composed:!0}))}render(){let t=e.svg`
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />`,o=e.svg`<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />`,n=e.svg`
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" stroke="none" />`,s=this.theme==="auto"?n:this.theme==="light"?t:o,c=ut[this.theme]+(this.theme==="auto"?` (${this.resolved})`:"");return e.html`
            <button title=${c} aria-label=${c} @click=${()=>this.cycle()}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    ${s}
                </svg>
            </button>
        `}};te.styles=[e.css`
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
        `,u],i([(0,e.state)()],te.prototype,"theme",2),i([(0,e.state)()],te.prototype,"resolved",2),te=i([(0,e.customElement)("teals-theme-toggle")],te);var V=class extends e.LitElement{constructor(){super(...arguments);this.brand="";this.glow="";this.logoutHref="";this.hasSidenav=!1;this.syncSidenav=()=>{queueMicrotask(()=>this.hasSidenav=!!document.querySelector("teals-sidenav"))}}connectedCallback(){super.connectedCallback(),this.syncSidenav(),window.addEventListener("teals-sidenav-change",this.syncSidenav)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("teals-sidenav-change",this.syncSidenav)}onLogoChange(t){we(t.target.assignedElements()[0]??null)}openSidenav(){document.querySelector("teals-sidenav")?.toggleDrawer()}render(){let t=e.svg`
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
            </svg>`,o=e.svg`
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" x2="9" y1="12" y2="12" />
            </svg>`;return e.html`
            <header>
                ${this.hasSidenav?e.html`<teals-icon-button class="menu" label="Menu" @click=${this.openSidenav}>${t}</teals-icon-button>`:null}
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
                    ${this.logoutHref?e.html`<teals-icon-button label="Logout" href=${this.logoutHref}>${o}</teals-icon-button>`:null}
                </div>
            </header>
        `}};V.styles=[e.css`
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
        `,u],i([(0,e.property)()],V.prototype,"brand",2),i([(0,e.property)({reflect:!0})],V.prototype,"glow",2),i([(0,e.property)({attribute:"logout-href"})],V.prototype,"logoutHref",2),i([(0,e.state)()],V.prototype,"hasSidenav",2),V=i([(0,e.customElement)("teals-navbar")],V);var oe=class extends e.LitElement{constructor(){super(...arguments);this.panel="";this.active=!1}render(){return e.html`<button part="tab"><slot></slot></button>`}};oe.styles=[e.css`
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
        `,u],i([(0,e.property)()],oe.prototype,"panel",2),i([(0,e.property)({type:Boolean,reflect:!0})],oe.prototype,"active",2),oe=i([(0,e.customElement)("teals-tab")],oe);var ce=class extends e.LitElement{constructor(){super(...arguments);this.active="";this.onTabClick=t=>{let o=t.target.closest("teals-tab");!o||!o.panel||(this.active=o.panel,this.dispatchEvent(new CustomEvent("tab-change",{detail:{panel:o.panel},bubbles:!0})))}}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.onTabClick)}firstUpdated(){if(!this.active){let t=this.querySelector("teals-tab");t&&(this.active=t.panel)}this.sync()}updated(){this.sync()}sync(){for(let t of this.querySelectorAll("teals-tab"))t.active=t.panel===this.active;for(let t of document.querySelectorAll("[data-tab-panel]"))t.classList.toggle("active",t.dataset.tabPanel===this.active)}render(){return e.html`<slot></slot>`}};ce.styles=[e.css`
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
        `,u],i([(0,e.property)()],ce.prototype,"active",2),ce=i([(0,e.customElement)("teals-tabs")],ce);var _=class extends e.LitElement{constructor(){super(...arguments);this.active="";this.heading="";this.boxed=!1;this.onTabClick=t=>{let o=t.target.closest("teals-tab");!o||o.parentElement!==this||!o.panel||o.panel!==this.active&&(this.active=o.panel,this.dispatchEvent(new CustomEvent("subtab-change",{detail:{panel:o.panel}})),this.dispatchEvent(new CustomEvent("tab-change",{detail:{panel:o.panel},bubbles:!0})))}}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.onTabClick)}firstUpdated(){if(!this.active){let t=this.querySelector(":scope > teals-tab");t&&(this.active=t.panel)}this.sync()}updated(){this.sync()}sync(){for(let t of this.querySelectorAll(":scope > teals-tab"))t.active=t.panel===this.active;for(let t of this.querySelectorAll(":scope > [data-subtab-panel]"))t.classList.toggle("active",t.dataset.subtabPanel===this.active)}render(){return e.html`
            <header>
                ${this.heading?e.html`<span class="heading">${this.heading}</span>`:null}
                <div class="strip"><slot name="tab"></slot></div>
            </header>
            <div class="body"><slot></slot></div>
        `}};_.styles=[e.css`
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
        `,u],i([(0,e.property)()],_.prototype,"active",2),i([(0,e.property)()],_.prototype,"heading",2),i([(0,e.property)({type:Boolean,reflect:!0})],_.prototype,"boxed",2),_=i([(0,e.customElement)("teals-subtabs")],_);var j=class extends e.LitElement{constructor(){super(...arguments);this.brand="";this.version="";this.author="";this.github=""}render(){return e.html`
            <footer>
                <span>
                    ${this.brand}${this.version?` v${this.version}`:""}
                    ${this.github?e.html`&middot; <a href=${this.github} target="_blank" rel="noopener">${this.author||this.github}</a>`:this.author?e.html`&middot; ${this.author}`:null}
                    <slot></slot>
                </span>
            </footer>
        `}};j.styles=[e.css`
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
        `,u],i([(0,e.property)()],j.prototype,"brand",2),i([(0,e.property)()],j.prototype,"version",2),i([(0,e.property)()],j.prototype,"author",2),i([(0,e.property)()],j.prototype,"github",2),j=i([(0,e.customElement)("teals-footer")],j);var B=class extends e.LitElement{constructor(){super(...arguments);this.brand="";this.action="/login";this.error="";this.subtitle="Sign in to continue";this.glow="";this.logo=null;this.titleContent=null}connectedCallback(){this.logo??=this.querySelector(':scope > [slot="logo"]'),this.titleContent??=this.querySelector(':scope > [slot="title"]'),this.logo?.remove(),this.titleContent?.remove(),super.connectedCallback(),we(this.logo)}createRenderRoot(){return this}render(){return e.html`
            <form class="tl-login-card" method="post" action=${this.action}>
                <div class="tl-login-brand">
                    ${this.logo}
                    <h1>${this.titleContent??this.brand}</h1>
                </div>
                <p class="tl-login-subtitle">${this.subtitle}</p>
                ${this.error?e.html`<p class="tl-form-error">${this.error}</p>`:null}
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
        `}};i([(0,e.property)()],B.prototype,"brand",2),i([(0,e.property)()],B.prototype,"action",2),i([(0,e.property)()],B.prototype,"error",2),i([(0,e.property)()],B.prototype,"subtitle",2),i([(0,e.property)({reflect:!0})],B.prototype,"glow",2),B=i([(0,e.customElement)("teals-login-card")],B);var H=class extends e.LitElement{constructor(){super(...arguments);this.name="";this.placeholder="";this.label="";this.value="";this.rows=3;this.maxlength=-1;this.autosize=!1;this.disabled=!1;this.required=!1}createRenderRoot(){return this}get textarea(){return this.querySelector("textarea")}focus(){this.textarea?.focus()}onInput(t){this.value=t.target.value,this.autosize&&this.resize()}resize(){let t=this.textarea;if(t){if(!t.value){t.style.height="";return}t.style.height="auto",t.style.height=`${t.scrollHeight+2}px`}}updated(t){this.autosize&&(t.has("value")||t.has("rows")||t.has("autosize"))&&this.resize()}render(){return e.html`<textarea name=${this.name} rows=${this.rows} placeholder=${this.placeholder} aria-label=${this.label||e.nothing} maxlength=${this.maxlength} ?disabled=${this.disabled} ?required=${this.required} .value=${this.value} @input=${this.onInput}></textarea>`}};i([(0,e.property)()],H.prototype,"name",2),i([(0,e.property)()],H.prototype,"placeholder",2),i([(0,e.property)()],H.prototype,"label",2),i([(0,e.property)()],H.prototype,"value",2),i([(0,e.property)({type:Number})],H.prototype,"rows",2),i([(0,e.property)({type:Number})],H.prototype,"maxlength",2),i([(0,e.property)({type:Boolean,reflect:!0})],H.prototype,"autosize",2),i([(0,e.property)({type:Boolean})],H.prototype,"disabled",2),i([(0,e.property)({type:Boolean})],H.prototype,"required",2),H=i([(0,e.customElement)("teals-textarea")],H);function mt(r,a,t,o,n){n&&a instanceof HTMLElement&&(r.style.minWidth=`${a.offsetWidth}px`);let s=a.getBoundingClientRect(),c=r.getBoundingClientRect(),l=window.innerWidth,d=window.innerHeight,[h,x="start"]=t.split("-"),g=0,v=0;h==="bottom"||h==="top"?(g=h==="bottom"?s.bottom+o:s.top-c.height-o,h==="bottom"&&g+c.height>d-o&&s.top-c.height-o>0?g=s.top-c.height-o:h==="top"&&g<0&&s.bottom+c.height+o<d&&(g=s.bottom+o),v=x==="end"?s.right-c.width:s.left):(v=h==="right"?s.right+o:s.left-c.width-o,h==="right"&&v+c.width>l&&s.left-c.width-o>0?v=s.left-c.width-o:h==="left"&&v<0&&s.right+c.width+o<l&&(v=s.right+o),g=s.top),v=Math.max(o,Math.min(v,l-c.width-o)),g=Math.max(o,Math.min(g,d-c.height-o)),r.style.left=`${v}px`,r.style.top=`${g}px`}function re(r,a,t={}){let o=t.placement??"bottom-start",n=t.gap??6,s=t.matchWidth??!1;Object.assign(r.style,{position:"fixed",margin:"0",inset:"auto",maxWidth:`calc(100vw - ${2*n}px)`});let c=!1;if(r.hasAttribute("popover"))try{r.showPopover(),c=!0}catch{}let l=()=>mt(r,a,o,n,s);return window.addEventListener("scroll",l,!0),window.addEventListener("resize",l),l(),{update:l,release(){if(window.removeEventListener("scroll",l,!0),window.removeEventListener("resize",l),c)try{r.hidePopover()}catch{}}}}var tt=100,y=class extends e.LitElement{constructor(){super(...arguments);this.name="";this.value="";this.placeholder="Select...";this.label="";this.filter=!1;this.free=!1;this.multiple=!1;this.min=0;this.compact=!1;this.open=!1;this.options=[];this.query="";this.active=-1;this.hiddenInputs=[];this.dragMoved=!1;this.onOutsideClick=t=>{this.open&&!t.composedPath().includes(this)&&(this.open=!1)};this.onKeydown=t=>{this.open&&t.key==="Escape"&&(this.open=!1)};this.onOwnKeydown=t=>{if(!this.open){(t.key==="ArrowDown"||this.multiple&&(t.key==="Enter"||t.key===" "))&&(t.preventDefault(),this.open=!0);return}let{rows:o}=this.visible();if(t.key==="ArrowDown"||t.key==="ArrowUp"){if(t.preventDefault(),!o.length)return;let n=t.key==="ArrowDown"?1:-1;this.active=(this.active+n+o.length)%o.length}else if(t.key==="Enter"){let n=o[this.active],s=this.query.trim();n?(t.preventDefault(),this.select(n)):this.free&&s&&(t.preventDefault(),this.select({value:s,label:s}))}else t.key==="Tab"&&(this.open=!1)}}get values(){return this.multiple?this.value.split(",").map(t=>t.trim()).filter(Boolean):this.value?[this.value]:[]}set values(t){this.value=t.join(",")}connectedCallback(){super.connectedCallback(),this.readOptions(),this.observer=new MutationObserver(()=>this.readOptions()),this.observer.observe(this,{childList:!0,subtree:!0,characterData:!0}),document.addEventListener("click",this.onOutsideClick),document.addEventListener("keydown",this.onKeydown),this.addEventListener("keydown",this.onOwnKeydown)}disconnectedCallback(){super.disconnectedCallback(),this.observer?.disconnect(),document.removeEventListener("click",this.onOutsideClick),document.removeEventListener("keydown",this.onKeydown),this.removeEventListener("keydown",this.onOwnKeydown),this.pin?.release(),this.pin=void 0}readOptions(){this.options=[...this.querySelectorAll("option")].map(t=>({value:t.getAttribute("value")??t.textContent?.trim()??"",label:t.textContent?.trim()??""}))}labelFor(t){return this.options.find(o=>o.value===t)?.label??t}visible(){let t=this.options;if(this.multiple){let n=new Set(this.values);t=t.filter(s=>!n.has(s.value))}if(!this.filter)return{rows:t,more:0};let o=this.query.trim().toLowerCase();if(o){let n=t.filter(c=>c.label.toLowerCase().includes(o)||c.value.toLowerCase().includes(o)),s=c=>c.label.toLowerCase().startsWith(o)||c.value.toLowerCase().startsWith(o);t=[...n.filter(s),...n.filter(c=>!s(c))]}return{rows:t.slice(0,tt),more:Math.max(0,t.length-tt)}}onFilterInput(t){this.query=t.target.value;let o=this.query.trim().toLowerCase(),{rows:n}=this.visible();this.active=o?this.free?n.findIndex(s=>s.label.toLowerCase()===o||s.value.toLowerCase()===o):0:-1}select(t){if(this.multiple){let o=this.values,n=t.value.replace(/,/g," ");o.includes(n)||(this.values=[...o,n]),this.query="",this.active=-1}else this.value=t.value,this.open=!1;this.syncHiddenInputs(),this.commit()}unpick(t){let o=this.values;o.length<=this.min||(this.values=o.filter(n=>n!==t),this.syncHiddenInputs(),this.commit())}move(t,o){let n=this.values;if(t===o||o<0||o>=n.length)return!1;let[s]=n.splice(t,1);return n.splice(o,0,s),this.values=n,!0}onPillKeydown(t,o){let n=t.key==="ArrowLeft"||t.key==="ArrowUp",s=t.key==="ArrowRight"||t.key==="ArrowDown";if(t.altKey&&(n||s)){t.preventDefault(),t.stopPropagation();let c=o+(n?-1:1);this.move(o,c)&&(this.refocus=c,this.syncHiddenInputs(),this.commit())}else if(t.key==="Delete"||t.key==="Backspace"){t.preventDefault(),t.stopPropagation();let c=this.values;if(c.length<=this.min)return;this.refocus=Math.min(o,c.length-2),this.unpick(c[o])}}commit(){this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value,values:this.values},bubbles:!0}))}syncHiddenInputs(){if(!this.name)return;let t=this.multiple?this.values:[this.value];for(;this.hiddenInputs.length>t.length;)this.hiddenInputs.pop()?.remove();for(;this.hiddenInputs.length<t.length;){let o=document.createElement("input");o.type="hidden",o.name=this.name,this.appendChild(o),this.hiddenInputs.push(o)}t.forEach((o,n)=>this.hiddenInputs[n].value=o)}willUpdate(t){t.has("open")&&this.open&&(this.query="",this.active=this.multiple?-1:this.visible().rows.findIndex(o=>o.value===this.value))}updated(t){if(this.syncHiddenInputs(),t.has("open")?this.open?this.showMenu():this.hideMenu():this.open&&this.pin?.update(),this.open&&t.has("active")&&this.renderRoot.querySelector(".item.active")?.scrollIntoView({block:"nearest"}),this.refocus!==void 0){let o=this.renderRoot.querySelectorAll(".pill");o[Math.max(0,Math.min(this.refocus,o.length-1))]?.focus(),this.refocus=void 0}}showMenu(){this.pin=re(this.menu,this.trigger,{matchWidth:!0}),this.filter&&this.renderRoot.querySelector(".filter")?.focus()}hideMenu(){this.pin?.release(),this.pin=void 0}chevron(){return e.html`<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>`}pills(){let t=this.values;if(!t.length)return e.html`<span class="text placeholder">${this.placeholder}</span>`;let o=t.length<=this.min,n=t.length>1;return e.html`<span class="pills"
            >${t.map((s,c)=>e.html`<span
                    part="pill"
                    class="pill ${this.dragFrom===c?"dragging":""}"
                    tabindex="0"
                    draggable=${n?"true":"false"}
                    aria-label=${n?`${this.labelFor(s)}, ${c+1} of ${t.length}. Alt+arrow keys reorder.`:this.labelFor(s)}
                    @keydown=${l=>this.onPillKeydown(l,c)}
                    @click=${l=>l.stopPropagation()}
                    @dragstart=${l=>{this.dragFrom=c,this.dragMoved=!1,l.dataTransfer?.setData("text/plain",s),l.dataTransfer&&(l.dataTransfer.effectAllowed="move"),this.requestUpdate()}}
                    @dragover=${l=>{this.dragFrom!==void 0&&(l.preventDefault(),this.move(this.dragFrom,c)&&(this.dragFrom=c,this.dragMoved=!0))}}
                    @dragend=${()=>{this.dragFrom=void 0,this.dragMoved&&(this.dragMoved=!1,this.syncHiddenInputs(),this.commit()),this.requestUpdate()}}
                    ><span title=${this.labelFor(s)}>${this.labelFor(s)}</span
                    ><button
                        type="button"
                        part="pill-remove"
                        class="pill-remove"
                        aria-label="Remove ${this.labelFor(s)}"
                        ?disabled=${o}
                        @click=${l=>{l.stopPropagation(),this.unpick(s)}}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                    </button></span
                >`)}</span
        >`}render(){let o=this.options.find(d=>d.value===this.value)?.label??(this.free?this.value:""),{rows:n,more:s}=this.visible(),c=this.query.trim(),l=new Set(this.values);return e.html`
            ${this.multiple?e.html`<div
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
                  </div>`:e.html`<button
                      type="button"
                      part="trigger"
                      class="trigger ${this.open?"open":""}"
                      aria-haspopup="listbox"
                      aria-expanded=${this.open}
                      aria-label=${this.label||this.placeholder}
                      @click=${()=>this.open=!this.open}
                  >
                      ${o?e.html`<span class="text" title=${o}>${o}</span>`:e.html`<span class="text placeholder">${this.placeholder}</span>`}${this.chevron()}
                  </button>`}
            <div part="menu" class="menu ${this.open?"open":""}" popover="manual">
                ${this.filter?e.html`<input
                          part="filter"
                          class="filter"
                          type="text"
                          autocomplete="off"
                          spellcheck="false"
                          placeholder=${this.free?"Filter or type a value\u2026":"Filter\u2026"}
                          aria-label="Filter options"
                          .value=${this.query}
                          @input=${this.onFilterInput}
                      />`:e.nothing}
                <div class="list" role="listbox" aria-multiselectable=${this.multiple?"true":"false"}>
                    ${n.map((d,h)=>e.html`<button
                            type="button"
                            part="item"
                            class="item ${l.has(d.value)?"selected":""} ${h===this.active?"active":""}"
                            role="option"
                            aria-selected=${l.has(d.value)}
                            title=${d.label}
                            @click=${()=>this.select(d)}
                        >
                            ${d.label}
                        </button>`)}
                    ${s?e.html`<div class="note">${s} more — keep typing to narrow</div>`:e.nothing}
                    ${this.filter&&c&&(this.free?this.active<0:!n.length)?e.html`<div class="note">${this.free?`Enter uses \u201C${c}\u201D`:"No match"}</div>`:e.nothing}
                    ${this.multiple&&!n.length&&!c?e.html`<div class="note">Nothing left to pick</div>`:e.nothing}
                </div>
            </div>
        `}};y.styles=[e.css`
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
        `,u],i([(0,e.property)()],y.prototype,"name",2),i([(0,e.property)()],y.prototype,"value",2),i([(0,e.property)()],y.prototype,"placeholder",2),i([(0,e.property)()],y.prototype,"label",2),i([(0,e.property)({type:Boolean})],y.prototype,"filter",2),i([(0,e.property)({type:Boolean})],y.prototype,"free",2),i([(0,e.property)({type:Boolean})],y.prototype,"multiple",2),i([(0,e.property)({type:Number})],y.prototype,"min",2),i([(0,e.property)({type:Boolean,reflect:!0})],y.prototype,"compact",2),i([(0,e.state)()],y.prototype,"open",2),i([(0,e.state)()],y.prototype,"options",2),i([(0,e.state)()],y.prototype,"query",2),i([(0,e.state)()],y.prototype,"active",2),i([(0,e.query)(".trigger")],y.prototype,"trigger",2),i([(0,e.query)(".menu")],y.prototype,"menu",2),y=i([(0,e.customElement)("teals-select")],y);var vt=["DEBUG","INFO","WARNING","ERROR","CRITICAL"],A=class extends e.LitElement{constructor(){super(...arguments);this.src="";this.poll=0;this.boxed=!1;this.heading="Log";this.entries=[];this.level="";this.follow=!0;this.error="";this.onVisibilityHint=()=>{requestAnimationFrame(()=>this.visible?this.start():this.stop())}}connectedCallback(){super.connectedCallback(),document.addEventListener("tab-change",this.onVisibilityHint),this.visible&&this.start()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("tab-change",this.onVisibilityHint),this.stop()}get visible(){return this.offsetParent!==null}start(){this.refresh(),this.stop(),this.poll>0&&(this.timer=window.setInterval(()=>this.refresh(),this.poll*1e3))}stop(){this.timer!==void 0&&(window.clearInterval(this.timer),this.timer=void 0)}async refresh(){if(this.src)try{let t=await fetch(this.src);if(!t.ok)throw new Error(`${t.status} ${t.statusText}`);let o=await t.json();this.entries=Array.isArray(o)?o:o.entries??[],this.error=""}catch(t){this.error=t instanceof Error?t.message:String(t)}}updated(){if(!this.follow)return;let t=this.renderRoot.querySelector(".wrap");t&&(t.scrollTop=t.scrollHeight)}onFilter(t){this.level=t.detail.value}onFollowToggle(t){this.follow=t.target.active}renderLine(t){return!t.time&&!t.level&&!t.source?e.html`<div class="line raw"><span class="message">${t.message}</span></div>`:e.html`<div class="line">
            <span class="time">${t.time}</span>
            <span class="level ${t.level??""}">${t.level}</span>
            <span class="source">${t.source}</span>
            <span class="message">${t.message}</span>
        </div>`}render(){let t=this.level?this.entries.filter(o=>o.level===this.level):this.entries;return e.html`
            <header>
                ${this.boxed?e.html`<span class="heading">${this.heading}</span>`:null}
                <span class="spacer"></span>
                <teals-select label="Filter log level" .value=${this.level} @change=${this.onFilter}>
                    <option value="">All levels</option>
                    ${vt.map(o=>e.html`<option value=${o}>${o}</option>`)}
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
                ${this.error?e.html`<div class="error">Failed to load log: ${this.error}</div>`:t.length?t.map(o=>this.renderLine(o)):e.html`<div class="empty">No log entries.</div>`}
            </div>
        `}};A.styles=[e.css`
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
        `,u],i([(0,e.property)()],A.prototype,"src",2),i([(0,e.property)({type:Number})],A.prototype,"poll",2),i([(0,e.property)({type:Boolean,reflect:!0})],A.prototype,"boxed",2),i([(0,e.property)()],A.prototype,"heading",2),i([(0,e.state)()],A.prototype,"entries",2),i([(0,e.state)()],A.prototype,"level",2),i([(0,e.state)()],A.prototype,"follow",2),i([(0,e.state)()],A.prototype,"error",2),A=i([(0,e.customElement)("teals-log-view")],A);var G=class extends e.LitElement{constructor(){super(...arguments);this.value=0;this.max=100;this.indeterminate=!1}render(){let t=this.max>0?Math.min(100,Math.max(0,this.value/this.max*100)):0;return e.html`<div
            class="track"
            role="progressbar"
            aria-valuemin="0"
            aria-valuemax=${this.max}
            aria-valuenow=${this.indeterminate?"":this.value}
        >
            <div class="fill" style=${this.indeterminate?"":`width: ${t}%`}></div>
        </div>`}};G.styles=[e.css`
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
        `,u],i([(0,e.property)({type:Number})],G.prototype,"value",2),i([(0,e.property)({type:Number})],G.prototype,"max",2),i([(0,e.property)({type:Boolean,reflect:!0})],G.prototype,"indeterminate",2),G=i([(0,e.customElement)("teals-progress")],G);var Y=class extends e.LitElement{constructor(){super(...arguments);this.name="";this.placeholder="Search";this.value="";this.debounce=150}createRenderRoot(){return this}get input(){return this.querySelector("input")}focus(){this.input?.focus()}onInput(t){this.value=t.target.value,window.clearTimeout(this.timer),this.timer=window.setTimeout(()=>{this.dispatchEvent(new CustomEvent("search",{detail:{value:this.value},bubbles:!0}))},this.debounce)}render(){return e.html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg><input type="search" name=${this.name} placeholder=${this.placeholder} .value=${this.value} @input=${this.onInput} aria-label=${this.placeholder} />`}};i([(0,e.property)()],Y.prototype,"name",2),i([(0,e.property)()],Y.prototype,"placeholder",2),i([(0,e.property)()],Y.prototype,"value",2),i([(0,e.property)({type:Number})],Y.prototype,"debounce",2),Y=i([(0,e.customElement)("teals-search")],Y);for(let r of["--tl-dots-lit","--tl-dots-rest"])try{CSS.registerProperty({name:r,syntax:"<color>",inherits:!0,initialValue:"transparent"})}catch{}var ot=["flash","fade","wave","pulse"],ft={flash:"dots-flash",fade:"dots-bbl",wave:"dots-wave",pulse:"dots-pulse"},ie=class extends e.LitElement{constructor(){super(...arguments);this.variant="";this.look="smooth";this.picked=ot[Math.floor(Math.random()*ot.length)]}render(){let t=this.variant||this.picked,o=this.look==="classic"?e.html`<div class=${ft[t]}></div>`:e.html`<div class="smooth ${t}"><span></span><span></span><span></span></div>`;return e.html`<div role="status" aria-label="waiting">${o}</div>`}};ie.styles=[e.css`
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
        `,u],i([(0,e.property)()],ie.prototype,"variant",2),i([(0,e.property)({reflect:!0})],ie.prototype,"look",2),ie=i([(0,e.customElement)("teals-dots")],ie);var R=class extends e.LitElement{constructor(){super(...arguments);this.sender="assistant";this.label="";this.streaming=!1;this.hasActions=!1;this.empty=!0}disconnectedCallback(){super.disconnectedCallback(),this.unwatch()}willUpdate(t){t.has("streaming")&&(this.streaming?(this.checkEmpty(),this.observer=new MutationObserver(()=>this.checkEmpty()),this.observer.observe(this,{childList:!0,subtree:!0,characterData:!0})):this.unwatch())}unwatch(){this.observer?.disconnect(),this.observer=void 0}checkEmpty(){this.empty=![...this.childNodes].some(t=>!(t instanceof Element&&t.slot==="actions")&&(t.textContent?.trim()||t instanceof Element&&t.querySelector("img, svg, video, canvas")))}onActionsSlotChange(t){this.hasActions=t.target.assignedElements().length>0}render(){let t=this.label||(this.sender==="user"?"You":"Assistant");return e.html`<div class="bubble">
            <div class="label">${t}</div>
            <slot></slot>
            ${this.streaming?e.html`<teals-dots
                      class="wait"
                      look=${this.empty?"classic":"smooth"}
                      variant=${this.empty?"":"pulse"}
                  ></teals-dots>`:e.nothing}
            <div class="actions" ?hidden=${!this.hasActions||this.streaming}>
                <slot name="actions" @slotchange=${this.onActionsSlotChange}></slot>
            </div>
        </div>`}};R.styles=[e.css`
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
        `,u],i([(0,e.property)({reflect:!0})],R.prototype,"sender",2),i([(0,e.property)()],R.prototype,"label",2),i([(0,e.property)({type:Boolean,reflect:!0})],R.prototype,"streaming",2),i([(0,e.state)()],R.prototype,"hasActions",2),i([(0,e.state)()],R.prototype,"empty",2),R=i([(0,e.customElement)("teals-chat-message")],R);var E=class extends e.LitElement{constructor(){super(...arguments);this.heading="";this.searchable=!1;this.searchPlaceholder="Filter";this.filter="";this.sortable=!1;this.sort="";this.direction="asc";this.emptyText="Nothing matches that filter.";this.boxed=!1;this.emptyVisible=!1}connectedCallback(){super.connectedCallback(),this.observer=new MutationObserver(()=>this.apply()),this.observe()}disconnectedCallback(){super.disconnectedCallback(),this.observer?.disconnect()}firstUpdated(){this.apply()}updated(t){(t.has("filter")||t.has("sort")||t.has("direction")||t.has("sortable"))&&this.apply()}observe(){this.observer?.observe(this,{childList:!0,subtree:!0})}get table(){return this.querySelector("table")}get rows(){return[...this.table?.tBodies[0]?.rows??[]]}headers(){return[...this.table?.tHead?.rows[0]?.cells??[]]}key(t){return t.dataset.key||(t.textContent??"").trim()}refresh(){this.apply()}setFilter(t){this.filter=t}onSearch(t){this.filter=t.target.value,this.dispatchEvent(new CustomEvent("table-filter",{detail:{value:this.filter,visible:this.rows.filter(o=>!o.hidden).length},bubbles:!0}))}onHeadClick(t){if(!this.sortable)return;let o=t.target.closest("th");if(!o||o.dataset.sort==="none"||!this.headers().includes(o))return;let n=this.key(o);this.direction=this.sort===n&&this.direction==="asc"?"desc":"asc",this.sort=n,this.dispatchEvent(new CustomEvent("table-sort",{detail:{key:n,direction:this.direction},bubbles:!0}))}cellValue(t,o){let n=t.cells[o];return(n?.dataset.value??n?.textContent??"").trim()}apply(){let t=this.table;if(!t)return;this.observer?.disconnect();let o=this.headers();for(let l of o){let d=this.sortable&&l.dataset.sort!=="none";d&&!l.hasAttribute("data-sort")&&l.setAttribute("data-sort",""),d&&this.key(l)===this.sort?l.setAttribute("aria-sort",this.direction==="asc"?"ascending":"descending"):l.removeAttribute("aria-sort")}let n=o.findIndex(l=>this.key(l)===this.sort&&l.dataset.sort!=="none");if(this.sortable&&n!==-1){let l=this.direction==="desc"?-1:1,d=this.rows.sort((x,g)=>{let v=this.cellValue(x,n),f=this.cellValue(g,n),b=Number(v),w=Number(f);return(v!==""&&f!==""&&!Number.isNaN(b)&&!Number.isNaN(w)?b-w:v.localeCompare(f,void 0,{numeric:!0,sensitivity:"base"}))*l}),h=t.tBodies[0];for(let x of d)h.appendChild(x)}let s=this.filter.trim().toLowerCase(),c=0;for(let l of this.rows){let d=!s||(l.textContent??"").toLowerCase().includes(s);l.hidden=!d,d&&c++}this.observer?.takeRecords(),this.observe(),this.emptyVisible=this.rows.length>0&&c===0}render(){let t=this.heading||this.searchable?e.html`<header>
                      ${this.heading?e.html`<span class="heading">${this.heading}</span>`:""}
                      <span class="spacer"></span>
                      ${this.searchable?e.html`<input
                                type="search"
                                .value=${this.filter}
                                placeholder=${this.searchPlaceholder}
                                aria-label=${this.searchPlaceholder}
                                @input=${this.onSearch}
                            />`:""}
                  </header>`:"";return e.html`${t}
            <div class="wrap" @click=${this.onHeadClick}><slot></slot></div>
            ${this.emptyVisible?e.html`<div class="empty">${this.emptyText}</div>`:""}`}};E.styles=[e.css`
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
        `,u],i([(0,e.property)()],E.prototype,"heading",2),i([(0,e.property)({type:Boolean})],E.prototype,"searchable",2),i([(0,e.property)({attribute:"search-placeholder"})],E.prototype,"searchPlaceholder",2),i([(0,e.property)()],E.prototype,"filter",2),i([(0,e.property)({type:Boolean})],E.prototype,"sortable",2),i([(0,e.property)()],E.prototype,"sort",2),i([(0,e.property)()],E.prototype,"direction",2),i([(0,e.property)({attribute:"empty-text"})],E.prototype,"emptyText",2),i([(0,e.property)({type:Boolean,reflect:!0})],E.prototype,"boxed",2),i([(0,e.state)()],E.prototype,"emptyVisible",2),E=i([(0,e.customElement)("teals-table")],E);var N=6,q=class extends e.LitElement{constructor(){super(...arguments);this.text="";this.placement="top";this.disabled=!1;this.open=!1;this.show=()=>{this.open||!this.text||this.disabled||(this.open=!0,this.updateComplete.then(()=>{let t=this.bubble;if(t){try{t.showPopover()}catch{}this.position()}}))};this.hide=()=>{if(this.open){this.open=!1;try{this.bubble?.hidePopover()}catch{}}};this.onKeydown=t=>{this.open&&t.key==="Escape"&&this.hide()}}connectedCallback(){super.connectedCallback(),this.addEventListener("mouseenter",this.show),this.addEventListener("mouseleave",this.hide),this.addEventListener("focusin",this.show),this.addEventListener("focusout",this.hide),this.addEventListener("keydown",this.onKeydown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.show),this.removeEventListener("mouseleave",this.hide),this.removeEventListener("focusin",this.show),this.removeEventListener("focusout",this.hide),this.removeEventListener("keydown",this.onKeydown)}position(){let t=this.bubble;if(!t)return;let o=this.getBoundingClientRect(),n=t.getBoundingClientRect(),s=window.innerWidth,c=window.innerHeight,l=0,d=0;this.placement==="top"||this.placement==="bottom"?(l=this.placement==="top"?o.top-n.height-N:o.bottom+N,this.placement==="top"&&l<0?l=o.bottom+N:this.placement==="bottom"&&l+n.height>c&&(l=o.top-n.height-N),d=o.left+o.width/2-n.width/2):(d=this.placement==="left"?o.left-n.width-N:o.right+N,this.placement==="left"&&d<0?d=o.right+N:this.placement==="right"&&d+n.width>s&&(d=o.left-n.width-N),l=o.top+o.height/2-n.height/2),d=Math.max(N,Math.min(d,s-n.width-N)),l=Math.max(N,Math.min(l,c-n.height-N)),t.style.left=`${d}px`,t.style.top=`${l}px`}render(){return e.html`
            <slot></slot>
            ${this.text&&!this.disabled?e.html`<span class="bubble ${this.open?"open":""}" popover="manual" role="tooltip">${this.text}</span>`:e.nothing}
        `}};q.styles=[e.css`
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
        `,u],i([(0,e.property)()],q.prototype,"text",2),i([(0,e.property)({reflect:!0})],q.prototype,"placement",2),i([(0,e.property)({type:Boolean})],q.prototype,"disabled",2),i([(0,e.state)()],q.prototype,"open",2),i([(0,e.query)(".bubble")],q.prototype,"bubble",2),q=i([(0,e.customElement)("teals-tooltip")],q);var K=class extends e.LitElement{constructor(){super(...arguments);this.placement="bottom-start";this.open=!1;this.onTriggerClick=t=>{this.open?this.hide():this.show(t.detail===0)};this.onPanelClick=t=>{let o=t.target.closest?.(".tl-menu-item");o&&o.matches("button, a")&&!o.hasAttribute("data-keep-open")&&this.hide()};this.onOutsideClick=t=>{this.open&&!t.composedPath().includes(this)&&this.hide()};this.onKeydown=t=>{if(this.open){if(t.key==="Escape"){let o=this.contains(document.activeElement);if(this.hide(),o){let n=this.querySelector("[slot=trigger]");(n?.shadowRoot?.querySelector("button, a")??n)?.focus()}return}(this.contains(document.activeElement)||t.composedPath().includes(this))&&this.moveFocus(t)}}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.onOutsideClick),document.addEventListener("keydown",this.onKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this.onOutsideClick),document.removeEventListener("keydown",this.onKeydown),this.pin?.release()}show(t=!1){this.open||(this.open=!0,this.updateComplete.then(()=>{this.pin=re(this.panel,this.anchor,{placement:this.placement}),t&&this.menuItems()[0]?.focus(),this.dispatchEvent(new CustomEvent("popover-toggle",{detail:{open:!0},bubbles:!0}))}))}hide(){this.open&&(this.open=!1,this.pin?.release(),this.pin=void 0,this.dispatchEvent(new CustomEvent("popover-toggle",{detail:{open:!1},bubbles:!0})))}toggle(){this.open?this.hide():this.show()}menuItems(){return[...this.querySelectorAll(":scope > .tl-menu .tl-menu-item, :scope > .tl-menu-item")].filter(t=>!t.matches(":disabled, [aria-disabled='true']")&&t.getClientRects().length>0)}moveFocus(t){let o=this.menuItems();if(!o.length)return;let n=o.indexOf(document.activeElement),s=-1;t.key==="ArrowDown"?s=n<0?0:(n+1)%o.length:t.key==="ArrowUp"?s=n<=0?o.length-1:n-1:t.key==="Home"?s=0:t.key==="End"&&(s=o.length-1),!(s<0)&&(t.preventDefault(),o[s].focus())}render(){return e.html`
            <span class="anchor" @click=${this.onTriggerClick}>
                <slot name="trigger"></slot>
            </span>
            <div class="panel ${this.open?"open":""}" popover="manual" role="dialog" @click=${this.onPanelClick}>
                <slot></slot>
            </div>
        `}};K.styles=[e.css`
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
        `,u],i([(0,e.property)()],K.prototype,"placement",2),i([(0,e.state)()],K.prototype,"open",2),i([(0,e.query)(".anchor")],K.prototype,"anchor",2),i([(0,e.query)(".panel")],K.prototype,"panel",2),K=i([(0,e.customElement)("teals-popover")],K);var bt="(max-width: 900px)",U=class extends e.LitElement{constructor(){super(...arguments);this.active="";this.collapsed=!1;this.open=!1;this.label="Main";this.titled=new WeakSet;this.onClick=t=>{let o=t.target.closest?.(".tl-nav-item");if(!o||!this.contains(o))return;if(o.matches(".tl-nav-sub > summary")&&this.collapsed&&!matchMedia(bt).matches){this.toggleCollapsed(!1);return}if(o.tagName==="SUMMARY")return;let n=o.dataset.panel;n&&(this.active=n,this.dispatchEvent(new CustomEvent("tab-change",{detail:{panel:n},bubbles:!0}))),this.open&&this.toggleDrawer(!1)};this.onKeydown=t=>{t.key==="Escape"&&this.open&&this.toggleDrawer(!1)}}connectedCallback(){super.connectedCallback(),this.collapsed=localStorage.getItem(D("sidenav"))==="rail",this.addEventListener("click",this.onClick),document.addEventListener("keydown",this.onKeydown),window.dispatchEvent(new CustomEvent("teals-sidenav-change"))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this.onClick),document.removeEventListener("keydown",this.onKeydown),window.dispatchEvent(new CustomEvent("teals-sidenav-change"))}firstUpdated(){let t=this.panelItems();t.length&&!this.active&&(this.active=t[0].dataset.panel??""),!t.length&&!this.querySelector(".tl-nav-item[aria-current]")&&this.markCurrentLink();for(let o of this.querySelectorAll("details.tl-nav-sub"))o.querySelector(":scope > :not(summary)[aria-current]")&&(o.open=!0)}updated(){this.syncPanels(),this.syncTitles()}toggleDrawer(t){let o=t??!this.open;o!==this.open&&(this.open=o,this.dispatchEvent(new CustomEvent("drawer-toggle",{detail:{open:o},bubbles:!0})),o&&this.updateComplete.then(()=>{(this.querySelector(".tl-nav-item[aria-current]")??this.querySelector(".tl-nav-item"))?.focus()}))}toggleCollapsed(t){this.collapsed=t??!this.collapsed,localStorage.setItem(D("sidenav"),this.collapsed?"rail":"full")}panelItems(){return[...this.querySelectorAll(".tl-nav-item[data-panel]")]}markCurrentLink(){let t=location.pathname.replace(/\/+$/,"")||"/",o,n=-1;for(let s of this.querySelectorAll("a.tl-nav-item[href]")){let c=new URL(s.href,location.href).pathname.replace(/\/+$/,"")||"/";(c===t||c!=="/"&&t.startsWith(c+"/")||c==="/"&&t==="/")&&c.length>n&&(o=s,n=c.length)}o?.setAttribute("aria-current","page")}syncPanels(){let t=this.panelItems();if(t.length){for(let o of t)o.dataset.panel===this.active?o.setAttribute("aria-current","page"):o.removeAttribute("aria-current");for(let o of document.querySelectorAll("[data-tab-panel]"))o.classList.toggle("active",o.dataset.tabPanel===this.active)}}syncTitles(){for(let t of this.querySelectorAll(".tl-nav-item"))if(this.collapsed&&!t.title){let o=t.querySelector(":scope > span:not(.tl-badge)")??t;t.title=o.textContent?.trim().replace(/\s+/g," ")??"",this.titled.add(t)}else!this.collapsed&&this.titled.has(t)&&(t.removeAttribute("title"),this.titled.delete(t))}render(){let t=e.svg`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/></svg>`;return e.html`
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
                        ${t}
                    </button>
                </div>
            </div>
        `}};U.styles=[e.css`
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
        `,u],i([(0,e.property)()],U.prototype,"active",2),i([(0,e.property)({type:Boolean,reflect:!0})],U.prototype,"collapsed",2),i([(0,e.property)({type:Boolean,reflect:!0})],U.prototype,"open",2),i([(0,e.property)()],U.prototype,"label",2),U=i([(0,e.customElement)("teals-sidenav")],U);function Oe(r,a="info",t=3e3){let o=document.querySelector(".tl-toast-stack");o||(o=document.createElement("div"),o.className="tl-toast-stack",document.body.appendChild(o));let n=document.createElement("div");return n.className=`tl-toast ${a}`,n.setAttribute("role","status"),n.textContent=r,o.appendChild(n),window.setTimeout(()=>{n.classList.add("out"),n.addEventListener("transitionend",()=>n.remove(),{once:!0}),window.setTimeout(()=>n.remove(),600)},t),n}function X(r,a){let t=document.createElement("teals-button");return a&&t.setAttribute("variant",a),t.textContent=r,t}function Le(r){let a=document.createElement("dialog");return a.className="tl-dialog",r(a),a.addEventListener("close",()=>a.remove(),{once:!0}),document.body.appendChild(a),a.showModal(),a}function Re(r={}){let{title:a,content:t,actions:o=[],dismissable:n=!0}=r,s=Le(c=>{if(a){let l=document.createElement("h3");l.textContent=a,c.append(l)}if(typeof t=="string"){let l=document.createElement("p");l.className="tl-dialog-text",l.textContent=t,c.append(l)}else t&&c.append(t);if(o.length){let l=document.createElement("div");l.className="tl-dialog-actions";for(let d of o){let h=X(d.label,d.variant);d.danger&&h.classList.add("tl-danger"),h.addEventListener("click",()=>{d.onClick?d.onClick(c):d.close!==!1&&c.close()}),l.append(h)}c.append(l)}});return n||s.addEventListener("cancel",c=>c.preventDefault()),s}function qe(r,a={}){let{title:t="Confirm",confirmLabel:o="Confirm",cancelLabel:n="Cancel",danger:s=!1}=a;return new Promise(c=>{let l=!1;Le(h=>{let x=document.createElement("h3");x.textContent=t;let g=document.createElement("p");g.className="tl-dialog-text",g.textContent=r;let v=X(n);v.addEventListener("click",()=>h.close());let f=X(o,"primary");s&&f.classList.add("tl-danger"),f.addEventListener("click",()=>{l=!0,h.close()});let b=document.createElement("div");b.className="tl-dialog-actions",b.append(v,f),h.append(x,g,b)}).addEventListener("close",()=>c(l),{once:!0})})}function ze(r,a={}){let{title:t="Input",placeholder:o="",value:n="",confirmLabel:s="OK",cancelLabel:c="Cancel"}=a;return new Promise(l=>{let d=null,h=document.createElement("input");Le(g=>{let v=document.createElement("h3");v.textContent=t;let f=document.createElement("p");f.className="tl-dialog-text",f.textContent=r,h.type="text",h.className="tl-dialog-input",h.placeholder=o,h.value=n;let b=()=>{d=h.value,g.close()};h.addEventListener("keydown",T=>{T.key==="Enter"&&(T.preventDefault(),b())});let w=X(c);w.addEventListener("click",()=>g.close());let F=X(s,"primary");F.addEventListener("click",b);let M=document.createElement("div");M.className="tl-dialog-actions",M.append(w,F),g.append(v,f,h,M)}).addEventListener("close",()=>l(d),{once:!0}),requestAnimationFrame(()=>{h.focus(),h.select()})})}function De(r,a){let{title:t="Input",fields:o,confirmLabel:n="OK",cancelLabel:s="Cancel",danger:c=!1}=a;return new Promise(l=>{let d=null,h=[],x=null;Le(v=>{let f=document.createElement("h3");if(f.textContent=t,v.append(f),r){let p=document.createElement("p");p.className="tl-dialog-text",p.textContent=r,v.append(p)}let b=document.createElement("div");b.className="tl-stack tl-dialog-fields";for(let p of o){if(p.type==="static"){b.append(yt(p));continue}let k=document.createElement("div");k.className="tl-field";let $=document.createElement("span");$.className="tl-label",$.textContent=p.label??p.name,k.append($);let L,O=()=>null;if(p.type==="select"){let m=document.createElement("teals-select");m.setAttribute("name",p.name),m.setAttribute("label",p.label??p.name),p.placeholder&&m.setAttribute("placeholder",p.placeholder);for(let de of p.options??[]){let Ce=document.createElement("option");Ce.value=de.value,Ce.textContent=de.label,m.append(Ce)}p.value!==void 0&&m.setAttribute("value",String(p.value)),k.append(m),L=()=>m.value??""}else if(p.type==="textarea"){let m=document.createElement("teals-textarea");m.label=p.label??p.name,p.placeholder&&(m.placeholder=p.placeholder),p.rows!==void 0&&(m.rows=p.rows),m.autosize=p.autosize===!0,m.value=p.value===void 0?"":String(p.value),k.append(m),O=()=>m.textarea,L=()=>m.value}else if(p.type==="pairs"){let m=xt(p,()=>w());k.append(m.el),L=m.read}else if(p.type==="checkbox"){let m=document.createElement("input");m.type="checkbox",m.checked=p.value===!0,k.classList.add("tl-field-row"),k.prepend(m),O=()=>m,L=()=>m.checked}else{let m=document.createElement("input");m.type=p.type??"text",p.placeholder&&(m.placeholder=p.placeholder),p.min!==void 0&&(m.min=String(p.min)),p.max!==void 0&&(m.max=String(p.max)),p.step!==void 0&&(m.step=String(p.step)),m.value=p.value===void 0?"":String(p.value),m.addEventListener("keydown",de=>{de.key==="Enter"&&(de.preventDefault(),w())}),k.append(m),O=()=>m,L=()=>p.type==="number"?m.value.trim()===""?null:Number(m.value):m.value}x||(x=k.querySelector("input, teals-textarea, teals-select"));let z=null;p.hint&&(z=document.createElement("span"),z.className="tl-hint",z.textContent=p.hint,k.append(z)),h.push({field:p,wrap:k,hint:z,read:L,control:O}),b.append(k)}let w=()=>{let p={};for(let $ of h)p[$.field.name]=$.read();let k=!0;for(let $ of h){let L=p[$.field.name],O=null,z=$.control();$.field.required&&(L===""||L===null||L===!1||Number.isNaN(L)||Array.isArray(L)&&L.length===0)?O="Required.":z&&!z.checkValidity()?O=z.validationMessage:$.field.validate&&(O=$.field.validate(L,p)??null),wt($,O),O&&(k=!1)}k&&(d=p,v.close())},F=X(s);F.addEventListener("click",()=>v.close());let M=X(n,"primary");c&&M.classList.add("tl-danger"),M.addEventListener("click",w);let T=document.createElement("div");T.className="tl-dialog-actions",T.append(F,M),v.append(b,T)}).addEventListener("close",()=>l(d),{once:!0}),requestAnimationFrame(()=>x?.focus())})}var gt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';function xt(r,a){let t=r.keyLabel??"Key",o=r.valueLabel??"Value",n=document.createElement("div");n.className="tl-pairs",n.setAttribute("role","group"),n.setAttribute("aria-label",r.label??r.name);let s=document.createElement("div");s.className="tl-pairs-head",s.setAttribute("aria-hidden","true");for(let v of[t,o]){let f=document.createElement("span");f.textContent=v,s.append(f)}let c=document.createElement("div");c.className="tl-pairs-list";let l=(v,f,b)=>{let w=document.createElement("input");return w.type="text",w.value=v,w.placeholder=b,w.setAttribute("aria-label",f),w.addEventListener("keydown",F=>{F.key==="Enter"&&(F.preventDefault(),a())}),w},d=(v="",f="")=>{let b=document.createElement("div");b.className="tl-pairs-row";let w=l(v,t,r.placeholder??""),F=l(f,o,""),M=document.createElement("teals-icon-button");return M.setAttribute("small",""),M.setAttribute("label","Remove row"),M.innerHTML=gt,M.addEventListener("click",()=>{let T=b.nextElementSibling??b.previousElementSibling;b.remove(),c.children.length||d(),(T??c.firstElementChild)?.querySelector("input")?.focus()}),b.append(w,F,M),c.append(b),w},h=Array.isArray(r.value)?r.value:[];for(let[v,f]of h)d(String(v??""),String(f??""));h.length||d();let x=X(r.addLabel??"Add");return x.className="tl-pairs-add",x.addEventListener("click",()=>d().focus()),n.append(s,c,x),{el:n,read:()=>[...c.querySelectorAll(".tl-pairs-row")].map(v=>{let[f,b]=v.querySelectorAll("input");return[f.value,b.value]}).filter(([v,f])=>v.trim()!==""||f.trim()!=="")}}function yt(r){let a=document.createElement("div");a.className="tl-field";let t=document.createElement("span");t.className="tl-label",t.textContent=r.label??r.name;let o=l=>{let d=document.createElement("div");return d.className=r.mono?"tl-static mono":"tl-static",d.textContent=l,d},n=r.value,s;if(Array.isArray(n)&&n.length>0&&n.every(l=>Array.isArray(l))){s=document.createElement("div"),s.className="tl-static-pairs";for(let[l,d]of n){let h=document.createElement("div");h.className="tl-pairs-row",h.append(o(String(l??"")),o(String(d??""))),s.append(h)}}else{let l=Array.isArray(n)?n.map(String):n===void 0||n===""?[]:[String(n)];s=o(l.length?l.join(`
`):r.placeholder??"\u2014"),l.length||s.classList.add("empty")}if(a.append(t,s),r.hint){let l=document.createElement("span");l.className="tl-hint",l.textContent=r.hint,a.append(l)}return a}function wt(r,a){if(r.wrap.classList.toggle("invalid",!!a),!a&&!r.field.hint){r.hint?.remove(),r.hint=null;return}r.hint||(r.hint=document.createElement("span"),r.hint.className="tl-hint",r.wrap.append(r.hint)),r.hint.textContent=a??r.field.hint??""}window.teals={toast:Oe,confirm:qe,prompt:ze,form:De,modal:Re,registerIcon:Ne,registerIcons:Fe,applyAccent:ae,ACCENTS:be,applyFlavor:se,clearFlavor:ke,FLAVORS:xe,applyTheme:J,currentTheme:he,resolvedTheme:Z,THEMES:P,anchor:re};export{be as ACCENTS,xe as FLAVORS,P as THEMES,re as anchor,ae as applyAccent,se as applyFlavor,J as applyTheme,ke as clearFlavor,qe as confirm,he as currentTheme,De as form,Ie as getIcon,Re as modal,ze as prompt,Ne as registerIcon,Fe as registerIcons,Z as resolvedTheme,Oe as toast};
