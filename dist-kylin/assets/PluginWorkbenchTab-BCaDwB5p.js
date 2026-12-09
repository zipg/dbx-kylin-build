const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./dist-js-D0bf773G.js","./core-bZKCCQDm.js","./rolldown-runtime-Dd_uD5pT.js","./dist-js-D1NTUX5X.js","./path-BC4CyKHh.js"])))=>i.map(i=>d[i]);
import{$t as e,Bn as t,Dt as n,Ft as r,Mt as i,Nt as a,Rt as o,Un as s,Vt as c,Xt as l,gn as u,in as d,jn as f,jt as p,tn as m,zn as h,zt as g}from"./ui-BmzerXEh.js";import{t as _}from"./preload-helper-HclGiUj8.js";import{r as v}from"./marked-CG2gBj23.js";import{n as y}from"./vue-i18n-BzWjdg8x.js";import{t as b}from"./tauriRuntime-BY5TgTJX.js";import{t as x}from"./loader-circle-D-BgazGN.js";import{t as S}from"./triangle-alert-Fv7-8utQ.js";import{Gu as C,Of as w,Uf as T,Va as E,Wu as D,bo as O,yu as k}from"./api-CDi98xM7.js";import{r as A}from"./clipboard-DFhzc76Y.js";import{t as j}from"./useTheme-CSfdqxN6.js";import{n as M}from"./queryStore-Dtohope-.js";import{X as N,n as ee,nt as P,rt as F}from"./connectionStore-BDrUFqIK.js";import{t as I}from"./PluginRefreshState-yszzzD40.js";var L=`dbx-plugin`,R=`dbx-host`,z=1,B=2097152,V=8388608,H=536870912,te=class{constructor(e,t,n,r,i,a=`en`,o){v(this,`plugin`,void 0),v(this,`workbench`,void 0),v(this,`targetWindow`,void 0),v(this,`api`,void 0),v(this,`context`,void 0),v(this,`locale`,void 0),v(this,`theme`,void 0),this.plugin=e,this.workbench=t,this.targetWindow=r,this.api=i,this.context=F(n),this.locale=a,this.theme=o?P(o):void 0}handleWindowMessage(e){let t=this.targetWindow();return!t||e.source!==t||!$(e.data)||e.data.source!==L||e.data.version!==z?!1:e.data.type===`ready`?(this.sendInit(),!0):e.data.type===`shortcut`&&e.data.shortcut===`closeTab`?(this.api.closeTab?.(),!0):e.data.type!==`request`||!q(e.data)?!1:(this.handleRequest(e.data,t),!0)}sendInit(){this.post({source:R,version:z,type:`init`,pluginId:this.plugin.manifest.id,contributionId:this.workbench.id,locale:this.locale,theme:this.theme?P(this.theme):void 0,permissions:[...this.plugin.manifest.permissions||[]],context:F(this.context)})}updateContext(e){this.context=F(e),this.post({source:R,version:z,type:`context`,context:F(this.context)})}updateLocale(e){this.locale=e,this.post({source:R,version:z,type:`env`,locale:e})}updateTheme(e){this.theme=P(e),this.post({source:R,version:z,type:`env`,locale:this.locale,theme:this.theme})}forwardEvent(e){e.pluginId!==this.plugin.manifest.id||!this.hasPermission(`host.events`)||this.post({source:R,version:z,type:`event`,method:e.method,params:e.params})}forwardBinary(e){if(e.pluginId!==this.plugin.manifest.id||!this.hasPermission(`host.binary`))return;let t=this.targetWindow();if(!t)return;let n=X(e.dataBase64);t.postMessage({source:R,version:z,type:`binary`,channel:e.channel,data:n},`*`,[n])}async handleRequest(e,t){try{oe(e.params);let n=await this.dispatch(e.method,e.params,e.data);this.respond(t,e.id,{result:n??null})}catch(n){this.respond(t,e.id,{error:n instanceof Error?n.message:String(n)})}}async dispatch(e,t,n){if(e===`host.getContext`)return F(this.context);if(e===`backend.invoke`){let e=J(t,`backend.invoke params`),n=Y(e.method,`backend method`),r=e.timeoutMs===void 0?void 0:re(e.timeoutMs);return this.api.invoke(this.plugin.manifest.id,n,e.params??null,r)}if(e===`backend.notify`){let e=J(t,`backend.notify params`);return await this.api.notify(this.plugin.manifest.id,Y(e.method,`backend method`),e.params??null),null}if(e===`backend.sendBinary`){this.requirePermission(`host.binary`);let e=J(t,`backend.sendBinary params`),r=Y(e.channel,`binary channel`);if(n instanceof ArrayBuffer){if(n.byteLength>V)throw Error(`Plugin binary payload exceeds 8 MiB; chunk the transfer`);return await this.api.sendBinary(this.plugin.manifest.id,r,Z(new Uint8Array(n))),null}return await this.api.sendBinary(this.plugin.manifest.id,r,Q(e.dataBase64)),null}if(e===`ui.readAsset`){let e=J(t,`ui.readAsset params`);return this.api.readAsset(this.plugin.manifest.id,ae(e.path))}if(e===`host.openWorkbench`){if(this.requirePermission(`host.workbench`),!this.api.openWorkbench)throw Error(`Host workbench navigation is unavailable`);let e=J(t,`host.openWorkbench params`);return await this.api.openWorkbench(this.plugin.manifest.id,Y(e.contributionId,`workbench contribution`),$(e.context)?e.context:void 0),null}if(e===`host.openFilesystem`){if(this.requirePermission(`host.filesystem`),!this.api.openFilesystem)throw Error(`Host filesystem navigation is unavailable`);let e=J(t,`host.openFilesystem params`);return await this.api.openFilesystem(this.plugin.manifest.id,Y(e.providerId,`filesystem provider`),$(e.context)?e.context:void 0),null}if(e===`host.saveFile`){let e=$(t)?t:{},r;if(n instanceof ArrayBuffer)r=new Uint8Array(n);else if(typeof e.dataBase64==`string`)r=new Uint8Array(X(Q(e.dataBase64)));else throw Error(`host.saveFile requires transferred binary data or dataBase64`);if(r.byteLength>H)throw Error(`Plugin save payload exceeds ${H} bytes`);if(!this.api.saveFile)throw Error(`Host file saving is unavailable`);return this.api.saveFile(this.plugin.manifest.id,{fileName:ie(e.fileName),contentType:ie(e.contentType)},r)}if(e===`host.copy`){let e=$(t)?t:{};if(typeof e.text!=`string`||!e.text)throw Error(`host.copy requires text`);if(e.text.length>B)throw Error(`Plugin copy payload exceeds ${B} characters`);if(!this.api.copyText)throw Error(`Host clipboard is unavailable`);return await this.api.copyText(this.plugin.manifest.id,e.text),{success:!0}}throw Error(`Unsupported plugin host method '${e}'`)}requirePermission(e){if(!this.hasPermission(e))throw Error(`Plugin has not declared permission '${e}'`)}hasPermission(e){return(this.plugin.manifest.permissions||[]).includes(e)}respond(e,t,n){e.postMessage({source:R,version:z,type:`response`,id:t,...n},`*`)}post(e){this.targetWindow()?.postMessage(e,`*`)}};function U(e){let t=new Set;for(let n of e||[]){if(!n.startsWith(`host.network:`))continue;let e=n.slice(13);if(/^https:\/\/[A-Za-z0-9._-]+(?::[0-9]+)?$/.test(e)&&(t.add(e),t.size>=8))break}return[...t]}function ne(e,t,n){let r=U(t),i=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' blob:; style-src 'unsafe-inline' blob:; img-src data: blob:; font-src data: blob:; ${r.length>0?`connect-src ${r.join(` `)};`:`connect-src 'none';`} media-src data: blob:;">`,a=`<script>${K(n)}<\/script>`,o=`<style>${G()}</style>`,s=W(n),c=`${i}${o}${s?`<style>${s}</style>`:``}${a}`;return/<head(?:\s[^>]*)?>/i.test(e)?e.replace(/<head(?:\s[^>]*)?>/i,e=>`${e}${c}`):`<!doctype html><html><head>${c}</head><body>${e}</body></html>`}function W(e){if(!e||e.appearance!==`dark`&&e.appearance!==`light`)return``;let t=[`color-scheme: ${e.appearance}`],n=e.tokens&&typeof e.tokens==`object`?e.tokens:{};for(let[e,r]of Object.entries(n))!/^--[a-z0-9-]+$/i.test(e)||typeof r!=`string`||!r.trim()||/^[^"{}<>;]*$/.test(r)&&t.push(`${e}: ${r}`);return`:root{${t.join(`;`)}}`}function G(){return`:root { color-scheme: light dark; }
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: var(--font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif);
  font-size: 13px;
  line-height: 1.5;
  color: var(--color-foreground, #18181b);
  background: var(--color-background, #ffffff);
}
.dbx-card {
  border: 1px solid var(--color-border, #e4e4e7);
  border-radius: var(--radius-lg, 10px);
  background: var(--color-card, #ffffff);
  padding: 14px 16px;
}
.dbx-section-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-muted-foreground, #71717a);
  margin: 0 0 10px;
}
.dbx-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: var(--radius-md, 8px);
  border: 1px solid var(--color-border, #d4d4d8);
  background: var(--color-background, #ffffff);
  color: var(--color-foreground, #18181b);
  font-size: 13px;
  cursor: pointer;
}
.dbx-btn:hover { background: var(--color-muted, #f4f4f5); }
.dbx-btn--primary { background: var(--color-primary, #2563eb); border-color: var(--color-primary, #2563eb); color: var(--color-primary-foreground, #ffffff); }
.dbx-btn--primary:hover { background: var(--color-primary, #2563eb); opacity: 0.9; }
.dbx-btn--danger { background: var(--color-destructive, #dc2626); border-color: var(--color-destructive, #dc2626); color: var(--color-destructive-foreground, #ffffff); }
.dbx-btn--ghost { border-color: transparent; background: transparent; }
.dbx-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.dbx-label { display: inline-flex; font-size: 12px; font-weight: 500; color: var(--color-foreground, #18181b); }
.dbx-input, .dbx-select, .dbx-textarea {
  width: 100%;
  height: 30px;
  padding: 0 10px;
  border-radius: var(--radius-md, 8px);
  border: 1px solid var(--color-input, #d4d4d8);
  background: var(--color-background, #ffffff);
  color: var(--color-foreground, #18181b);
  font-size: 13px;
  font-family: inherit;
}
.dbx-textarea { height: auto; min-height: 64px; padding: 6px 10px; resize: vertical; }
.dbx-input:focus, .dbx-select:focus, .dbx-textarea:focus { outline: 2px solid var(--color-ring, #93c5fd); outline-offset: 1px; border-color: var(--color-ring, #93c5fd); }
.dbx-hint { font-size: 12px; color: var(--color-muted-foreground, #71717a); }
.dbx-row { display: grid; grid-template-columns: minmax(96px, auto) minmax(0, 1fr); gap: 8px 12px; align-items: center; margin-bottom: 10px; }
.dbx-table { width: 100%; border-collapse: collapse; font-size: 12px; }
.dbx-table th { text-align: left; font-weight: 600; color: var(--color-muted-foreground, #71717a); border-bottom: 1px solid var(--color-border, #e4e4e7); padding: 6px 8px; }
.dbx-table td { border-bottom: 1px solid var(--color-border, #e4e4e7); padding: 6px 8px; }
.dbx-badge { display: inline-flex; align-items: center; height: 20px; padding: 0 8px; border-radius: 999px; background: var(--color-primary-alpha, rgba(37, 99, 235, 0.12)); color: var(--color-primary, #2563eb); font-size: 11px; font-weight: 500; }
.dbx-link { color: var(--color-primary, #2563eb); text-decoration: none; cursor: pointer; }
.dbx-link:hover { text-decoration: underline; }`}function K(e){let t=Object.fromEntries(Object.entries(e?.tokens||{}).filter(([e,t])=>/^--[a-z0-9-]+$/i.test(e)&&typeof t==`string`&&!!t.trim()&&/^[^"{}<>;]*$/.test(t))),n=e&&(e.appearance===`dark`||e.appearance===`light`)?{appearance:e.appearance,tokens:t}:null;return`(() => {
    const pending = new Map();
    const listeners = { event: new Set(), binary: new Set(), init: new Set(), context: new Set() };
    let sequence = 0;
    let context;
    let locale = 'en';
    let theme;
    let resolveReady;
    const initialTheme = ${JSON.stringify(n).replace(/</g,`\\u003c`).replace(/>/g,`\\u003e`).replace(/\u2028/g,`\\u2028`).replace(/\u2029/g,`\\u2029`)};
    const applyTheme = (value) => {
      if (!value || typeof value !== 'object') return;
      theme = value;
      const root = document.documentElement;
      root.dataset.dbxTheme = theme.appearance === "dark" ? "dark" : "light";
      root.style.colorScheme = theme.appearance === "dark" ? "dark" : "light";
      const tokens = value.tokens && typeof value.tokens === 'object' ? value.tokens : {};
      for (const [name, tokenValue] of Object.entries(tokens)) {
        if (/^--[a-z0-9-]+$/i.test(name) && typeof tokenValue === 'string') root.style.setProperty(name, tokenValue);
      }
    };
    const ready = new Promise((resolve) => { resolveReady = resolve; });
    if (initialTheme) applyTheme(initialTheme);
    // Plugin UIs routinely hand reactive state (Vue Proxy arrays/objects)
    // straight to invoke(); postMessage cannot structured-clone a Proxy and
    // WebKit rejects with "The object can not be cloned.". Mirror the host's
    // structuredCloneSafe: clone when possible, otherwise recover the plain
    // data with a JSON round-trip (the sidecar transport is JSON anyway).
    const toPlain = (value) => {
      if (!value || typeof value !== 'object') return value;
      if (typeof structuredClone === 'function') {
        try { return structuredClone(value); } catch {}
      }
      return JSON.parse(JSON.stringify(value));
    };
    const request = (method, params, options = {}) => new Promise((resolve, reject) => {
      const id = String(++sequence);
      pending.set(id, { resolve, reject });
      const message = { source: '${L}', version: ${z}, type: 'request', id, method, params: toPlain(params) };
      if (options.transfer) {
        message.data = options.transfer;
        parent.postMessage(message, '*', [options.transfer]);
      } else {
        parent.postMessage(message, '*');
      }
    });
    const decode = (value) => Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
    const encode = (value) => {
      const bytes = value instanceof Uint8Array ? value : new Uint8Array(value);
      let binary = '';
      for (const byte of bytes) binary += String.fromCharCode(byte);
      return btoa(binary);
    };
    const stream = async (method, params = {}, options = {}) => {
      const streamId = options.streamId || (globalThis.crypto?.randomUUID?.() || 'stream-' + Date.now() + '-' + (++sequence));
      const closeMethod = options.closeMethod || 'filesystem/stream/close';
      let removeListener;
      let closeRequested = false;
      let resolveOpen;
      let rejectOpen;
      const metadata = {};
      const opened = new Promise((resolve, reject) => { resolveOpen = resolve; rejectOpen = reject; });
      const readable = new ReadableStream({
        start(controller) {
          const onEvent = (message) => {
            if (message?.method !== 'host.stream.chunk' && message?.method !== 'host.stream.end' && message?.method !== 'host.stream.error') return;
            const event = message.params || {};
            if (event.streamId !== streamId) return;
            if (message.method === 'host.stream.chunk') {
              try { controller.enqueue(decode(event.dataBase64 || '')); } catch (error) { controller.error(error); }
              return;
            }
            removeListener?.();
            removeListener = undefined;
            if (message.method === 'host.stream.error') {
              const error = new Error(event.message || 'Plugin stream failed');
              rejectOpen(error);
              controller.error(error);
            } else {
              Object.assign(metadata, event);
              controller.close();
            }
          };
          removeListener = () => listeners.event.delete(onEvent);
          listeners.event.add(onEvent);
          request('backend.invoke', { method, params: { ...(params || {}), streamId }, timeoutMs: options.timeoutMs }).then(resolveOpen, (error) => {
            removeListener?.();
            removeListener = undefined;
            rejectOpen(error);
            controller.error(error);
          });
        },
        cancel() {
          removeListener?.();
          removeListener = undefined;
          if (closeRequested) return undefined;
          closeRequested = true;
          return request('backend.invoke', { method: closeMethod, params: { streamId } }).catch(() => undefined);
        },
      });
      Object.assign(metadata, await opened);
      return { stream: readable, metadata };
    };
    window.dbxPlugin = Object.freeze({
      ready,
      get context() { return context; },
      get locale() { return locale; },
      get theme() { return theme; },
      request,
      invoke: (method, params, options = {}) => request('backend.invoke', { method, params, timeoutMs: options.timeoutMs }),
      stream,
      notify: (method, params) => request('backend.notify', { method, params }),
      sendBinary: (channel, data) => {
        if (typeof data === 'string') return request('backend.sendBinary', { channel, dataBase64: data });
        const bytes = data instanceof ArrayBuffer ? data : (data instanceof Uint8Array ? data.buffer : new Uint8Array(data).buffer);
        return request('backend.sendBinary', { channel }, { transfer: bytes });
      },
      readAsset: (path) => request('ui.readAsset', { path }),
      readAssetUrl: async (path) => {
        const asset = await request('ui.readAsset', { path });
        return URL.createObjectURL(new Blob([decode(asset.dataBase64)], { type: asset.contentType }));
      },
      openWorkbench: (contributionId, childContext) => request('host.openWorkbench', { contributionId, context: childContext }),
      openFilesystem: (providerId, childContext) => request('host.openFilesystem', { providerId, context: childContext }),
      saveFile: (options = {}, data) => {
        if (data === undefined) return request('host.saveFile', options);
        if (typeof data === 'string') return request('host.saveFile', { ...(options || {}), dataBase64: data });
        const bytes = data instanceof ArrayBuffer ? data : (data instanceof Uint8Array ? data.buffer : new Uint8Array(data).buffer);
        return request('host.saveFile', options, { transfer: bytes });
      },
      copy: (text) => request('host.copy', { text }),
      onEvent: (listener) => { listeners.event.add(listener); return () => listeners.event.delete(listener); },
      onBinary: (listener) => { listeners.binary.add(listener); return () => listeners.binary.delete(listener); },
      onContext: (listener) => { listeners.context.add(listener); return () => listeners.context.delete(listener); },
      onInit: (listener) => { listeners.init.add(listener); if (context !== undefined) listener(context); return () => listeners.init.delete(listener); },
      decodeBase64: decode,
      encodeBase64: encode,
    });
    addEventListener('message', (event) => {
      if (event.source !== parent || !event.data || event.data.source !== '${R}' || event.data.version !== ${z}) return;
      const message = event.data;
      if (message.type === 'response') {
        const handler = pending.get(message.id);
        if (!handler) return;
        pending.delete(message.id);
        if (message.error) handler.reject(new Error(message.error)); else handler.resolve(message.result);
      } else if (message.type === 'init') {
        context = message.context;
        locale = typeof message.locale === 'string' ? message.locale : 'en';
        applyTheme(message.theme);
        resolveReady(context);
        listeners.init.forEach((listener) => listener(context));
        // Plugin listeners register on the document (onHostThemeChange);
        // bare dispatchEvent targets window, which document listeners never
        // receive — env theme pushes were silently lost.
        document.dispatchEvent(new CustomEvent('dbx-plugin-init', { detail: message }));
      } else if (message.type === 'context') {
        context = message.context;
        listeners.context.forEach((listener) => listener(context));
        document.dispatchEvent(new CustomEvent('dbx-plugin-context', { detail: context }));
      } else if (message.type === 'env') {
        if (typeof message.locale === 'string') locale = message.locale;
        if (message.theme) applyTheme(message.theme);
        listeners.event.forEach((listener) => listener(message));
        document.dispatchEvent(new CustomEvent('dbx-plugin-env', { detail: message }));
      } else if (message.type === 'event') {
        listeners.event.forEach((listener) => listener(message));
        document.dispatchEvent(new CustomEvent('dbx-plugin-event', { detail: message }));
      } else if (message.type === 'binary') {
        const payload = { channel: message.channel, data: message.data ? new Uint8Array(message.data) : new Uint8Array(0) };
        listeners.binary.forEach((listener) => listener(payload));
        document.dispatchEvent(new CustomEvent('dbx-plugin-binary', { detail: payload }));
      }
    });
    addEventListener('keydown', (event) => {
      const key = typeof event.key === 'string' ? event.key.toLowerCase() : '';
      if (key !== 'w' || (!event.metaKey && !event.ctrlKey) || event.altKey || event.shiftKey || event.isComposing) return;
      event.preventDefault();
      event.stopPropagation();
      parent.postMessage({ source: '${L}', version: ${z}, type: 'shortcut', shortcut: 'closeTab' }, '*');
    }, true);
    parent.postMessage({ source: '${L}', version: ${z}, type: 'ready' }, '*');
  })();`}function q(e){return typeof e.id==`string`&&e.id.length>0&&e.id.length<=128&&typeof e.method==`string`&&e.method.length>0&&e.method.length<=128}function J(e,t){if(!$(e))throw Error(`${t} must be an object`);return e}function Y(e,t){if(typeof e!=`string`||!/^[A-Za-z0-9][A-Za-z0-9._:/-]{0,255}$/.test(e))throw Error(`${t} is invalid`);return e}function re(e){if(typeof e!=`number`||!Number.isFinite(e))throw Error(`timeoutMs must be a number`);return Math.min(12e4,Math.max(1,Math.round(e)))}function X(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e+=1)n[e]=t.charCodeAt(e);return n.buffer}function Z(e){let t=``,n=32768;for(let r=0;r<e.length;r+=n)t+=String.fromCharCode(...e.subarray(r,r+n));return btoa(t)}function Q(e){if(typeof e!=`string`||e.length>B*2||!/^[A-Za-z0-9+/]*={0,2}$/.test(e))throw Error(`Binary payload must be base64`);return e}function ie(e){return typeof e==`string`&&e.trim()?e.trim():void 0}function ae(e){if(typeof e!=`string`||!e||e.startsWith(`/`)||e.split(`/`).some(e=>!e||e===`.`||e===`..`))throw Error(`Plugin asset path is invalid`);return e}function oe(e){if(e!==void 0&&new TextEncoder().encode(JSON.stringify(e)).byteLength>B)throw Error(`Plugin bridge request is too large`)}function $(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}var se={class:`relative flex size-full min-h-40 overflow-hidden bg-background`},ce={key:0,class:`absolute inset-0 z-10 flex items-center justify-center bg-background text-sm text-muted-foreground`},le={key:1,class:`m-auto flex max-w-lg items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive`},ue=[`title`,`srcdoc`],de=c({__name:`PluginWorkbenchHost`,props:{plugin:{},contribution:{},context:{default:()=>({})}},emits:[`ready`,`error`,`openWorkbench`,`openFilesystem`,`closeTab`],setup(a,{emit:c}){let v=a,O=c,{t:M,locale:N}=y(),{isDark:ee,themeRevision:P}=j(),F=f(),I=f(``),L=f(!0),R=f(!1),z=f(``),B,V,H=!1,U=0,W=p(()=>`${v.plugin.manifest.name} · ${v.contribution.label}`);function G(){let e={};if(typeof document<`u`){let t=getComputedStyle(document.documentElement);for(let n of t)if(!(!n.startsWith(`--`)||n.startsWith(`--dbx-`))&&/^--(color|radius|font)/.test(n)){let r=t.getPropertyValue(n).trim();r&&(e[n]=r)}}return{appearance:ee.value?`dark`:`light`,tokens:e}}function K(){B=new te(v.plugin,v.contribution,v.context,()=>F.value?.contentWindow||null,{invoke:E,notify:k,sendBinary:w,readAsset:D,openWorkbench:async(e,t,n)=>O(`openWorkbench`,e,t,n),openFilesystem:async(e,t,n)=>O(`openFilesystem`,e,t,n),closeTab:()=>O(`closeTab`),saveFile:(e,t,n)=>J(t,n),copyText:(e,t)=>A(t)},N.value,G())}function q(e){let t=((e||``).split(/[\\/]/).pop()||``).replace(/[\u0000-\u001f<>:"|?*]+/g,``).trim();return t&&t!==`.`&&t!==`..`?t:`download.bin`}async function J(e,t){let n=q(e.fileName);if(b()){let{save:e}=await _(async()=>{let{save:e}=await import(`./dist-js-D0bf773G.js`);return{save:e}},__vite__mapDeps([0,1,2]),import.meta.url),{writeFile:r}=await _(async()=>{let{writeFile:e}=await import(`./dist-js-D1NTUX5X.js`);return{writeFile:e}},__vite__mapDeps([3,1,2,4]),import.meta.url),i=n.includes(`.`)?n.split(`.`).pop():``,a=await e({defaultPath:n,filters:i?[{name:i.toUpperCase(),extensions:[i]}]:void 0});return a?(await r(a,t),{path:a}):null}let r=URL.createObjectURL(new Blob([t.buffer],{type:e.contentType||`application/octet-stream`})),i=document.createElement(`a`);return i.href=r,i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(r),0),{path:n}}function Y(e){let t=e.trim();if(!(!t||/^(?:blob:|data:|https?:|\/\/)/i.test(t)))try{let e=new URL(t,`https://dbx-plugin.invalid/`);if(e.origin!==`https://dbx-plugin.invalid`)return;let n=decodeURIComponent(e.pathname).replace(/^\/+/,``);return!n||n.split(`/`).some(e=>e===`..`)?void 0:n}catch{return}}async function re(e,t){let n=new DOMParser().parseFromString(e,`text/html`),r=[...n.querySelectorAll(`script[src], link[rel='stylesheet'][href]`)];for(let e of r){let r=e.getAttribute(e.tagName===`SCRIPT`?`src`:`href`),i=r?Y(r):void 0;if(!i)continue;let a=await D(t,i),o=new TextDecoder().decode(Uint8Array.from(atob(a.dataBase64),e=>e.charCodeAt(0)));if(e.tagName===`SCRIPT`){let t=n.createElement(`script`);for(let n of[...e.attributes])n.name!==`src`&&t.setAttribute(n.name,n.value);t.textContent=o,e.replaceWith(t)}else{let t=n.createElement(`style`);t.textContent=o,e.replaceWith(t)}}return n.documentElement.outerHTML}async function X(){let e=++U;B=void 0,L.value=!0,R.value=!1,z.value=``;try{if(!v.plugin.compatibility.compatible)throw Error((v.plugin.compatibility.errors||[]).join(`; `)||M(`pluginPlatform.pluginIncompatible`));let t=await C(v.plugin.manifest.id);if(H||e!==U)return;let n=Uint8Array.from(atob(t.dataBase64),e=>e.charCodeAt(0)),r=await re(new TextDecoder().decode(n),v.plugin.manifest.id);if(H||e!==U||(I.value=ne(r,v.plugin.manifest.permissions,G()),await l(),H||e!==U))return;K()}catch(t){if(H||e!==U)return;z.value=t instanceof Error?t.message:String(t),O(`error`,z.value)}finally{!H&&e===U&&(L.value=!1)}}function Z(e){B?.handleWindowMessage(e)}function Q(){let e=U,t=()=>{!H&&e===U&&(R.value=!0)};requestAnimationFrame(()=>requestAnimationFrame(t)),setTimeout(t,400),B?.sendInit(),O(`ready`)}return m(async()=>{window.addEventListener(`message`,Z);let e=await T(e=>B?.forwardEvent(e),e=>B?.forwardBinary(e));if(H){e();return}V=e,await X()}),u(()=>[v.plugin.manifest.id,v.plugin.manifest.version,v.contribution.id],()=>void X()),u(()=>v.context,e=>B?.updateContext(e??{}),{deep:!0}),u(N,e=>B?.updateLocale(e)),u(P,()=>B?.updateTheme(G())),e(()=>{H=!0,U+=1,B=void 0,window.removeEventListener(`message`,Z),V?.()}),(e,a)=>(d(),r(`div`,se,[L.value?(d(),r(`div`,ce,[g(h(x),{class:`mr-2 size-4 animate-spin`}),o(` `+s(h(M)(`pluginPlatform.loadingTitle`,{title:W.value})),1)])):z.value?(d(),r(`div`,le,[g(h(S),{class:`mt-0.5 size-4 shrink-0`}),i(`span`,null,s(z.value),1)])):(d(),r(n,{key:2},[i(`iframe`,{ref_key:`iframe`,ref:F,title:W.value,srcdoc:I.value,sandbox:`allow-scripts`,allow:`clipboard-write`,referrerpolicy:`no-referrer`,class:`size-full border-0 bg-transparent`,onLoad:Q},null,40,ue),i(`div`,{class:t([`absolute inset-0 z-10 flex items-center justify-center bg-background text-sm text-muted-foreground transition-opacity duration-150 ease-out`,R.value?`pointer-events-none opacity-0`:`opacity-100`])},[g(h(x),{class:`mr-2 size-4 animate-spin`}),o(` `+s(h(M)(`pluginPlatform.loadingTitle`,{title:W.value})),1)],2)],64))]))}}),fe={class:`flex size-full min-h-0`},pe={key:1,class:`m-auto flex items-center text-sm text-muted-foreground`},me={key:2,class:`m-auto flex max-w-lg items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive`},he=c({__name:`PluginWorkbenchTab`,props:{pluginId:{},contributionId:{},connectionId:{},context:{}},emits:[`closeTab`],setup(e,{expose:t,emit:n}){let c=e,{t:l,locale:_}=y(),v=n,b=ee(),C=M(),w=f([]),T=f(!0),E=f(``),D=f(!1),k=0,A=p(()=>c.connectionId||(typeof c.context?.connectionId==`string`?c.context.connectionId:void 0)),j=p(()=>N(w.value,_.value).findWorkbench(c.pluginId,c.contributionId));async function P(){let e=++k;T.value=!0,E.value=``;try{let t=await O();if(e!==k)return;if(w.value=t,!j.value)throw Error(l(`pluginPlatform.workbenchUnavailable`,{pluginId:c.pluginId,contributionId:c.contributionId}))}catch(t){if(e!==k)return;E.value=t instanceof Error?t.message:String(t)}finally{e===k&&(T.value=!1)}}async function F(){D.value=!1,T.value=!0,E.value=``;try{A.value&&await b.ensureConnected(A.value),await P()}catch(e){T.value=!1,E.value=e instanceof Error?e.message:String(e)}}function L(){let e=A.value;if(D.value=!!e&&!b.connectedIds.has(e),D.value){T.value=!1,E.value=``;return}P()}function R(e,t,n){let r=N(w.value,_.value).findWorkbench(e,t);C.openPluginWorkbench(e,t,{title:r?.contribution.label||t,context:n})}function z(e,t,n){let r=N(w.value,_.value).listFilesystemProviders().find(n=>n.plugin.manifest.id===e&&n.contribution.id===t);if(!r)throw Error(l(`pluginPlatform.filesystemUnavailable`,{pluginId:e,providerId:t}));C.openPluginFilesystem(e,t,{title:r.contribution.label,connectionId:typeof n?.connectionId==`string`?n.connectionId:void 0,rootUri:r.contribution.root_uri,currentUri:typeof n?.uri==`string`?n.uri:void 0})}return m(L),u(()=>[c.pluginId,c.contributionId,c.connectionId,c.context?.connectionId],L),t({refresh:F}),(t,n)=>(d(),r(`div`,fe,[D.value?(d(),a(I,{key:0,onRefresh:n[0]||(n[0]=e=>void F())})):T.value?(d(),r(`div`,pe,[g(h(x),{class:`mr-2 size-4 animate-spin`}),o(s(h(l)(`pluginPlatform.loadingWorkbench`)),1)])):E.value||!j.value?(d(),r(`div`,me,[g(h(S),{class:`mt-0.5 size-4 shrink-0`}),i(`span`,null,s(E.value||h(l)(`pluginPlatform.workbenchUnavailableFallback`)),1)])):(d(),a(de,{key:3,class:`min-h-0 flex-1`,plugin:j.value.plugin,contribution:j.value.contribution,context:e.context,onOpenWorkbench:R,onOpenFilesystem:z,onCloseTab:n[1]||(n[1]=e=>v(`closeTab`))},null,8,[`plugin`,`contribution`,`context`]))]))}});export{he as default};