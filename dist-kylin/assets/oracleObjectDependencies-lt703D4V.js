import{Ap as e}from"./pluginFloatingWindow-3b03L1he.js";var t=e=>e.replaceAll(`_`,` `);function n(e){let n=l(e.schema),r=l(e.objectName),i=e.objectType===`PACKAGE`?`d.TYPE IN ('PACKAGE', 'PACKAGE BODY')`:`d.TYPE = '${t(e.objectType)}'`,a=e.objectType===`PACKAGE`?`d.REFERENCED_TYPE IN ('PACKAGE', 'PACKAGE BODY')`:`d.REFERENCED_TYPE = '${t(e.objectType)}'`;return`-- Direct dependencies and reverse references visible to the current account via ALL_DEPENDENCIES. Dynamic SQL references may be absent.${e.objectType===`PACKAGE`?` Package/body scope, not member-level dependencies.`:``}
SELECT 'DEPENDS_ON' AS DIRECTION,
       ${n} AS TARGET_OWNER,
       ${r} AS TARGET_NAME,
       '${e.objectType}' AS TARGET_TYPE,
       d.OWNER AS OBJECT_OWNER,
       d.NAME AS OBJECT_NAME,
       d.TYPE AS OBJECT_TYPE,
       d.REFERENCED_OWNER,
       d.REFERENCED_NAME,
       d.REFERENCED_TYPE,
       d.DEPENDENCY_TYPE,
       d.REFERENCED_LINK_NAME
FROM ALL_DEPENDENCIES d
WHERE d.OWNER = ${n}
  AND d.NAME = ${r}
  AND ${i}
UNION ALL
SELECT 'REFERENCED_BY' AS DIRECTION,
       ${n} AS TARGET_OWNER,
       ${r} AS TARGET_NAME,
       '${e.objectType}' AS TARGET_TYPE,
       d.OWNER AS OBJECT_OWNER,
       d.NAME AS OBJECT_NAME,
       d.TYPE AS OBJECT_TYPE,
       d.REFERENCED_OWNER,
       d.REFERENCED_NAME,
       d.REFERENCED_TYPE,
       d.DEPENDENCY_TYPE,
       d.REFERENCED_LINK_NAME
FROM ALL_DEPENDENCIES d
WHERE d.REFERENCED_OWNER = ${n}
  AND d.REFERENCED_NAME = ${r}
  AND ${a}
  AND d.REFERENCED_LINK_NAME IS NULL
ORDER BY 1, 5, 6, 7`}function r(t){if(t.type===`trigger`){let n=e(t);return n?{schema:n.owner,name:n.name,type:`TRIGGER`,packaged:!1}:null}let n=t.parentType===`package`&&(t.type===`procedure`||t.type===`function`),r=n||t.type===`package`?`PACKAGE`:i(t.type),a=n?t.parentSchema:t.schema,o=n?t.parentName:t.objectName||t.label;return!a||!o||!r?null:{schema:a,name:o,type:r,packaged:n||r===`PACKAGE`}}function i(e){return{table:`TABLE`,view:`VIEW`,materialized_view:`MATERIALIZED_VIEW`,procedure:`PROCEDURE`,function:`FUNCTION`,package:`PACKAGE`,"package-body":`PACKAGE`,type:`TYPE`,"type-body":`TYPE_BODY`,sequence:`SEQUENCE`,synonym:`SYNONYM`,trigger:`TRIGGER`,index:`INDEX`}[e]??null}function a(e){return[`dependencies`,...e===`TABLE`?[`foreignKeys`]:[],...[`TABLE`,`VIEW`,`MATERIALIZED_VIEW`,`TRIGGER`,`INDEX`].includes(e)?[`ownership`]:[]]}function o(e,t){if(t===`dependencies`)return n(e);if(!a(e.objectType).includes(t))throw Error(`This relation kind is not supported for this object.`);let r=l(e.schema),i=l(e.objectName);if(t===`foreignKeys`){let e=(e,t)=>`SELECT '${e}' AS DIRECTION,
       f.OWNER AS CONSTRAINT_OWNER, f.CONSTRAINT_NAME,
       f.OWNER AS CHILD_OWNER, f.TABLE_NAME AS CHILD_NAME,
       cc.COLUMN_NAME AS CHILD_COLUMN, cc.POSITION,
       f.R_OWNER AS PARENT_OWNER, p.TABLE_NAME AS PARENT_NAME, pc.COLUMN_NAME AS PARENT_COLUMN,
       (SELECT COUNT(*) FROM ALL_CONS_COLUMNS cols WHERE cols.OWNER = f.OWNER AND cols.CONSTRAINT_NAME = f.CONSTRAINT_NAME) AS COLUMN_COUNT
FROM ALL_CONSTRAINTS f
LEFT JOIN ALL_CONS_COLUMNS cc ON cc.OWNER = f.OWNER AND cc.CONSTRAINT_NAME = f.CONSTRAINT_NAME
LEFT JOIN ALL_CONSTRAINTS p ON p.OWNER = f.R_OWNER AND p.CONSTRAINT_NAME = f.R_CONSTRAINT_NAME AND p.CONSTRAINT_TYPE IN ('P', 'U')
LEFT JOIN ALL_CONS_COLUMNS pc ON pc.OWNER = p.OWNER AND pc.CONSTRAINT_NAME = p.CONSTRAINT_NAME AND pc.POSITION = cc.POSITION
WHERE f.CONSTRAINT_TYPE = 'R' AND ${t}`;return`${e(`REFERENCES`,`f.OWNER = ${r} AND f.TABLE_NAME = ${i}`)}
UNION ALL
${e(`REFERENCED_BY`,`p.OWNER = ${r} AND p.TABLE_NAME = ${i}`)}
ORDER BY 1, 2, 3, 7`}let o=e.objectType===`INDEX`||e.objectType===`TRIGGER`,s=[];return e.objectType!==`TRIGGER`&&s.push(`SELECT i.OWNER AS CHILD_OWNER, i.INDEX_NAME AS CHILD_NAME, 'INDEX' AS CHILD_TYPE,
       i.TABLE_OWNER AS PARENT_OWNER, i.TABLE_NAME AS PARENT_NAME,
       CASE WHEN EXISTS (SELECT 1 FROM ALL_OBJECTS o WHERE o.OWNER = i.TABLE_OWNER AND o.OBJECT_NAME = i.TABLE_NAME AND o.OBJECT_TYPE = 'MATERIALIZED VIEW') THEN 'MATERIALIZED VIEW' ELSE 'TABLE' END AS PARENT_TYPE
FROM ALL_INDEXES i WHERE ${o?`i.OWNER = ${r} AND i.INDEX_NAME = ${i}`:`i.TABLE_OWNER = ${r} AND i.TABLE_NAME = ${i}`}`),e.objectType!==`INDEX`&&s.push(`SELECT t.OWNER AS CHILD_OWNER, t.TRIGGER_NAME AS CHILD_NAME, 'TRIGGER' AS CHILD_TYPE,
       t.TABLE_OWNER AS PARENT_OWNER, t.TABLE_NAME AS PARENT_NAME,
       CASE WHEN EXISTS (SELECT 1 FROM ALL_OBJECTS o WHERE o.OWNER = t.TABLE_OWNER AND o.OBJECT_NAME = t.TABLE_NAME AND o.OBJECT_TYPE = 'MATERIALIZED VIEW') THEN 'MATERIALIZED VIEW' ELSE t.BASE_OBJECT_TYPE END AS PARENT_TYPE
FROM ALL_TRIGGERS t WHERE ${o?`t.OWNER = ${r} AND t.TRIGGER_NAME = ${i}`:`t.TABLE_OWNER = ${r} AND t.TABLE_NAME = ${i}`}`),`${s.join(`
UNION ALL
`)}\nORDER BY 1, 2, 3`}var s={databaseType:`oracle`,supports(e){return r(e)!==null},buildQuery(e){let t=r(e);return t?n({schema:t.schema,objectName:t.name,objectType:t.type}):null},targetLabel(e){let t=r(e);return t?{name:`${t.schema}.${t.name}`,packageScope:t.packaged}:null}},c={databaseType:`dameng`,supports(t){let n=e(t);return n?.engine===`dm`&&/(?:^|\D)8\./.test(n.engineVersion??``)},buildQuery(e){return c.supports(e)?s.buildQuery(e):null},targetLabel(e){return c.supports(e)?s.targetLabel(e):null}};function l(e){return`'${e.replaceAll(`'`,`''`)}'`}export{r as a,o as i,s as n,a as r,c as t};