import{Cn as e}from"./pluginFloatingWindow-D5_oXT4u.js";import{eo as t,pa as n}from"./api-CWSwXwrs.js";async function r(e){if(e.databaseType===`xugu`)return f((await t(e.connectionId,e.database,e.schema||e.database,e.routineName,`PROCEDURE`)).source).parameters;let r=o(e);return r?w(await n(e.connectionId,e.database,r,e.schema,void 0,{maxRows:200,pageSize:200}),e.databaseType):[]}async function i(r){let{connectionId:i,database:a,schema:o,packageName:s,member:c}=r,l=await t(i,a,o,s,`PACKAGE`);if(!e(l.source).some(e=>!e.isFunction&&e.databaseName===c.databaseName&&e.databaseParameterNames.length===c.databaseParameterNames.length&&e.databaseParameterNames.every((t,n)=>t===c.databaseParameterNames[n]&&e.parameterTypes[n]===c.parameterTypes[n])))return{unavailable:`notCallable`};let u=`
SELECT
  a.ARGUMENT_NAME AS "name",
  a.DATA_TYPE AS "data_type",
  a.IN_OUT AS "mode",
  a.POSITION AS "ordinal",
  a.DEFAULTED AS "has_default",
  COUNT(DISTINCT p.SUBPROGRAM_ID) OVER () AS "signature_count"
FROM ALL_PROCEDURES p
LEFT JOIN ALL_ARGUMENTS a ON a.OWNER = p.OWNER
  AND a.OBJECT_ID = p.OBJECT_ID
  AND a.SUBPROGRAM_ID = p.SUBPROGRAM_ID
  AND a.DATA_LEVEL = 0
WHERE p.OWNER = ${N(o)}
  AND p.OBJECT_NAME = ${N(s)}
  AND p.OBJECT_TYPE = 'PACKAGE'
  AND p.PROCEDURE_NAME = ${N(c.databaseName)}
ORDER BY p.SUBPROGRAM_ID, a.SEQUENCE`.trim(),d=Math.max(c.databaseParameterNames.length+1,2),f=await n(i,a,u,o,void 0,{maxRows:d,pageSize:d}),p=Number(f.rows[0]?.[5]);if(p>1)return{unavailable:`overloaded`};if(p!==1||f.rows.some(e=>Number(e[3])===0&&e[1]))return{unavailable:`notCallable`};let m=f.rows.filter(e=>Number(e[3])>0);return m.length!==c.databaseParameterNames.length||!m.every((e,t)=>e[0]===c.databaseParameterNames[t])?{unavailable:`notCallable`}:{parameters:w({...f,rows:m},`oracle`)}}function a(e){return e===`postgres`||e===`mysql`||e===`doris`||e===`starrocks`||e===`sqlserver`||e===`oracle`||e===`dameng`||e===`oceanbase-oracle`||e===`databend`||e===`xugu`}function o(e){if(!a(e.databaseType))return null;let t=N(e.schema||(e.databaseType===`postgres`?`public`:``)||(e.databaseType===`mysql`||e.databaseType===`doris`||e.databaseType===`starrocks`?e.database:``)),n=N(e.routineName);return e.databaseType===`postgres`?`
SELECT
  NULLIF(arg.name, '') AS name,
  arg.data_type,
  CASE arg.mode
    WHEN 'i' THEN 'IN'
    WHEN 'o' THEN 'OUT'
    WHEN 'b' THEN 'INOUT'
    WHEN 'v' THEN 'IN'
    WHEN 't' THEN 'OUT'
    ELSE 'IN'
  END AS mode,
  arg.ordinal,
  CASE
    WHEN COALESCE(arg.mode, 'i') IN ('i', 'b', 'v') AND p.pronargdefaults > 0 AND arg.input_ordinal > p.pronargs - p.pronargdefaults THEN TRUE
    ELSE FALSE
  END AS has_default
FROM pg_proc p
JOIN pg_namespace n ON n.oid = p.pronamespace
CROSS JOIN LATERAL (
  SELECT
    gs.ordinal AS ordinal,
    p.proargnames[gs.ordinal] AS name,
    CASE
      WHEN p.proallargtypes IS NULL THEN p.proargtypes[gs.ordinal - 1]
      ELSE p.proallargtypes[gs.ordinal]
    END::regtype::text AS data_type,
    COALESCE(p.proargmodes[gs.ordinal], 'i') AS mode,
    COUNT(*) FILTER (WHERE COALESCE(p.proargmodes[gs.ordinal], 'i') IN ('i', 'b', 'v')) OVER (ORDER BY gs.ordinal) AS input_ordinal
  FROM generate_series(1, COALESCE(array_length(p.proallargtypes, 1), p.pronargs)) AS gs(ordinal)
) arg
WHERE p.prokind = 'p'
  AND n.nspname = ${t}
  AND p.proname = ${n}
ORDER BY arg.ordinal;`.trim():e.databaseType===`mysql`||e.databaseType===`doris`||e.databaseType===`starrocks`?`
SELECT
  PARAMETER_NAME AS name,
  DTD_IDENTIFIER AS data_type,
  COALESCE(PARAMETER_MODE, 'IN') AS mode,
  ORDINAL_POSITION AS ordinal,
  FALSE AS has_default
FROM information_schema.PARAMETERS
WHERE SPECIFIC_SCHEMA = ${t}
  AND SPECIFIC_NAME = ${n}
  AND ORDINAL_POSITION > 0
ORDER BY ORDINAL_POSITION;`.trim():e.databaseType===`databend`?`
SELECT arguments
FROM system.procedures
WHERE name = ${n}
ORDER BY procedure_id
LIMIT 1;`.trim():e.databaseType===`sqlserver`?`
SELECT
  p.name AS name,
  t.name AS data_type,
  CASE WHEN p.is_output = 1 THEN 'OUT' ELSE 'IN' END AS mode,
  p.parameter_id AS ordinal,
  p.has_default_value AS has_default,
  p.max_length AS max_length,
  p.precision AS precision,
  p.scale AS scale,
  SCHEMA_NAME(t.schema_id) AS type_schema,
  t.is_user_defined AS is_user_defined
FROM sys.parameters p
JOIN sys.objects o ON o.object_id = p.object_id
JOIN sys.schemas s ON s.schema_id = o.schema_id
JOIN sys.types t ON t.user_type_id = p.user_type_id
WHERE o.type IN ('P', 'PC')
  AND s.name = ${t}
  AND o.name = ${n}
ORDER BY p.parameter_id;`.trim():e.databaseType===`oracle`||e.databaseType===`dameng`||e.databaseType===`oceanbase-oracle`?`
SELECT
  ARGUMENT_NAME AS "name",
  DATA_TYPE AS "data_type",
  IN_OUT AS "mode",
  POSITION AS "ordinal",
  DEFAULTED AS "has_default"
FROM ALL_ARGUMENTS
WHERE OWNER = UPPER(${t})
  AND OBJECT_NAME = UPPER(${n})
  AND POSITION > 0
ORDER BY SEQUENCE;`.trim():null}function s(e){if(e===void 0)return null;let t=e.map((e,t)=>({parameter:e,index:t})).sort((e,t)=>c(e.parameter)-c(t.parameter)||e.index-t.index).map(({parameter:e})=>e),n=t.find(e=>e.mode===`RETURN`);return{parameters:t.filter(e=>e.mode!==`RETURN`).map((e,t)=>({name:e.name?.trim()||`arg${l(e.ordinal)??t+1}`,dataType:u(e),mode:e.mode,ordinal:l(e.ordinal)??t+1,hasDefault:!1,nullable:e.nullable})),returnType:n?u(n):void 0}}function c(e){return typeof e.ordinal==`number`&&Number.isFinite(e.ordinal)?e.ordinal:2**53-1}function l(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:void 0}function u(e){let t=e.type_name?.trim()||(typeof e.jdbc_type==`number`?`JDBC ${e.jdbc_type}`:`UNKNOWN`);if(/\([^)]*\)\s*$/.test(t))return t;let n=e.jdbc_type,r=d(e.precision),i=d(e.length),a=typeof e.scale==`number`&&Number.isFinite(e.scale)&&e.scale>=0?e.scale:void 0;if(n===2||n===3)return r===void 0?t:a===void 0?`${t}(${r})`:`${t}(${r},${a})`;if(n===92||n===93||n===2013||n===2014)return a===void 0?t:`${t}(${a})`;if(n===1||n===12||n===-1||n===-15||n===-9||n===-16||n===-2||n===-3||n===-4){let e=i??r;return e===void 0?t:`${t}(${e})`}return t}function d(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:void 0}function f(e){let t=p(e);if(!t)return{parameters:[]};let n=t.findIndex(e=>g(e,`PROCEDURE`)||g(e,`FUNCTION`));if(n<0)return{parameters:[]};let r=t[n].text.toUpperCase(),i=m(t,n+1);if(i<0)return{kind:r,parameters:[]};let a=i,o=-1,s=[];if(t[a]?.text===`(`){if(o=_(t,a),o<0)return{kind:r,parameters:[]};s=v(e,t,a+1,o),a=o+1}let c=r===`FUNCTION`?b(e,t,a):void 0;return{kind:r,parameters:s,returnType:c}}function p(e){let t=[],n=0;for(;n<e.length;){let r=e[n];if(/\s/.test(r)){n+=1;continue}if(r===`-`&&e[n+1]===`-`){for(n+=2;n<e.length&&e[n]!==`
`&&e[n]!==`\r`;)n+=1;continue}if(r===`/`&&e[n+1]===`*`){let t=e.indexOf(`*/`,n+2);if(t<0)return null;n=t+2;continue}if(r===`'`||r===`"`){let i=n,a=r,o=!1;for(n+=1;n<e.length;)if(e[n]!==a)n+=1;else if(e[n+1]===a)n+=2;else{n+=1,o=!0;break}if(!o)return null;t.push({kind:a===`'`?`string`:`quoted-identifier`,text:e.slice(i,n),start:i,end:n});continue}if(/[A-Za-z_#$]/.test(r)){let r=n;for(n+=1;n<e.length&&/[A-Za-z0-9_#$%]/.test(e[n]);)n+=1;t.push({kind:`word`,text:e.slice(r,n),start:r,end:n});continue}let i=n;r===`:`&&e[n+1]===`=`?n+=2:n+=1,t.push({kind:`symbol`,text:e.slice(i,n),start:i,end:n})}return t}function m(e,t){let n=e[t];if(!h(n))return-1;let r=t+1;for(;e[r]?.text===`.`&&h(e[r+1]);)r+=2;return r}function h(e){return e?.kind===`word`||e?.kind===`quoted-identifier`}function g(e,t){return e?.kind===`word`&&e.text.toUpperCase()===t}function _(e,t){let n=0;for(let r=t;r<e.length;r+=1)if(e[r].text===`(`&&(n+=1),e[r].text===`)`&&(--n,n===0))return r;return-1}function v(e,t,n,r){let i=[],a=0,o=n;for(let e=n;e<r;e+=1)t[e].text===`(`&&(a+=1),t[e].text===`)`&&(a=Math.max(0,a-1)),t[e].text===`,`&&a===0&&(i.push([o,e]),o=e+1);return i.push([o,r]),i.flatMap(([n,r],i)=>{let a=y(e,t,n,r,i+1);return a?[a]:[]})}function y(e,t,n,r,i){if(n>=r||!h(t[n]))return null;let a=C(t[n].text),o=n+1,s=`IN`;g(t[o],`INOUT`)?(s=`INOUT`,o+=1):g(t[o],`IN`)?g(t[o+1],`OUT`)?(s=`INOUT`,o+=2):(s=`IN`,o+=1):g(t[o],`OUT`)&&(s=`OUT`,o+=1);let c=0,l=-1;for(let e=o;e<r;e+=1)if(t[e].text===`(`&&(c+=1),t[e].text===`)`&&(c=Math.max(0,c-1)),c===0&&(g(t[e],`DEFAULT`)||t[e].text===`:=`||t[e].text===`=`)){l=e;break}let u=l>=0?l:r;if(o>=u)return null;let d=x(e,t,o,u).replace(/\s+/g,` `);if(!d)return null;let f=l>=0?x(e,t,l+1,r):void 0;return l>=0&&!f?null:{name:a,dataType:d,mode:s,ordinal:i,hasDefault:l>=0,defaultValue:f}}function b(e,t,n){let r=-1;for(let e=n;e<t.length&&!(g(t[e],`AS`)||g(t[e],`IS`));e+=1)if(g(t[e],`RETURN`)){r=e;break}if(r<0)return;let i=r+1,a=0;for(;i<t.length;){let e=t[i];if(e.text===`(`&&(a+=1),e.text===`)`&&(a=Math.max(0,a-1)),a===0&&(g(e,`AS`)||g(e,`IS`)||g(e,`AUTHID`)||g(e,`PIPELINED`)||g(e,`DETERMINISTIC`)))break;i+=1}if(!(r+1>=i))return x(e,t,r+1,i).replace(/\s+/g,` `)||void 0}function x(e,t,n,r){return n>=r?``:S(e.slice(t[n].start,t[r-1].end)).trim()}function S(e){let t=``,n=0,r=``;for(;n<e.length;){let i=e[n];if(r){if(t+=i,i===r){if(e[n+1]===r){t+=e[n+1],n+=2;continue}r=``}n+=1}else if(i===`'`||i===`"`)r=i,t+=i,n+=1;else if(i===`-`&&e[n+1]===`-`)for(t+=` `,n+=2;n<e.length&&e[n]!==`
`&&e[n]!==`\r`;)n+=1;else if(i===`/`&&e[n+1]===`*`){t+=` `;let r=e.indexOf(`*/`,n+2);if(r<0)break;n=r+2}else t+=i,n+=1}return t}function C(e){return!e.startsWith(`"`)||!e.endsWith(`"`)?e:e.slice(1,-1).replace(/""/g,`"`)}function w(e,t){if(t===`databend`)return O(e);let n=t===`sqlserver`?{maxLength:e.columns.findIndex(e=>e.toLowerCase()===`max_length`),precision:e.columns.findIndex(e=>e.toLowerCase()===`precision`),scale:e.columns.findIndex(e=>e.toLowerCase()===`scale`),typeSchema:e.columns.findIndex(e=>e.toLowerCase()===`type_schema`),isUserDefined:e.columns.findIndex(e=>e.toLowerCase()===`is_user_defined`)}:null;return e.rows.map((e,t)=>{let r=String(e[1]||``);return{name:String(e[0]||`arg${t+1}`),dataType:n?T(r,e,n):r,mode:j(e[2]),ordinal:Number(e[3]||t+1),hasDefault:M(e[4])}}).filter(e=>e.mode!==`RETURN`)}function T(e,t,n){let r=e.trim();if(!r)return``;if(M(E(t,n.isUserDefined))){let e=String(E(t,n.typeSchema)||``).trim(),i=D(r);return e?`${D(e)}.${i}`:i}let i=r.toLowerCase(),a=Number(E(t,n.maxLength));if([`varchar`,`char`,`varbinary`,`binary`].includes(i)&&Number.isFinite(a))return`${r}(${a===-1?`max`:Math.max(1,a)})`;if([`nvarchar`,`nchar`].includes(i)&&Number.isFinite(a))return`${r}(${a===-1?`max`:Math.max(1,Math.floor(a/2))})`;let o=Number(E(t,n.precision)),s=Number(E(t,n.scale));return[`decimal`,`numeric`].includes(i)&&Number.isFinite(o)&&Number.isFinite(s)?`${r}(${o},${s})`:[`datetime2`,`datetimeoffset`,`time`].includes(i)&&Number.isFinite(s)?`${r}(${s})`:i===`float`&&Number.isFinite(o)?`${r}(${o})`:r}function E(e,t){return t>=0?e[t]:void 0}function D(e){return`[${e.replace(/]/g,`]]`)}]`}function O(e){let t=e.columns.findIndex(e=>e.toLowerCase()===`arguments`);return k(String(e.rows[0]?.[t>=0?t:0]||``)).map((e,t)=>({name:`arg${t+1}`,dataType:e,mode:`IN`,ordinal:t+1,hasDefault:!1}))}function k(e){let t=e.indexOf(`(`);if(t<0)return[];let n=0;for(let r=t;r<e.length;r+=1){let i=e[r];if(i===`(`&&(n+=1),i===`)`&&(--n,n===0))return A(e.slice(t+1,r)).filter(Boolean)}return[]}function A(e){let t=[],n=``,r=0;for(let i of e)i===`(`&&(r+=1),i===`)`&&(r=Math.max(0,r-1)),i===`,`&&r===0?(t.push(n.trim()),n=``):n+=i;return n.trim()&&t.push(n.trim()),t}function j(e){let t=String(e||`IN`).toUpperCase().replace(/\s+/g,``);return t===`IN`?`IN`:t===`OUT`?`OUT`:t===`INOUT`||t===`IN/OUT`?`INOUT`:t===`RETURN`?`RETURN`:`UNKNOWN`}function M(e){if(typeof e==`boolean`)return e;if(typeof e==`number`)return e!==0;let t=String(e||``).toLowerCase();return t===`true`||t===`yes`||t===`y`||t===`1`}function N(e){return`'${e.replace(/'/g,`''`)}'`}export{f as i,i as n,r,s as t};