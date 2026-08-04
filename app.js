(() => {
  // ../../tmp/extracted.jsx
  var { useState, useEffect, useCallback, useMemo } = React;
  function Icon({ size = 16, color = "currentColor", strokeWidth = 2, style, className, children }) {
    return /* @__PURE__ */ React.createElement(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        style,
        className
      },
      children
    );
  }
  function UtensilsCrossed(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M5 3l6 6" }), /* @__PURE__ */ React.createElement("path", { d: "M11 3l-6 6" }), /* @__PURE__ */ React.createElement("path", { d: "M8 9v12" }), /* @__PURE__ */ React.createElement("path", { d: "M19 3c-3 3-3 7 0 8-1 3-1 7-1 9" }));
  }
  function Utensils(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M4 2v7" }), /* @__PURE__ */ React.createElement("path", { d: "M6 2v7" }), /* @__PURE__ */ React.createElement("path", { d: "M8 2v7" }), /* @__PURE__ */ React.createElement("path", { d: "M6 9v13" }), /* @__PURE__ */ React.createElement("path", { d: "M18 2c-2 2-3 5-3 8 0 1.4 1 2 2 2v10" }));
  }
  function Scale(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("rect", { x: "4", y: "4", width: "16", height: "16", rx: "3" }), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "13", r: "3" }), /* @__PURE__ */ React.createElement("path", { d: "M8.5 4L9.5 2h5l1 2" }));
  }
  function TrendingUp(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M3 17l6-6 4 4 8-8" }), /* @__PURE__ */ React.createElement("path", { d: "M15 7h6v6" }));
  }
  function Plus(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M12 5v14" }), /* @__PURE__ */ React.createElement("path", { d: "M5 12h14" }));
  }
  function Send(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M22 2L11 13" }), /* @__PURE__ */ React.createElement("path", { d: "M22 2l-7 20-4-9-9-4 20-7Z" }));
  }
  function Dumbbell(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M6 7v10" }), /* @__PURE__ */ React.createElement("path", { d: "M18 7v10" }), /* @__PURE__ */ React.createElement("path", { d: "M2 10v4" }), /* @__PURE__ */ React.createElement("path", { d: "M22 10v4" }), /* @__PURE__ */ React.createElement("path", { d: "M6 12h12" }));
  }
  function Pencil(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M12 20h9" }), /* @__PURE__ */ React.createElement("path", { d: "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" }));
  }
  function Trash2(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M3 6h18" }), /* @__PURE__ */ React.createElement("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }), /* @__PURE__ */ React.createElement("path", { d: "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" }), /* @__PURE__ */ React.createElement("path", { d: "M10 11v6" }), /* @__PURE__ */ React.createElement("path", { d: "M14 11v6" }));
  }
  function Check(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M20 6L9 17l-5-5" }));
  }
  function X(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M18 6L6 18" }), /* @__PURE__ */ React.createElement("path", { d: "M6 6l12 12" }));
  }
  function ChevronRight(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M9 18l6-6-6-6" }));
  }
  function Sparkles(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" }));
  }
  function Loader2({ className, ...props }) {
    return /* @__PURE__ */ React.createElement(Icon, { className, ...props }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "9", strokeOpacity: "0.25" }), /* @__PURE__ */ React.createElement("path", { d: "M21 12a9 9 0 0 0-9-9" }));
  }
  function BookOpen(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M2 5a2 2 0 0 1 2-2h5a3 3 0 0 1 3 3v14a2.5 2.5 0 0 0-2.5-2.5H2Z" }), /* @__PURE__ */ React.createElement("path", { d: "M22 5a2 2 0 0 0-2-2h-5a3 3 0 0 0-3 3v14a2.5 2.5 0 0 1 2.5-2.5H22Z" }));
  }
  function Droplets(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M12 2c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11Z" }));
  }
  function Settings(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "3" }), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "8", strokeDasharray: "2.2 3.4" }));
  }
  function Target(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "9" }), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "5" }), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "1.4" }));
  }
  function Flame(props) {
    return /* @__PURE__ */ React.createElement(Icon, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M12 2c1 4-3 5-3 9a3 3 0 0 0 6 0c0-2-1-3-1-5 2 1 3 3 3 6a5 5 0 0 1-10 0c0-5 3-6 5-10Z" }));
  }
  function WeightLineChart({ data }) {
    const W = 320, H = 190, padL = 34, padR = 10, padT = 10, padB = 22;
    if (!data.length) return /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--ink-soft)", fontFamily: "var(--font-body)" } }, "Todav\xEDa no hay pesos cargados.");
    const allVals = data.flatMap((d) => [d.actual, d.target]).filter((v) => typeof v === "number" && !isNaN(v));
    const min = Math.min(...allVals), max = Math.max(...allVals);
    const range = max - min || 1;
    const yFor = (v) => H - padB - (v - min) / range * (H - padT - padB);
    const xFor = (i) => data.length === 1 ? (padL + W - padR) / 2 : padL + i / (data.length - 1) * (W - padL - padR);
    const actualPts = data.map((d, i) => `${xFor(i)},${yFor(d.actual)}`).join(" ");
    const targetPts = data.map((d, i) => `${xFor(i)},${yFor(d.target)}`).join(" ");
    const yTicks = [min, (min + max) / 2, max];
    return /* @__PURE__ */ React.createElement("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", style: { display: "block" } }, yTicks.map((t, i) => /* @__PURE__ */ React.createElement("g", { key: i }, /* @__PURE__ */ React.createElement("line", { x1: padL, y1: yFor(t), x2: W - padR, y2: yFor(t), stroke: "var(--hairline)", strokeDasharray: "3 3" }), /* @__PURE__ */ React.createElement("text", { x: padL - 6, y: yFor(t) + 3, textAnchor: "end", fontSize: "9", fontFamily: "var(--font-mono)", fill: "var(--ink-soft)" }, Math.round(t)))), /* @__PURE__ */ React.createElement("polyline", { points: targetPts, fill: "none", stroke: "var(--coral)", strokeWidth: "2", strokeDasharray: "5 5", strokeOpacity: "0.6" }), /* @__PURE__ */ React.createElement("polyline", { points: actualPts, fill: "none", stroke: "var(--teal)", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }), data.map((d, i) => /* @__PURE__ */ React.createElement("circle", { key: i, cx: xFor(i), cy: yFor(d.actual), r: "3", fill: "var(--teal)" })), data.map((d, i) => (i % Math.ceil(data.length / 6 || 1) === 0 || i === data.length - 1) && /* @__PURE__ */ React.createElement("text", { key: i, x: xFor(i), y: H - 6, textAnchor: "middle", fontSize: "9", fontFamily: "var(--font-mono)", fill: "var(--ink-soft)" }, d.date)));
  }
  function CalorieBarChart({ data, goal }) {
    const W = 320, H = 190, padL = 34, padR = 6, padT = 10, padB = 22;
    const maxVal = Math.max(goal, ...data.map((d) => d.calories), 1) * 1.08;
    const barW = (W - padL - padR) / data.length;
    const yFor = (v) => H - padB - v / maxVal * (H - padT - padB);
    const goalY = yFor(goal);
    const peak = Math.max(...data.map((d) => d.calories));
    return /* @__PURE__ */ React.createElement("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", style: { display: "block" } }, /* @__PURE__ */ React.createElement("line", { x1: padL, y1: goalY, x2: W - padR, y2: goalY, stroke: "var(--coral)", strokeDasharray: "4 4", strokeWidth: "1.5" }), data.map((d, i) => {
      const x = padL + i * barW + barW * 0.18;
      const w = barW * 0.64;
      const y = yFor(Math.max(0, d.calories));
      const h = H - padB - y;
      const isPeak = d.calories === peak && peak > 0;
      return /* @__PURE__ */ React.createElement("rect", { key: i, x, y, width: w, height: Math.max(0, h), rx: "3", fill: isPeak ? "var(--coral)" : "var(--ring-track)" });
    }), /* @__PURE__ */ React.createElement("line", { x1: padL, y1: H - padB, x2: W - padR, y2: H - padB, stroke: "var(--hairline)" }), data.map((d, i) => (i % 3 === 0 || i === data.length - 1) && /* @__PURE__ */ React.createElement("text", { key: i, x: padL + i * barW + barW / 2, y: H - 6, textAnchor: "middle", fontSize: "8.5", fontFamily: "var(--font-mono)", fill: "var(--ink-soft)" }, d.date)));
  }
  function MacroDonut({ data }) {
    const size = 150, stroke = 20, r = (size - stroke) / 2, c = 2 * Math.PI * r;
    const total = data.reduce((a, d) => a + d.value, 0) || 1;
    let cumulative = 0;
    const arcs = data.map((d) => {
      const frac = d.value / total;
      const dash = frac * c;
      const offset = -cumulative * c;
      cumulative += frac;
      return { ...d, dash, offset, frac };
    });
    return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 18 } }, /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: `0 0 ${size} ${size}`, style: { transform: "rotate(-90deg)", flexShrink: 0 } }, /* @__PURE__ */ React.createElement("circle", { cx: size / 2, cy: size / 2, r, fill: "none", stroke: "var(--ring-track)", strokeWidth: stroke }), arcs.map((a, i) => a.frac > 0 && /* @__PURE__ */ React.createElement(
      "circle",
      {
        key: i,
        cx: size / 2,
        cy: size / 2,
        r,
        fill: "none",
        stroke: a.color,
        strokeWidth: stroke,
        strokeDasharray: `${a.dash} ${c - a.dash}`,
        strokeDashoffset: a.offset,
        strokeLinecap: "butt"
      }
    ))), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, display: "flex", flexDirection: "column", gap: 8, fontSize: 12.5, fontFamily: "var(--font-body)" } }, arcs.map((a, i) => /* @__PURE__ */ React.createElement("span", { key: i, style: { display: "flex", justifyContent: "space-between" } }, /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement("span", { style: { width: 8, height: 8, borderRadius: "50%", background: a.color, display: "inline-block" } }), a.name), /* @__PURE__ */ React.createElement("b", { style: { fontFamily: "var(--font-mono)" } }, total > 0 ? Math.round(a.frac * 100) : 0, "%")))));
  }
  var uid = () => crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
  function todayStr(d = /* @__PURE__ */ new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  function nowTimeStr(d = /* @__PURE__ */ new Date()) {
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
  function fmtDate(iso) {
    const [y, m, d] = iso.split("-");
    return `${d}/${m}`;
  }
  function addWeeks(iso, weeks) {
    const d = /* @__PURE__ */ new Date(iso + "T00:00:00");
    d.setDate(d.getDate() + Math.round(weeks * 7));
    return todayStr(d);
  }
  function weeksBetween(isoA, isoB) {
    const a = /* @__PURE__ */ new Date(isoA + "T00:00:00");
    const b = /* @__PURE__ */ new Date(isoB + "T00:00:00");
    return (b - a) / (1e3 * 60 * 60 * 24 * 7);
  }
  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }
  function round(n) {
    return Math.round(n * 10) / 10;
  }
  async function safeGet(key, shared = false) {
    try {
      const r = await window.storage.get(key, shared);
      return r ? JSON.parse(r.value) : null;
    } catch (e) {
      return null;
    }
  }
  async function safeSet(key, value, shared = false) {
    try {
      await window.storage.set(key, JSON.stringify(value), shared);
    } catch (e) {
      console.error("storage set failed", key, e);
    }
  }
  async function callClaude(system, userText, maxTokens = 400) {
    const apiKey = localStorage.getItem("nutritrack_api_key");
    if (!apiKey) throw new Error("Falta la API key de Anthropic. Configurala en Ajustes.");
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: maxTokens,
        system,
        messages: [{ role: "user", content: userText }]
      })
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error.message || "Error de la API");
    const text = (data.content || []).map((b) => b.text || "").join("\n");
    return text;
  }
  function parseJSONLoose(raw) {
    try {
      const cleaned = raw.replace(/```json/gi, "").replace(/```/g, "").trim();
      const start = cleaned.indexOf("{");
      const end = cleaned.lastIndexOf("}");
      return JSON.parse(cleaned.slice(start, end + 1));
    } catch (e) {
      return null;
    }
  }
  async function aiEstimateMeal(description) {
    const sys = `Sos un nutricionista experto en estimar macronutrientes de comidas a partir de descripciones en lenguaje natural, en espa\xF1ol rioplatense. Dada la descripci\xF3n de una comida (que puede incluir varios alimentos), devolv\xE9 SOLO un objeto JSON, sin texto adicional, sin markdown, con este formato exacto:
{"calories": number, "protein": number, "carbs": number, "fat": number}
Los valores son para TODA la porci\xF3n descripta (no por 100g), calor\xEDas en kcal y macros en gramos. Si la descripci\xF3n es ambigua sobre cantidades, asum\xED una porci\xF3n individual t\xEDpica.`;
    const raw = await callClaude(sys, description, 250);
    return parseJSONLoose(raw);
  }
  async function aiEstimateExercise(description, weightKg) {
    const sys = `Sos un entrenador que estima calor\xEDas quemadas en actividad f\xEDsica a partir de una descripci\xF3n en lenguaje natural, en espa\xF1ol rioplatense. El peso corporal de la persona es ${round(weightKg)}kg. Devolv\xE9 SOLO un objeto JSON sin texto adicional ni markdown, con formato exacto:
{"calories_burned": number}
S\xE9 razonable con la intensidad y duraci\xF3n descriptas.`;
    const raw = await callClaude(sys, description, 150);
    return parseJSONLoose(raw);
  }
  async function aiRecommendation(remaining, foodNames, todayDescriptions, planText) {
    const sys = `Sos un asistente de nutrici\xF3n cercano y pr\xE1ctico que habla en espa\xF1ol rioplatense. Te paso cu\xE1nto le queda disponible a la persona hoy de calor\xEDas y macros para llegar a su meta diaria, qu\xE9 comi\xF3 en el d\xEDa hasta ahora, una lista de alimentos que suele tener a mano, y el plan de alimentaci\xF3n armado por su nutricionista (opciones de comidas y reglas de porciones). Suger\xED en 2 o 3 frases cortas, sin markdown ni listas con guiones, qu\xE9 podr\xEDa comer ahora. Prioriz\xE1 que la sugerencia respete las opciones y proporciones del plan de su nutricionista por sobre cualquier otra idea, us\xE1 alimentos de su lista cuando tenga sentido, y ten\xE9 en cuenta lo que ya comi\xF3 para no repetir lo mismo y variar entre las opciones del plan. Si ya se pas\xF3 de alg\xFAn macro, decilo con onda, sin dramatizar.`;
    const userText = `Le quedan disponibles hoy: ${Math.round(remaining.calories)} kcal, ${Math.round(remaining.protein)}g de prote\xEDna, ${Math.round(remaining.carbs)}g de carbohidratos, ${Math.round(remaining.fat)}g de grasas.
Ya comi\xF3 hoy: ${todayDescriptions.length ? todayDescriptions.join(" | ") : "(nada todav\xEDa)"}.
Alimentos frecuentes: ${foodNames.length ? foodNames.join(", ") : "(sin alimentos guardados todav\xEDa)"}.
${planText ? `Plan de alimentaci\xF3n de su nutricionista:
${planText}` : ""}`;
    return await callClaude(sys, userText, 260);
  }
  async function aiWeeklySummary(mealsWeek, weightDelta, goalCalories, goalType, proteinAdherencePct) {
    const sys = `Sos un asistente de nutrici\xF3n cercano que habla en espa\xF1ol rioplatense. Te paso datos resumidos de la \xFAltima semana de una persona. Escrib\xED un resumen de 2 a 4 frases, sin markdown, tono alentador pero honesto. ${goalType === "recomp" ? "Su objetivo es recomposici\xF3n corporal (bajar grasa y ganar m\xFAsculo a la vez), as\xED que prioriz\xE1 comentar su adherencia a la meta de prote\xEDna por sobre el cambio de peso, ya que en recomposici\xF3n se espera que el peso se mantenga relativamente estable." : "Mencion\xE1 si cumpli\xF3 las metas de calor\xEDas/prote\xEDna y c\xF3mo viene el peso respecto al objetivo."}`;
    const avgCal = mealsWeek.length ? mealsWeek.reduce((a, m) => a + m.calories, 0) / mealsWeek.length : 0;
    const userText = `Promedio de calor\xEDas netas por d\xEDa esta semana: ${Math.round(avgCal)} (meta diaria: ${Math.round(goalCalories)}). Cambio de peso esta semana: ${weightDelta > 0 ? "+" : ""}${round(weightDelta)}kg. Adherencia promedio a la meta de prote\xEDna: ${Math.round(proteinAdherencePct * 100)}%.`;
    return await callClaude(sys, userText, 200);
  }
  var DEFAULT_MEAL_PLAN = `PLAN DE ALIMENTACI\xD3N (Lic. Romina Garavaglia, Nutrici\xF3n Deportiva)
Objetivo: ordenar la alimentaci\xF3n y optimizar la composici\xF3n corporal.

DESAYUNOS \u2014 empezar con 1-2 vasos de agua. Rotar entre estas 4 opciones:
Opci\xF3n 1: 1 vaso de leche + 1/2 scoop de whey + tortilla de avena (8 cdas de avena, 1 banana, 2 claras, polvo para hornear, mezclado y hecho en sart\xE9n) con un poco de mermelada o manteca de man\xED sin az\xFAcar + 1 fruta fresca.
Opci\xF3n 2: licuado con 1/2 medida de whey, 2 frutas, leche, 2 cdas de avena y 1 cda de miel + 2 rodajas de pan blanco o integral con ricota o palta y verduras a gusto (tomate, hongos, espinaca, etc.).
Opci\xF3n 3: 1 vaso de yogur proteico (YoPro, Kaynak, Yogurade o similar) + 9 cdas soperas de granola casera o avena o corn flakes (o combinar) + 2 frutas frescas + 10 frutas secas.
Opci\xF3n 4: 2 huevos + 2 claras revueltas + 2 panes integrales + 2 frutas (300g) + caf\xE9 con leche o yogur bebible.

MEDIA MA\xD1ANA: mantenerse bien hidratado. El agua es la bebida de base.

ALMUERZOS \u2014 m\xE9todo del plato:
\xB7 Mitad del plato en VEGETALES: m\xEDnimo 300g entre crudo y cocido (acelga, berenjena, brotes de soja, calabaza, cebolla, chauchas, esp\xE1rrago, espinaca, hinojo, hongos, morr\xF3n, palmito, pepino, puerro, rabanito, remolacha, radicheta, tomate, verdeo, zanahoria, zapallo, etc.), preparados como se prefiera (crudos en ensalada, cocidos, en pur\xE9 sin manteca, en sopa, al horno, a la parrilla, rellenos, en tortillas, souffl\xE9s, salsas, milanesas al horno, etc.).
\xB7 Un tercio del plato en PROTE\xCDNAS: hasta 300g en cocido de carnes magras (vaca: lomo, colita, nalga, paleta, peceto; o cerdo/pollo sin piel; o pescados: at\xFAn, merluza, br\xF3tola, abadejo, salm\xF3n), a la plancha, horno, parrilla, milanesas o rellenos. Alternativas: 4 claras + 2 yemas en omelette/revuelto/bud\xEDn + 150g de carnes magras; o 100g de ricota magra (en rellenos o salsas) + 150g de carnes magras o 1 lata de at\xFAn.
\xB7 Un cuarto del plato en HIDRATOS: 1 papa o batata (hervida/al vapor, tama\xF1o del pu\xF1o cerrado) o 5-6 cdas soperas en cocido de legumbres (porotos blancos, colorados, negro, aduki, mung, de soja, lentejas, garbanzos, habas) o de arroz cocido (blanco o integral) o de trigo burgol, cusc\xFAs, choclo o arvejas. Sumar 1 fruta de postre.
\xB7 Reemplazos ocasionales de hidratos: 3 fajitas o pizza casera, o 1/3 del plato en fideos (de trigo, de arroz, de legumbres o sin TACC), o polenta o \xF1oquis.

CENAS: similares a los almuerzos, salvo d\xEDas de rugby: bowl de ensalada + 1/2 plato de verduras cocidas + 1/2 plato de arroz, papas, fideos o legumbres + 300g de carnes magras.

MERIENDAS \u2014 rotar entre:
Opci\xF3n 1: similar al desayuno.
Opci\xF3n 2: omelette o revuelto de 2 huevos + 2 claras con vegetales crudos o salteados (roc\xEDo vegetal; ej. tomate, morr\xF3n, cebolla, verdeo, hongos, espinaca, etc.) + 2 rodajas de pan integral + 200g de frutas frescas (1 unidad grande, o 1 taza de frutillas o uvas o cerezas) + 1 vaso de yogur descremado o leche.
Opci\xF3n 3: 1 s\xE1ndwich o tostado de pan integral con pollo, peceto, carne o at\xFAn al natural, o huevos cocidos (duros, a la plancha o revueltos) + 1 vaso de yogur bebible o leche sola o en infusi\xF3n, o 1 medida de whey protein. Evitar al m\xE1ximo los quesos y fiambres.

CONDIMENTOS Y ADEREZOS:
\xB7 Uso libre: hierbas y especias (or\xE9gano, albahaca, adobo, aj\xED molido, curry, pimienta, etc.), mostaza, aceto, vinagre, lim\xF3n, cocinero light.
\xB7 Uso con moderaci\xF3n: salsa de soja, sal de mesa, k\xE9tchup, barbacoa, honey mustard, queso rallado.
\xB7 Uso como m\xE1ximo por comida: 1 cucharada de aceite de oliva, o 1/4 de palta, o 1 cucharada de mix de semillas, o 10 aceitunas, o 2 cucharadas de mayonesa light, o 2 cucharadas de queso crema o crema de leche.

NOTAS GENERALES:
\xB7 Dormir 8hs diarias, idealmente acost\xE1ndose antes de medianoche.
\xB7 Mantenerse bien hidratado (el 75% del m\xFAsculo es agua).
\xB7 Hacer 4 comidas al d\xEDa.
\xB7 Combinar siempre prote\xEDnas magras, hidratos de calidad y fibras (verduras) en las comidas principales.
\xB7 Estar atento al timing proteico: que cada comida tenga una porci\xF3n de alg\xFAn alimento con prote\xEDnas (animal, vegetal o suplemento).
\xB7 Ser constante entrenando (fuerza y aer\xF3bico), con trabajo preventivo de lesiones.
\xB7 En general, si un alimento no est\xE1 en este plan, no deber\xEDa ser de consumo habitual.
\xB7 Marcas de whey protein sugeridas: ENA, PULVER, GENTECH, PROTEIN PROJECT, ON, ARLA.`;
  var ACTIVITY = {
    sedentary: { label: "Sedentario (poco o nada de ejercicio)", mult: 1.2 },
    light: { label: "Actividad leve (1-3 d\xEDas/semana)", mult: 1.375 },
    moderate: { label: "Actividad moderada (3-5 d\xEDas/semana)", mult: 1.55 },
    active: { label: "Muy activo (6-7 d\xEDas/semana)", mult: 1.725 }
  };
  function calcBMR(sex, weightKg, heightCm, age) {
    const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
    return sex === "male" ? base + 5 : base - 161;
  }
  function computeGoals(profile, currentWeight) {
    const bmr = calcBMR(profile.sex, currentWeight, profile.height, profile.age);
    const tdee = bmr * ACTIVITY[profile.activityLevel].mult;
    const goalType = profile.goalType || (profile.goalChangeKg < 0 ? "lose" : profile.goalChangeKg > 0 ? "gain" : "recomp");
    let targetWeight, weeklyRate, dailyDelta, proteinPerKg, weeksRemaining = null;
    if (goalType === "recomp") {
      targetWeight = currentWeight;
      weeklyRate = 0;
      dailyDelta = clamp(-0.1 * tdee, -350, -100);
      proteinPerKg = 2.2;
    } else {
      targetWeight = profile.initialWeight + profile.goalChangeKg;
      const today = todayStr();
      const weeksElapsed = Math.max(0, weeksBetween(profile.startDate, today));
      weeksRemaining = Math.max(1, profile.goalWeeks - weeksElapsed);
      const kgRemaining = targetWeight - currentWeight;
      weeklyRate = kgRemaining / weeksRemaining;
      weeklyRate = clamp(weeklyRate, -1, 0.5);
      dailyDelta = clamp(weeklyRate * 7700 / 7, -1e3, 500);
      proteinPerKg = 2;
    }
    let calories = Math.round(tdee + dailyDelta);
    calories = Math.max(1200, calories);
    const protein = Math.round(currentWeight * proteinPerKg);
    const fat = Math.round(currentWeight * 0.8);
    const proteinCals = protein * 4;
    const fatCals = fat * 9;
    const carbs = Math.max(0, Math.round((calories - proteinCals - fatCals) / 4));
    return { calories, protein, carbs, fat, tdee: Math.round(tdee), weeklyRate, targetWeight, weeksRemaining, goalType };
  }
  function computeWaterGoalMl(weightKg) {
    return Math.round(weightKg * 35 / 50) * 50;
  }
  function Ring({ pct, size = 168, stroke = 14, color = "var(--accent)", track = "var(--ring-track)" }) {
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const clamped = clamp(pct, 0, 1);
    return /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: `0 0 ${size} ${size}`, style: { transform: "rotate(-90deg)" } }, /* @__PURE__ */ React.createElement("circle", { cx: size / 2, cy: size / 2, r, fill: "none", stroke: track, strokeWidth: stroke }), /* @__PURE__ */ React.createElement(
      "circle",
      {
        cx: size / 2,
        cy: size / 2,
        r,
        fill: "none",
        stroke: color,
        strokeWidth: stroke,
        strokeDasharray: c,
        strokeDashoffset: c * (1 - clamped),
        strokeLinecap: "round",
        style: { transition: "stroke-dashoffset .5s ease" }
      }
    ));
  }
  function MacroBar({ label, value, goal, color }) {
    const pct = goal > 0 ? clamp(value / goal, 0, 1) : 0;
    return /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 10 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 4, fontFamily: "var(--font-body)" } }, /* @__PURE__ */ React.createElement("span", { style: { color: "var(--ink-soft)" } }, label), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-mono)", color: "var(--ink)" } }, Math.round(value), " / ", Math.round(goal), "g")), /* @__PURE__ */ React.createElement("div", { style: { height: 7, borderRadius: 5, background: "var(--ring-track)", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { width: `${pct * 100}%`, height: "100%", background: color, borderRadius: 5, transition: "width .4s ease" } })));
  }
  function Card({ children, style }) {
    return /* @__PURE__ */ React.createElement("div", { style: {
      background: "var(--surface)",
      borderRadius: 18,
      padding: 16,
      boxShadow: "0 1px 2px rgba(14,46,44,0.06), 0 1px 12px rgba(14,46,44,0.04)",
      border: "1px solid var(--hairline)",
      ...style
    } }, children);
  }
  function Pill({ children, active, onClick }) {
    return /* @__PURE__ */ React.createElement("button", { onClick, style: {
      padding: "7px 14px",
      borderRadius: 999,
      fontSize: 13,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      border: `1px solid ${active ? "var(--ink)" : "var(--hairline)"}`,
      background: active ? "var(--ink)" : "transparent",
      color: active ? "var(--surface)" : "var(--ink-soft)",
      cursor: "pointer",
      transition: "all .15s ease",
      whiteSpace: "nowrap"
    } }, children);
  }
  function PrimaryButton({ children, onClick, disabled, style, icon: Icon2, variant = "dark" }) {
    const bg = disabled ? "var(--ring-track)" : variant === "coral" ? "var(--coral)" : "var(--ink)";
    return /* @__PURE__ */ React.createElement("button", { onClick, disabled, style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      padding: "12px 18px",
      borderRadius: 14,
      border: "none",
      background: bg,
      color: disabled ? "var(--ink-soft)" : "#FFFFFF",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 14.5,
      cursor: disabled ? "default" : "pointer",
      boxShadow: disabled ? "none" : variant === "coral" ? "0 8px 18px -8px rgba(255,107,74,0.5)" : "0 10px 24px -8px rgba(14,46,44,0.5)",
      ...style
    } }, Icon2 && /* @__PURE__ */ React.createElement(Icon2, { size: 16 }), children);
  }
  function PulseLine() {
    return /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 400 22", preserveAspectRatio: "none", style: { width: "100%", height: 20, margin: "12px 0 18px", opacity: 0.35 } }, /* @__PURE__ */ React.createElement("path", { d: "M0,11 L140,11 L155,2 L168,20 L182,4 L196,11 L400,11", fill: "none", stroke: "var(--teal)", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }));
  }
  function NumberField({ label, value, onChange, suffix, small }) {
    return /* @__PURE__ */ React.createElement("label", { style: { display: "block", marginBottom: small ? 8 : 14, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: "var(--ink-soft)", marginBottom: 5, fontFamily: "var(--font-body)" } }, label), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, minWidth: 0 } }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "number",
        value,
        onChange: (e) => onChange(e.target.value === "" ? "" : Number(e.target.value)),
        style: {
          flex: 1,
          minWidth: 0,
          width: "100%",
          boxSizing: "border-box",
          padding: "10px 12px",
          borderRadius: 12,
          border: "1px solid var(--hairline)",
          fontFamily: "var(--font-mono)",
          fontSize: 15,
          background: "var(--bg)",
          color: "var(--ink)"
        }
      }
    ), suffix && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13, color: "var(--ink-soft)", flexShrink: 0, fontFamily: "var(--font-body)" } }, suffix)));
  }
  function TextField({ label, value, onChange, placeholder, type = "text" }) {
    return /* @__PURE__ */ React.createElement("label", { style: { display: "block", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: "var(--ink-soft)", marginBottom: 5, fontFamily: "var(--font-body)" } }, label), /* @__PURE__ */ React.createElement(
      "input",
      {
        type,
        value,
        placeholder,
        onChange: (e) => onChange(e.target.value),
        style: {
          width: "100%",
          padding: "10px 12px",
          borderRadius: 12,
          border: "1px solid var(--hairline)",
          fontFamily: "var(--font-body)",
          fontSize: 14.5,
          background: "var(--bg)",
          color: "var(--ink)",
          boxSizing: "border-box"
        }
      }
    ));
  }
  function Onboarding({ onDone }) {
    const [step, setStep] = useState(0);
    const [name, setName] = useState("");
    const [sex, setSex] = useState("female");
    const [age, setAge] = useState(30);
    const [height, setHeight] = useState(165);
    const [weight, setWeight] = useState(70);
    const [activityLevel, setActivityLevel] = useState("light");
    const [goalType, setGoalType] = useState("lose");
    const [goalChange, setGoalChange] = useState(10);
    const [goalWeeks, setGoalWeeks] = useState(12);
    const [weighFreqDays, setWeighFreqDays] = useState(7);
    const [saving, setSaving] = useState(false);
    const steps = ["Vos", "Cuerpo", "Objetivo", "Ritmo"];
    async function finish() {
      setSaving(true);
      const start = todayStr();
      const profile = {
        name: name.trim() || "vos",
        sex,
        age: Number(age),
        height: Number(height),
        initialWeight: Number(weight),
        activityLevel,
        goalType,
        goalChangeKg: goalType === "lose" ? -Math.abs(Number(goalChange)) : goalType === "gain" ? Math.abs(Number(goalChange)) : 0,
        goalWeeks: Number(goalWeeks),
        weighFreqDays: Number(weighFreqDays),
        startDate: start
      };
      await safeSet("profile", profile);
      await safeSet("weights", [{ id: uid(), date: start, weight: Number(weight) }]);
      await safeSet("meals", []);
      await safeSet("foods", []);
      await safeSet("mealPlan", DEFAULT_MEAL_PLAN);
      onDone(profile);
    }
    const canNext = [
      name.trim().length > 0,
      height > 0 && weight > 0 && age > 0,
      goalType === "recomp" ? goalWeeks > 0 : goalChange > 0 && goalWeeks > 0,
      weighFreqDays > 0
    ];
    return /* @__PURE__ */ React.createElement("div", { style: {
      minHeight: "100%",
      display: "flex",
      flexDirection: "column",
      background: "var(--bg)",
      padding: "28px 20px 20px",
      boxSizing: "border-box"
    } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, marginBottom: 22 } }, steps.map((s, i) => /* @__PURE__ */ React.createElement("div", { key: s, style: {
      flex: 1,
      height: 4,
      borderRadius: 4,
      background: i <= step ? "var(--accent)" : "var(--ring-track)"
    } }))), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 600, color: "var(--ink)", marginBottom: 2 } }, step === 0 && "Empecemos", step === 1 && "Tu cuerpo, hoy", step === 2 && "\xBFA d\xF3nde vas?", step === 3 && "Ritmo de control"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13.5, color: "var(--ink-soft)", marginBottom: 22, fontFamily: "var(--font-body)" } }, step === 0 && "Para calcular tus metas necesitamos algunos datos b\xE1sicos.", step === 1 && "Esto define tu gasto cal\xF3rico de base.", step === 2 && "Defin\xED el objetivo final de composici\xF3n corporal.", step === 3 && "Cada cu\xE1nto quer\xE9s pesarte para ajustar el rumbo."), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, step === 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(TextField, { label: "\xBFC\xF3mo te llam\xE1s?", value: name, onChange: setName, placeholder: "Tu nombre" }), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: "var(--ink-soft)", marginBottom: 8, fontFamily: "var(--font-body)" } }, "Sexo biol\xF3gico (para el c\xE1lculo metab\xF3lico)"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 14 } }, /* @__PURE__ */ React.createElement(Pill, { active: sex === "female", onClick: () => setSex("female") }, "Femenino"), /* @__PURE__ */ React.createElement(Pill, { active: sex === "male", onClick: () => setSex("male") }, "Masculino")), /* @__PURE__ */ React.createElement(NumberField, { label: "Edad", value: age, onChange: setAge, suffix: "a\xF1os" })), step === 1 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(NumberField, { label: "Peso actual", value: weight, onChange: setWeight, suffix: "kg" }), /* @__PURE__ */ React.createElement(NumberField, { label: "Altura", value: height, onChange: setHeight, suffix: "cm" }), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: "var(--ink-soft)", marginBottom: 8, fontFamily: "var(--font-body)" } }, "Nivel de actividad"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } }, Object.entries(ACTIVITY).map(([k, v]) => /* @__PURE__ */ React.createElement(Pill, { key: k, active: activityLevel === k, onClick: () => setActivityLevel(k) }, v.label)))), step === 2 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 } }, /* @__PURE__ */ React.createElement(Pill, { active: goalType === "lose", onClick: () => setGoalType("lose") }, "Bajar grasa"), /* @__PURE__ */ React.createElement(Pill, { active: goalType === "gain", onClick: () => setGoalType("gain") }, "Ganar m\xFAsculo"), /* @__PURE__ */ React.createElement(Pill, { active: goalType === "recomp", onClick: () => setGoalType("recomp") }, "Las dos a la vez (recomposici\xF3n)")), goalType === "recomp" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(NumberField, { label: "Revisamos el rumbo cada", value: goalWeeks, onChange: setGoalWeeks, suffix: "semanas" }), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--ink-soft)", fontFamily: "var(--font-body)", lineHeight: 1.5 } }, "En recomposici\xF3n no perseguimos un n\xFAmero en la balanza: buscamos que tu peso se mantenga m\xE1s o menos estable mientras entren\xE1s fuerza, con un d\xE9ficit cal\xF3rico leve y prote\xEDna bien alta para favorecer perder grasa y ganar m\xFAsculo al mismo tiempo. El progreso real se nota m\xE1s en el espejo y las medidas que en el peso.")) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(NumberField, { label: goalType === "lose" ? "Kilos a bajar" : "Kilos a ganar", value: goalChange, onChange: setGoalChange, suffix: "kg" }), /* @__PURE__ */ React.createElement(NumberField, { label: "En cu\xE1ntas semanas", value: goalWeeks, onChange: setGoalWeeks, suffix: "semanas" }))), step === 3 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: "var(--ink-soft)", marginBottom: 8, fontFamily: "var(--font-body)" } }, "Frecuencia de pesaje"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 } }, /* @__PURE__ */ React.createElement(Pill, { active: weighFreqDays === 1, onClick: () => setWeighFreqDays(1) }, "Todos los d\xEDas"), /* @__PURE__ */ React.createElement(Pill, { active: weighFreqDays === 7, onClick: () => setWeighFreqDays(7) }, "Semanal"), /* @__PURE__ */ React.createElement(Pill, { active: weighFreqDays === 14, onClick: () => setWeighFreqDays(14) }, "Quincenal"), /* @__PURE__ */ React.createElement(Pill, { active: weighFreqDays === 30, onClick: () => setWeighFreqDays(30) }, "Mensual")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--ink-soft)", fontFamily: "var(--font-body)", lineHeight: 1.5 } }, "Pod\xE9s cambiar esto despu\xE9s desde la solapa Peso. Las metas de calor\xEDas y macros se recalculan autom\xE1ticamente cada vez que cargues un peso nuevo."))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 10, marginTop: 18 } }, step > 0 && /* @__PURE__ */ React.createElement(PrimaryButton, { onClick: () => setStep(step - 1), style: { background: "transparent", color: "var(--ink)", border: "1px solid var(--hairline)" } }, "Atr\xE1s"), step < 3 && /* @__PURE__ */ React.createElement(PrimaryButton, { disabled: !canNext[step], onClick: () => setStep(step + 1), style: { flex: 1 }, icon: ChevronRight }, "Siguiente"), step === 3 && /* @__PURE__ */ React.createElement(PrimaryButton, { disabled: !canNext[step] || saving, onClick: finish, style: { flex: 1 }, icon: saving ? Loader2 : Check }, saving ? "Calculando..." : "Calcular mis metas")));
  }
  function MealsTab({ profile, weights, meals, setMeals, foods, setFoods, goals, water, setWater, mealPlan, setMealPlan }) {
    const [mode, setMode] = useState("food");
    const [text, setText] = useState("");
    const [busy, setBusy] = useState(false);
    const [draft, setDraft] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editVals, setEditVals] = useState({});
    const [showFoods, setShowFoods] = useState(false);
    const [showPlan, setShowPlan] = useState(false);
    const [rec, setRec] = useState("");
    const [recBusy, setRecBusy] = useState(false);
    const [expandedFood, setExpandedFood] = useState(null);
    const [qty, setQty] = useState(1);
    const today = todayStr();
    const todayMeals = useMemo(() => meals.filter((m) => m.date === today), [meals, today]);
    const currentWeight = weights.length ? weights[weights.length - 1].weight : profile.initialWeight;
    const consumed = todayMeals.reduce((acc, m) => {
      if (m.kind === "food") {
        acc.calories += m.calories;
        acc.protein += m.protein;
        acc.carbs += m.carbs;
        acc.fat += m.fat;
      } else {
        acc.calories -= m.calories;
      }
      return acc;
    }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
    const remaining = {
      calories: goals.calories - consumed.calories,
      protein: Math.max(0, goals.protein - consumed.protein),
      carbs: Math.max(0, goals.carbs - consumed.carbs),
      fat: Math.max(0, goals.fat - consumed.fat)
    };
    async function handleSend() {
      if (!text.trim() || busy) return;
      setBusy(true);
      try {
        if (mode === "food") {
          const est = await aiEstimateMeal(text.trim());
          if (est) setDraft({ kind: "food", description: text.trim(), ...est });
          else setDraft({ kind: "food", description: text.trim(), calories: 0, protein: 0, carbs: 0, fat: 0, error: true });
        } else {
          const est = await aiEstimateExercise(text.trim(), currentWeight);
          if (est) setDraft({ kind: "exercise", description: text.trim(), calories: est.calories_burned || 0 });
          else setDraft({ kind: "exercise", description: text.trim(), calories: 0, error: true });
        }
      } catch (e) {
        setDraft({ kind: mode, description: text.trim(), calories: 0, protein: 0, carbs: 0, fat: 0, error: true });
      }
      setBusy(false);
    }
    async function confirmDraft() {
      const now = /* @__PURE__ */ new Date();
      const entry = {
        id: uid(),
        date: todayStr(now),
        time: nowTimeStr(now),
        description: draft.description,
        kind: draft.kind,
        calories: Number(draft.calories) || 0,
        protein: Number(draft.protein) || 0,
        carbs: Number(draft.carbs) || 0,
        fat: Number(draft.fat) || 0
      };
      const next = [...meals, entry];
      setMeals(next);
      await safeSet("meals", next);
      setDraft(null);
      setText("");
    }
    async function deleteMeal(id) {
      const next = meals.filter((m) => m.id !== id);
      setMeals(next);
      await safeSet("meals", next);
    }
    function startEdit(m) {
      setEditingId(m.id);
      setEditVals({ calories: m.calories, protein: m.protein, carbs: m.carbs, fat: m.fat });
    }
    async function saveEdit(id) {
      const next = meals.map((m) => m.id === id ? { ...m, ...editVals } : m);
      setMeals(next);
      await safeSet("meals", next);
      setEditingId(null);
    }
    async function quickAddFood(food) {
      const now = /* @__PURE__ */ new Date();
      const factor = Number(qty) || 1;
      const entry = {
        id: uid(),
        date: todayStr(now),
        time: nowTimeStr(now),
        kind: "food",
        description: `${factor}x ${food.name}`,
        calories: round(food.calories * factor),
        protein: round(food.protein * factor),
        carbs: round(food.carbs * factor),
        fat: round(food.fat * factor)
      };
      const next = [...meals, entry];
      setMeals(next);
      await safeSet("meals", next);
      setExpandedFood(null);
      setQty(1);
    }
    async function getRecommendation() {
      setRecBusy(true);
      try {
        const eatenToday = todayMeals.filter((m) => m.kind === "food").map((m) => m.description);
        const txt = await aiRecommendation(remaining, foods.map((f) => f.name), eatenToday, mealPlan);
        setRec(txt);
      } catch (e) {
        setRec("No pude generar una recomendaci\xF3n ahora, prob\xE1 de nuevo en un momento.");
      }
      setRecBusy(false);
    }
    const netPct = goals.calories > 0 ? consumed.calories / goals.calories : 0;
    const waterGoalMl = computeWaterGoalMl(currentWeight);
    const todayWater = useMemo(() => water.filter((w) => w.date === today), [water, today]);
    const waterTotalMl = todayWater.reduce((a, w) => a + w.amount, 0);
    const waterPct = waterGoalMl > 0 ? clamp(waterTotalMl / waterGoalMl, 0, 1) : 0;
    async function addWater(amount) {
      const now = /* @__PURE__ */ new Date();
      const entry = { id: uid(), date: todayStr(now), time: nowTimeStr(now), amount };
      const next = [...water, entry];
      setWater(next);
      await safeSet("water", next);
    }
    async function removeWater(id) {
      const next = water.filter((w) => w.id !== id);
      setWater(next);
      await safeSet("water", next);
    }
    return /* @__PURE__ */ React.createElement("div", { style: { padding: "16px 16px 100px" } }, /* @__PURE__ */ React.createElement(Card, { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { position: "relative", width: 130, height: 130, flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Ring, { pct: netPct, size: 130, stroke: 11, color: "var(--coral)" }), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 20, color: "var(--ink)" } }, Math.round(consumed.calories)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10.5, color: "var(--ink-soft)", fontFamily: "var(--font-body)" } }, "/ ", Math.round(goals.calories), " kcal"))), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement(MacroBar, { label: "Prote\xEDna", value: consumed.protein, goal: goals.protein, color: "var(--teal)" }), /* @__PURE__ */ React.createElement(MacroBar, { label: "Carbohidratos", value: consumed.carbs, goal: goals.carbs, color: "var(--coral)" }), /* @__PURE__ */ React.createElement(MacroBar, { label: "Grasas", value: consumed.fat, goal: goals.fat, color: "var(--steel)" })))), /* @__PURE__ */ React.createElement(Card, { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(Droplets, { size: 17, color: "var(--teal)" }), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, color: "var(--ink)" } }, "Agua")), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-mono)", fontSize: 13.5, color: "var(--ink)" } }, (waterTotalMl / 1e3).toFixed(2), "L / ", (waterGoalMl / 1e3).toFixed(1), "L")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 12 } }, [0, 1, 2, 3, 4].map((i) => {
      const glassFrac = clamp(waterPct * 5 - i, 0, 1);
      return /* @__PURE__ */ React.createElement("div", { key: i, style: { flex: 1, height: 44, borderRadius: 10, background: "var(--ring-track)", border: "1px solid var(--hairline)", position: "relative", overflow: "hidden" } }, glassFrac > 0 && /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, height: `${glassFrac * 100}%`, background: "linear-gradient(180deg, #8FD6C9, var(--teal))" } }));
    })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 10, marginBottom: todayWater.length ? 10 : 0 } }, /* @__PURE__ */ React.createElement("button", { onClick: () => addWater(250), style: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      padding: "11px 8px",
      borderRadius: 14,
      border: "1px solid var(--hairline)",
      background: "var(--bg)",
      color: "var(--teal-deep)",
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: 13,
      cursor: "pointer"
    } }, /* @__PURE__ */ React.createElement(Droplets, { size: 14 }), " +250ml"), /* @__PURE__ */ React.createElement("button", { onClick: () => addWater(500), style: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      padding: "11px 8px",
      borderRadius: 14,
      border: "1px solid var(--hairline)",
      background: "var(--bg)",
      color: "var(--teal-deep)",
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: 13,
      cursor: "pointer"
    } }, /* @__PURE__ */ React.createElement(Droplets, { size: 14 }), " +500ml")), todayWater.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 6 } }, [...todayWater].reverse().map((w) => /* @__PURE__ */ React.createElement("div", { key: w.id, onClick: () => removeWater(w.id), style: {
      display: "flex",
      alignItems: "center",
      gap: 5,
      padding: "4px 9px",
      borderRadius: 999,
      background: "var(--ring-track)",
      fontSize: 11.5,
      fontFamily: "var(--font-mono)",
      color: "var(--ink-soft)",
      cursor: "pointer"
    }, title: "Tocar para borrar" }, w.amount, "ml \xB7 ", w.time, " ", /* @__PURE__ */ React.createElement(X, { size: 11 }))))), /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement(
      PrimaryButton,
      {
        onClick: getRecommendation,
        disabled: recBusy,
        icon: recBusy ? Loader2 : Sparkles,
        style: { width: "100%" }
      },
      recBusy ? "Pensando..." : "\xBFQu\xE9 como ahora?"
    ), rec && /* @__PURE__ */ React.createElement(Card, { style: { marginTop: 8, background: "var(--surface-alt)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13.5, color: "var(--ink)", fontFamily: "var(--font-body)", lineHeight: 1.5 } }, rec))), foods.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, color: "var(--ink)", marginBottom: 8 } }, "Tus alimentos"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, foods.map((f) => /* @__PURE__ */ React.createElement(Card, { key: f.id, style: { padding: "10px 12px" } }, /* @__PURE__ */ React.createElement("div", { onClick: () => setExpandedFood(expandedFood === f.id ? null : f.id), style: { display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 600, color: "var(--ink)", fontFamily: "var(--font-body)" } }, f.name), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, color: "var(--ink-soft)", fontFamily: "var(--font-mono)" } }, f.calories, "kcal \xB7 P", f.protein, " C", f.carbs, " G", f.fat, " / ", f.refAmount, f.refUnit)), /* @__PURE__ */ React.createElement(Plus, { size: 18, color: "var(--teal)" })), expandedFood === f.id && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginTop: 10, alignItems: "center" } }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "number",
        step: "0.5",
        value: qty,
        onChange: (e) => setQty(e.target.value),
        style: { width: 70, padding: "8px 10px", borderRadius: 10, border: "1px solid var(--hairline)", fontFamily: "var(--font-mono)", background: "var(--bg)" }
      }
    ), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 12, color: "var(--ink-soft)" } }, "x porciones de ", f.refAmount, f.refUnit), /* @__PURE__ */ React.createElement(PrimaryButton, { onClick: () => quickAddFood(f), variant: "coral", style: { padding: "8px 14px", marginLeft: "auto" } }, "Agregar")))))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 12, marginBottom: 22 } }, /* @__PURE__ */ React.createElement("button", { onClick: () => setShowFoods(true), style: {
      flex: 1,
      padding: "14px",
      borderRadius: 16,
      border: "1.5px dashed var(--hairline)",
      background: "transparent",
      color: "var(--teal-deep)",
      fontFamily: "var(--font-body)",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 6
    } }, /* @__PURE__ */ React.createElement(BookOpen, { size: 18 }), " Guardar alimentos"), /* @__PURE__ */ React.createElement("button", { onClick: () => setShowPlan(true), style: {
      flex: 1,
      padding: "14px",
      borderRadius: 16,
      border: "1.5px dashed var(--hairline)",
      background: "transparent",
      color: "var(--teal-deep)",
      fontFamily: "var(--font-body)",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 6
    } }, /* @__PURE__ */ React.createElement(Target, { size: 18 }), " Mi plan")), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, color: "var(--ink)", marginBottom: 10 } }, "Hoy"), todayMeals.length === 0 ? /* @__PURE__ */ React.createElement("div", { style: { background: "var(--surface)", borderRadius: 20, border: "1px dashed var(--hairline)", padding: "26px 20px", textAlign: "center", color: "var(--ink-soft)", fontSize: 13, fontFamily: "var(--font-body)", marginBottom: 14 } }, "Todav\xEDa no cargaste nada hoy.") : /* @__PURE__ */ React.createElement(Card, { style: { padding: "6px 16px", marginBottom: 14 } }, [...todayMeals].reverse().map((m, i, arr) => /* @__PURE__ */ React.createElement("div", { key: m.id, style: { padding: "12px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--hairline)" : "none" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, minWidth: 0 } }, m.kind === "exercise" ? /* @__PURE__ */ React.createElement(Dumbbell, { size: 15, color: "var(--teal)", style: { marginTop: 2, flexShrink: 0 } }) : /* @__PURE__ */ React.createElement(UtensilsCrossed, { size: 15, color: "var(--coral)", style: { marginTop: 2, flexShrink: 0 } }), /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13.5, color: "var(--ink)", fontFamily: "var(--font-body)" } }, m.description), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--ink-soft)", fontFamily: "var(--font-mono)" } }, m.time))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, flexShrink: 0 } }, /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 13.5, color: "var(--ink)" } }, m.kind === "exercise" ? `-${Math.round(m.calories)}` : Math.round(m.calories), " kcal"), /* @__PURE__ */ React.createElement("button", { onClick: () => startEdit(m), style: { background: "none", border: "none", cursor: "pointer", color: "var(--ink-soft)" } }, /* @__PURE__ */ React.createElement(Pencil, { size: 14 })), /* @__PURE__ */ React.createElement("button", { onClick: () => deleteMeal(m.id), style: { background: "none", border: "none", cursor: "pointer", color: "var(--coral)" } }, /* @__PURE__ */ React.createElement(Trash2, { size: 14 })))), editingId === m.id ? /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 } }, /* @__PURE__ */ React.createElement(NumberField, { small: true, label: m.kind === "exercise" ? "Kcal quemadas" : "Calor\xEDas", value: editVals.calories, onChange: (v) => setEditVals({ ...editVals, calories: v }) }), m.kind === "food" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(NumberField, { small: true, label: "Prote\xEDna", value: editVals.protein, onChange: (v) => setEditVals({ ...editVals, protein: v }) }), /* @__PURE__ */ React.createElement(NumberField, { small: true, label: "Carbos", value: editVals.carbs, onChange: (v) => setEditVals({ ...editVals, carbs: v }) }), /* @__PURE__ */ React.createElement(NumberField, { small: true, label: "Grasas", value: editVals.fat, onChange: (v) => setEditVals({ ...editVals, fat: v }) })), /* @__PURE__ */ React.createElement("div", { style: { gridColumn: "1 / -1", display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(PrimaryButton, { onClick: () => saveEdit(m.id), variant: "coral", style: { flex: 1 } }, "Guardar"), /* @__PURE__ */ React.createElement(PrimaryButton, { onClick: () => setEditingId(null), style: { flex: 1, background: "transparent", color: "var(--ink)", border: "1px solid var(--hairline)" } }, "Cancelar"))) : m.kind === "food" && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, color: "var(--ink-soft)", fontFamily: "var(--font-mono)", marginTop: 4 } }, "P", Math.round(m.protein), " C", Math.round(m.carbs), " G", Math.round(m.fat))))), showFoods && /* @__PURE__ */ React.createElement(FoodsManager, { foods, setFoods, onClose: () => setShowFoods(false) }), showPlan && /* @__PURE__ */ React.createElement(PlanViewer, { mealPlan, setMealPlan, onClose: () => setShowPlan(false) }), /* @__PURE__ */ React.createElement("div", { style: {
      position: "fixed",
      bottom: 82,
      left: 0,
      right: 0,
      maxWidth: 480,
      margin: "0 auto",
      padding: "10px 16px",
      background: "linear-gradient(to top, var(--bg) 60%, transparent)"
    } }, draft && /* @__PURE__ */ React.createElement(Card, { style: { marginBottom: 8, background: "var(--surface-alt)" } }, draft.error ? /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--coral)", fontFamily: "var(--font-body)" } }, "No pude estimarlo autom\xE1ticamente. Carg\xE1 los valores a mano:") : null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13.5, fontWeight: 600, color: "var(--ink)", fontFamily: "var(--font-body)", marginBottom: 8 } }, draft.description), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: draft.kind === "food" ? "1fr 1fr 1fr 1fr" : "1fr", gap: 6, marginBottom: 10 } }, /* @__PURE__ */ React.createElement(NumberField, { small: true, label: "Kcal", value: draft.calories, onChange: (v) => setDraft({ ...draft, calories: v }) }), draft.kind === "food" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(NumberField, { small: true, label: "Prot", value: draft.protein, onChange: (v) => setDraft({ ...draft, protein: v }) }), /* @__PURE__ */ React.createElement(NumberField, { small: true, label: "Carb", value: draft.carbs, onChange: (v) => setDraft({ ...draft, carbs: v }) }), /* @__PURE__ */ React.createElement(NumberField, { small: true, label: "Grasa", value: draft.fat, onChange: (v) => setDraft({ ...draft, fat: v }) }))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(PrimaryButton, { onClick: confirmDraft, variant: "coral", style: { flex: 1 }, icon: Check }, "Agregar"), /* @__PURE__ */ React.createElement(PrimaryButton, { onClick: () => setDraft(null), style: { flex: 1, background: "transparent", color: "var(--ink)", border: "1px solid var(--hairline)" }, icon: X }, "Descartar"))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, marginBottom: 6 } }, /* @__PURE__ */ React.createElement(Pill, { active: mode === "food", onClick: () => setMode("food") }, /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(Utensils, { size: 14 }), " Comida")), /* @__PURE__ */ React.createElement(Pill, { active: mode === "exercise", onClick: () => setMode("exercise") }, /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(Flame, { size: 14 }), " Actividad"))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
      "input",
      {
        value: text,
        onChange: (e) => setText(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && handleSend(),
        placeholder: mode === "food" ? "Contame qu\xE9 comiste..." : "Contame qu\xE9 actividad hiciste...",
        style: { flex: 1, padding: "12px 14px", borderRadius: 14, border: "1px solid var(--hairline)", background: "var(--surface)", fontFamily: "var(--font-body)", fontSize: 14 }
      }
    ), /* @__PURE__ */ React.createElement("button", { onClick: handleSend, disabled: busy || !text.trim(), style: {
      width: 46,
      borderRadius: 14,
      border: "none",
      background: busy || !text.trim() ? "var(--ring-track)" : "var(--coral)",
      color: "#FFFFFF",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer"
    } }, busy ? /* @__PURE__ */ React.createElement(Loader2, { size: 18, className: "spin" }) : /* @__PURE__ */ React.createElement(Send, { size: 18 })))));
  }
  function FoodsManager({ foods, setFoods, onClose }) {
    const [name, setName] = useState("");
    const [refAmount, setRefAmount] = useState(100);
    const [refUnit, setRefUnit] = useState("g");
    const [calories, setCalories] = useState("");
    const [protein, setProtein] = useState("");
    const [carbs, setCarbs] = useState("");
    const [fat, setFat] = useState("");
    async function add() {
      if (!name.trim()) return;
      const f = { id: uid(), name: name.trim(), refAmount: Number(refAmount) || 1, refUnit, calories: Number(calories) || 0, protein: Number(protein) || 0, carbs: Number(carbs) || 0, fat: Number(fat) || 0 };
      const next = [...foods, f];
      setFoods(next);
      await safeSet("foods", next);
      setName("");
      setCalories("");
      setProtein("");
      setCarbs("");
      setFat("");
    }
    async function remove(id) {
      const next = foods.filter((f) => f.id !== id);
      setFoods(next);
      await safeSet("foods", next);
    }
    return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, background: "rgba(14,46,44,0.45)", zIndex: 50, display: "flex", alignItems: "flex-end", justifyContent: "center" }, onClick: onClose }, /* @__PURE__ */ React.createElement("div", { onClick: (e) => e.stopPropagation(), style: {
      background: "var(--bg)",
      width: "100%",
      maxWidth: 480,
      maxHeight: "85vh",
      overflowY: "auto",
      borderRadius: "22px 22px 0 0",
      padding: 20,
      boxSizing: "border-box"
    } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 600, color: "var(--ink)" } }, "Mis alimentos"), /* @__PURE__ */ React.createElement("button", { onClick: onClose, style: { background: "none", border: "none", cursor: "pointer" } }, /* @__PURE__ */ React.createElement(X, { size: 20, color: "var(--ink-soft)" }))), /* @__PURE__ */ React.createElement(Card, { style: { marginBottom: 16 } }, /* @__PURE__ */ React.createElement(TextField, { label: "Nombre", value: name, onChange: setName, placeholder: "Ej: pechuga de pollo cocida" }), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "2fr 1fr", gap: 8 } }, /* @__PURE__ */ React.createElement(NumberField, { label: "Cantidad de referencia", value: refAmount, onChange: setRefAmount }), /* @__PURE__ */ React.createElement("label", { style: { display: "block", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: "var(--ink-soft)", marginBottom: 5, fontFamily: "var(--font-body)" } }, "Unidad"), /* @__PURE__ */ React.createElement("select", { value: refUnit, onChange: (e) => setRefUnit(e.target.value), style: { width: "100%", padding: "10px 8px", borderRadius: 12, border: "1px solid var(--hairline)", background: "var(--bg)", fontFamily: "var(--font-body)" } }, /* @__PURE__ */ React.createElement("option", { value: "g" }, "g"), /* @__PURE__ */ React.createElement("option", { value: "ml" }, "ml"), /* @__PURE__ */ React.createElement("option", { value: "unidad" }, "unidad"), /* @__PURE__ */ React.createElement("option", { value: "porci\xF3n" }, "porci\xF3n"), /* @__PURE__ */ React.createElement("option", { value: "scoop" }, "scoop")))), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 } }, /* @__PURE__ */ React.createElement(NumberField, { small: true, label: "Calor\xEDas", value: calories, onChange: setCalories, suffix: "kcal" }), /* @__PURE__ */ React.createElement(NumberField, { small: true, label: "Prote\xEDna", value: protein, onChange: setProtein, suffix: "g" }), /* @__PURE__ */ React.createElement(NumberField, { small: true, label: "Carbohidratos", value: carbs, onChange: setCarbs, suffix: "g" }), /* @__PURE__ */ React.createElement(NumberField, { small: true, label: "Grasas", value: fat, onChange: setFat, suffix: "g" })), /* @__PURE__ */ React.createElement(PrimaryButton, { onClick: add, variant: "coral", style: { width: "100%", marginTop: 4 }, icon: Plus }, "Guardar alimento")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, foods.map((f) => /* @__PURE__ */ React.createElement(Card, { key: f.id, style: { padding: "10px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 600, color: "var(--ink)", fontFamily: "var(--font-body)" } }, f.name), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, color: "var(--ink-soft)", fontFamily: "var(--font-mono)" } }, f.calories, "kcal P", f.protein, " C", f.carbs, " G", f.fat, " / ", f.refAmount, f.refUnit)), /* @__PURE__ */ React.createElement("button", { onClick: () => remove(f.id), style: { background: "none", border: "none", cursor: "pointer", color: "var(--coral)" } }, /* @__PURE__ */ React.createElement(Trash2, { size: 16 })))))));
  }
  function PlanViewer({ mealPlan, setMealPlan, onClose }) {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(mealPlan);
    async function save() {
      setMealPlan(draft);
      await safeSet("mealPlan", draft);
      setEditing(false);
    }
    return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, background: "rgba(14,46,44,0.45)", zIndex: 50, display: "flex", alignItems: "flex-end", justifyContent: "center" }, onClick: onClose }, /* @__PURE__ */ React.createElement("div", { onClick: (e) => e.stopPropagation(), style: {
      background: "var(--bg)",
      width: "100%",
      maxWidth: 480,
      maxHeight: "85vh",
      overflowY: "auto",
      borderRadius: "22px 22px 0 0",
      padding: 20,
      boxSizing: "border-box"
    } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 600, color: "var(--ink)" } }, "Mi plan"), /* @__PURE__ */ React.createElement("button", { onClick: onClose, style: { background: "none", border: "none", cursor: "pointer" } }, /* @__PURE__ */ React.createElement(X, { size: 20, color: "var(--ink-soft)" }))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--ink-soft)", fontFamily: "var(--font-body)", marginBottom: 12, lineHeight: 1.5 } }, 'Este es el plan de tu nutricionista. Las recomendaciones de "\xBFQu\xE9 como ahora?" lo usan como referencia para sugerirte siempre dentro de sus opciones.'), editing ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("textarea", { value: draft, onChange: (e) => setDraft(e.target.value), style: {
      width: "100%",
      minHeight: 340,
      padding: 12,
      borderRadius: 14,
      border: "1px solid var(--hairline)",
      background: "var(--surface)",
      color: "var(--ink)",
      fontFamily: "var(--font-body)",
      fontSize: 13,
      lineHeight: 1.5,
      boxSizing: "border-box"
    } }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginTop: 10 } }, /* @__PURE__ */ React.createElement(PrimaryButton, { onClick: save, variant: "coral", style: { flex: 1 }, icon: Check }, "Guardar"), /* @__PURE__ */ React.createElement(PrimaryButton, { onClick: () => {
      setDraft(mealPlan);
      setEditing(false);
    }, style: { flex: 1, background: "transparent", color: "var(--ink)", border: "1px solid var(--hairline)" }, icon: X }, "Cancelar"))) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Card, null, /* @__PURE__ */ React.createElement("pre", { style: { whiteSpace: "pre-wrap", margin: 0, fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink)", lineHeight: 1.55 } }, mealPlan)), /* @__PURE__ */ React.createElement(PrimaryButton, { onClick: () => setEditing(true), style: { width: "100%", marginTop: 10 }, icon: Pencil }, "Editar plan"))));
  }
  function WeightTab({ profile, setProfile, weights, setWeights, goals }) {
    const [newWeight, setNewWeight] = useState("");
    const [newDate, setNewDate] = useState(todayStr());
    const [editingId, setEditingId] = useState(null);
    const [editVal, setEditVal] = useState("");
    const [showFreq, setShowFreq] = useState(false);
    const current = weights.length ? weights[weights.length - 1].weight : profile.initialWeight;
    const lastEntry = weights[weights.length - 1];
    const nextDue = lastEntry ? addWeeks(lastEntry.date, profile.weighFreqDays / 7) : todayStr();
    async function addWeight() {
      if (newWeight === "" || Number(newWeight) <= 0) return;
      const entry = { id: uid(), date: newDate, weight: Number(newWeight) };
      const next = [...weights.filter((w) => w.date !== newDate), entry].sort((a, b) => a.date.localeCompare(b.date));
      setWeights(next);
      await safeSet("weights", next);
      setNewWeight("");
    }
    async function saveEdit(id) {
      const next = weights.map((w) => w.id === id ? { ...w, weight: Number(editVal) } : w).sort((a, b) => a.date.localeCompare(b.date));
      setWeights(next);
      await safeSet("weights", next);
      setEditingId(null);
    }
    async function removeWeight(id) {
      const next = weights.filter((w) => w.id !== id);
      setWeights(next);
      await safeSet("weights", next);
    }
    async function updateFreq(days) {
      const next = { ...profile, weighFreqDays: days };
      setProfile(next);
      await safeSet("profile", next);
      setShowFreq(false);
    }
    const toGo = round(goals.targetWeight - current);
    return /* @__PURE__ */ React.createElement("div", { style: { padding: "16px 16px 90px" } }, /* @__PURE__ */ React.createElement(Card, { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, color: "var(--ink-soft)", fontFamily: "var(--font-body)" } }, "Peso actual"), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 42, fontWeight: 800, color: "var(--ink)" } }, round(current), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 20 } }, "kg"))), /* @__PURE__ */ React.createElement("div", { style: { textAlign: "right" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, color: "var(--ink-soft)", fontFamily: "var(--font-body)" } }, goals.goalType === "recomp" ? "Peso estable" : "Meta"), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 24, color: "var(--teal)", fontWeight: 700 } }, round(goals.targetWeight), "kg"))), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10, fontSize: 12.5, color: "var(--ink-soft)", fontFamily: "var(--font-body)" } }, goals.goalType === "recomp" ? /* @__PURE__ */ React.createElement(React.Fragment, null, "Objetivo de recomposici\xF3n: mantener el peso mientras cambia tu composici\xF3n corporal \xB7 pr\xF3ximo pesaje sugerido ", /* @__PURE__ */ React.createElement("b", { style: { color: "var(--ink)" } }, fmtDate(nextDue))) : /* @__PURE__ */ React.createElement(React.Fragment, null, "Te faltan ", /* @__PURE__ */ React.createElement("b", { style: { color: "var(--ink)" } }, Math.abs(toGo), "kg"), " \xB7 ritmo actual ", goals.weeklyRate > 0 ? "+" : "", round(goals.weeklyRate), "kg/semana \xB7 pr\xF3ximo pesaje sugerido ", /* @__PURE__ */ React.createElement("b", { style: { color: "var(--ink)" } }, fmtDate(nextDue))))), /* @__PURE__ */ React.createElement(Card, { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, color: "var(--ink)", marginBottom: 10 } }, "Registrar peso"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, alignItems: "flex-end" } }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement(NumberField, { label: "Peso", value: newWeight, onChange: setNewWeight, suffix: "kg" })), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("label", { style: { display: "block", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: "var(--ink-soft)", marginBottom: 5, fontFamily: "var(--font-body)" } }, "Fecha"), /* @__PURE__ */ React.createElement("input", { type: "date", value: newDate, onChange: (e) => setNewDate(e.target.value), style: { width: "100%", padding: "10px 8px", borderRadius: 12, border: "1px solid var(--hairline)", background: "var(--bg)", fontFamily: "var(--font-body)", boxSizing: "border-box" } })))), /* @__PURE__ */ React.createElement(PrimaryButton, { onClick: addWeight, variant: "coral", style: { width: "100%" }, icon: Plus }, "Guardar")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, color: "var(--ink)" } }, "Historial"), /* @__PURE__ */ React.createElement("button", { onClick: () => setShowFreq(true), style: { fontSize: 12, color: "var(--teal)", background: "none", border: "none", fontFamily: "var(--font-body)", fontWeight: 600, cursor: "pointer" } }, "cada ", profile.weighFreqDays, "d")), /* @__PURE__ */ React.createElement(Card, { style: { padding: "4px 16px" } }, [...weights].reverse().map((w, i, arr) => /* @__PURE__ */ React.createElement("div", { key: w.id, style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--hairline)" : "none" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "var(--ink-soft)", fontFamily: "var(--font-body)" } }, /* @__PURE__ */ React.createElement("span", { style: { width: 9, height: 9, borderRadius: "50%", background: i === 0 ? "var(--teal)" : "var(--hairline)", display: "inline-block", flexShrink: 0 } }), fmtDate(w.date)), editingId === w.id ? /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, alignItems: "center" } }, /* @__PURE__ */ React.createElement("input", { type: "number", value: editVal, onChange: (e) => setEditVal(e.target.value), style: { width: 70, padding: "6px 8px", borderRadius: 8, border: "1px solid var(--hairline)", fontFamily: "var(--font-mono)" } }), /* @__PURE__ */ React.createElement("button", { onClick: () => saveEdit(w.id), style: { background: "none", border: "none", cursor: "pointer", color: "var(--teal)" } }, /* @__PURE__ */ React.createElement(Check, { size: 16 })), /* @__PURE__ */ React.createElement("button", { onClick: () => setEditingId(null), style: { background: "none", border: "none", cursor: "pointer", color: "var(--ink-soft)" } }, /* @__PURE__ */ React.createElement(X, { size: 16 }))) : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 10, alignItems: "center" } }, /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-mono)", fontSize: 14.5, color: "var(--ink)", fontWeight: 700 } }, round(w.weight), "kg"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
      setEditingId(w.id);
      setEditVal(w.weight);
    }, style: { background: "none", border: "none", cursor: "pointer", color: "var(--ink-soft)" } }, /* @__PURE__ */ React.createElement(Pencil, { size: 14 })), /* @__PURE__ */ React.createElement("button", { onClick: () => removeWeight(w.id), style: { background: "none", border: "none", cursor: "pointer", color: "var(--coral)" } }, /* @__PURE__ */ React.createElement(Trash2, { size: 14 })))))), showFreq && /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, background: "rgba(14,46,44,0.45)", zIndex: 50, display: "flex", alignItems: "flex-end", justifyContent: "center" }, onClick: () => setShowFreq(false) }, /* @__PURE__ */ React.createElement("div", { onClick: (e) => e.stopPropagation(), style: { background: "var(--bg)", width: "100%", maxWidth: 480, borderRadius: "22px 22px 0 0", padding: 20, boxSizing: "border-box" } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 600, marginBottom: 12, color: "var(--ink)" } }, "Frecuencia de pesaje"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } }, [1, 7, 14, 30].map((d) => /* @__PURE__ */ React.createElement(Pill, { key: d, active: profile.weighFreqDays === d, onClick: () => updateFreq(d) }, d === 1 ? "Todos los d\xEDas" : d === 7 ? "Semanal" : d === 14 ? "Quincenal" : "Mensual"))))));
  }
  function SummaryTab({ profile, weights, meals, goals }) {
    const [summary, setSummary] = useState("");
    const [busy, setBusy] = useState(false);
    const current = weights.length ? weights[weights.length - 1].weight : profile.initialWeight;
    const weightChartData = useMemo(() => {
      const totalWeeks = profile.goalWeeks;
      const points = weights.map((w) => ({
        date: fmtDate(w.date),
        actual: w.weight,
        target: profile.initialWeight + profile.goalChangeKg * clamp(weeksBetween(profile.startDate, w.date) / totalWeeks, 0, 1)
      }));
      return points;
    }, [weights, profile]);
    const last14 = useMemo(() => {
      const days = [];
      for (let i = 13; i >= 0; i--) {
        const d = /* @__PURE__ */ new Date();
        d.setDate(d.getDate() - i);
        const ds = todayStr(d);
        const dayMeals = meals.filter((m) => m.date === ds);
        const cal = dayMeals.reduce((a, m) => a + (m.kind === "food" ? m.calories : -m.calories), 0);
        days.push({ date: fmtDate(ds), calories: Math.round(cal), goal: Math.round(goals.calories) });
      }
      return days;
    }, [meals, goals]);
    const weekMeals = useMemo(() => {
      const cutoff = /* @__PURE__ */ new Date();
      cutoff.setDate(cutoff.getDate() - 7);
      const cutoffStr = todayStr(cutoff);
      const byDay = {};
      meals.filter((m) => m.date >= cutoffStr).forEach((m) => {
        if (!byDay[m.date]) byDay[m.date] = 0;
        byDay[m.date] += m.kind === "food" ? m.calories : -m.calories;
      });
      return Object.entries(byDay).map(([date, calories]) => ({ date, calories }));
    }, [meals]);
    const macroAvg = useMemo(() => {
      const cutoff = /* @__PURE__ */ new Date();
      cutoff.setDate(cutoff.getDate() - 7);
      const cutoffStr = todayStr(cutoff);
      const foodMeals = meals.filter((m) => m.date >= cutoffStr && m.kind === "food");
      const totals = foodMeals.reduce((a, m) => ({ protein: a.protein + m.protein, carbs: a.carbs + m.carbs, fat: a.fat + m.fat }), { protein: 0, carbs: 0, fat: 0 });
      return [
        { name: "Prote\xEDna", value: totals.protein * 4, grams: Math.round(totals.protein), color: "var(--teal)" },
        { name: "Carbohidratos", value: totals.carbs * 4, grams: Math.round(totals.carbs), color: "var(--coral)" },
        { name: "Grasas", value: totals.fat * 9, grams: Math.round(totals.fat), color: "var(--steel)" }
      ];
    }, [meals]);
    const progressPct = profile.goalChangeKg !== 0 ? clamp((current - profile.initialWeight) / profile.goalChangeKg, 0, 1) : 0;
    const proteinWeekPct = useMemo(() => {
      const cutoff = /* @__PURE__ */ new Date();
      cutoff.setDate(cutoff.getDate() - 7);
      const cutoffStr = todayStr(cutoff);
      const days = /* @__PURE__ */ new Set();
      let totalProtein = 0;
      meals.filter((m) => m.date >= cutoffStr && m.kind === "food").forEach((m) => {
        totalProtein += m.protein;
        days.add(m.date);
      });
      const dayCount = Math.max(1, days.size);
      return clamp(totalProtein / dayCount / goals.protein, 0, 1);
    }, [meals, goals]);
    const weightDelta7d = useMemo(() => {
      const cutoff = /* @__PURE__ */ new Date();
      cutoff.setDate(cutoff.getDate() - 7);
      const cutoffStr = todayStr(cutoff);
      const past = [...weights].reverse().find((w) => w.date <= cutoffStr);
      if (!past || !weights.length) return 0;
      return weights[weights.length - 1].weight - past.weight;
    }, [weights]);
    async function genSummary() {
      setBusy(true);
      try {
        const txt = await aiWeeklySummary(weekMeals, weightDelta7d, goals.calories, goals.goalType, proteinWeekPct);
        setSummary(txt);
      } catch (e) {
        setSummary("No pude generar el resumen ahora.");
      }
      setBusy(false);
    }
    return /* @__PURE__ */ React.createElement("div", { style: { padding: "16px 16px 90px" } }, /* @__PURE__ */ React.createElement(Card, { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, color: "var(--ink)", marginBottom: 4 } }, "Progreso general"), goals.goalType === "recomp" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--ink-soft)", fontFamily: "var(--font-body)", marginBottom: 8 } }, "En recomposici\xF3n, la prote\xEDna diaria importa m\xE1s que la balanza: promedio de esta semana al ", /* @__PURE__ */ React.createElement("b", { style: { color: "var(--ink)" } }, Math.round(proteinWeekPct * 100), "%"), " de tu meta."), /* @__PURE__ */ React.createElement("div", { style: { height: 8, borderRadius: 5, background: "var(--ring-track)", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { width: `${proteinWeekPct * 100}%`, height: "100%", background: "var(--teal)", borderRadius: 5 } }))) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--ink-soft)", fontFamily: "var(--font-body)", marginBottom: 8 } }, "Llev\xE1s ", /* @__PURE__ */ React.createElement("b", { style: { color: "var(--ink)" } }, round(Math.abs(current - profile.initialWeight)), "kg"), " de ", /* @__PURE__ */ React.createElement("b", { style: { color: "var(--ink)" } }, round(Math.abs(profile.goalChangeKg)), "kg")), /* @__PURE__ */ React.createElement("div", { style: { height: 8, borderRadius: 5, background: "var(--ring-track)", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { width: `${progressPct * 100}%`, height: "100%", background: "var(--accent)", borderRadius: 5 } })))), /* @__PURE__ */ React.createElement(Card, { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, color: "var(--ink)", marginBottom: 10 } }, "Peso vs. objetivo"), /* @__PURE__ */ React.createElement(WeightLineChart, { data: weightChartData }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 14, fontSize: 11, color: "var(--ink-soft)", marginTop: 8, fontFamily: "var(--font-body)" } }, /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "center", gap: 5 } }, /* @__PURE__ */ React.createElement("span", { style: { width: 8, height: 8, borderRadius: "50%", background: "var(--teal)", display: "inline-block" } }), "tu peso"), /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "center", gap: 5 } }, /* @__PURE__ */ React.createElement("span", { style: { width: 8, height: 8, borderRadius: "50%", background: "var(--coral)", display: "inline-block" } }), "objetivo"))), /* @__PURE__ */ React.createElement(Card, { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, color: "var(--ink)", marginBottom: 10 } }, "Calor\xEDas, \xFAltimos 14 d\xEDas"), /* @__PURE__ */ React.createElement(CalorieBarChart, { data: last14, goal: goals.calories }), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--ink-soft)", marginTop: 8, fontFamily: "var(--font-body)", display: "flex", alignItems: "center", gap: 5 } }, /* @__PURE__ */ React.createElement("span", { style: { width: 8, height: 8, borderRadius: "50%", background: "var(--coral)", display: "inline-block" } }), "d\xEDa con mayor consumo \xB7 l\xEDnea punteada = meta diaria")), /* @__PURE__ */ React.createElement(Card, { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, color: "var(--ink)", marginBottom: 10 } }, "Macros, promedio 7 d\xEDas"), macroAvg.every((m) => m.value === 0) ? /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--ink-soft)", fontFamily: "var(--font-body)" } }, "Todav\xEDa no hay suficientes datos esta semana.") : /* @__PURE__ */ React.createElement(MacroDonut, { data: macroAvg })), /* @__PURE__ */ React.createElement(PrimaryButton, { onClick: genSummary, disabled: busy, icon: busy ? Loader2 : Sparkles, style: { width: "100%" } }, busy ? "Generando..." : "Resumen de la semana"), summary && /* @__PURE__ */ React.createElement(Card, { style: { marginTop: 8, background: "var(--surface-alt)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13.5, color: "var(--ink)", fontFamily: "var(--font-body)", lineHeight: 1.5 } }, summary)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--ink-soft)", fontFamily: "var(--font-body)", textAlign: "center", marginTop: 16, lineHeight: 1.5 } }, "Las estimaciones de esta app son orientativas y no reemplazan a un profesional de la salud."));
  }
  function SettingsSheet({ profile, setProfile, onClose }) {
    const [sex, setSex] = useState(profile.sex);
    const [age, setAge] = useState(profile.age);
    const [height, setHeight] = useState(profile.height);
    const [activityLevel, setActivityLevel] = useState(profile.activityLevel);
    const [apiKey, setApiKey] = useState(localStorage.getItem("nutritrack_api_key") || "");
    const [goalType, setGoalType] = useState(profile.goalType || (profile.goalChangeKg < 0 ? "lose" : profile.goalChangeKg > 0 ? "gain" : "recomp"));
    const [goalChange, setGoalChange] = useState(Math.abs(profile.goalChangeKg) || 5);
    const [goalWeeks, setGoalWeeks] = useState(profile.goalWeeks);
    async function save() {
      const newGoalChangeKg = goalType === "lose" ? -Math.abs(Number(goalChange)) : goalType === "gain" ? Math.abs(Number(goalChange)) : 0;
      const goalChanged = goalType !== (profile.goalType || (profile.goalChangeKg < 0 ? "lose" : profile.goalChangeKg > 0 ? "gain" : "recomp")) || newGoalChangeKg !== profile.goalChangeKg || Number(goalWeeks) !== profile.goalWeeks;
      const next = {
        ...profile,
        sex,
        age: Number(age),
        height: Number(height),
        activityLevel,
        goalType,
        goalChangeKg: newGoalChangeKg,
        goalWeeks: Number(goalWeeks),
        // if the goal itself changed, restart the pacing window from today so the
        // recalculated weekly rate is measured against the new target, not the old one
        startDate: goalChanged ? todayStr() : profile.startDate
      };
      setProfile(next);
      await safeSet("profile", next);
      onClose();
    }
    return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, background: "rgba(14,46,44,0.45)", zIndex: 50, display: "flex", alignItems: "flex-end", justifyContent: "center" }, onClick: onClose }, /* @__PURE__ */ React.createElement("div", { onClick: (e) => e.stopPropagation(), style: {
      background: "var(--bg)",
      width: "100%",
      maxWidth: 480,
      maxHeight: "85vh",
      overflowY: "auto",
      borderRadius: "22px 22px 0 0",
      padding: 20,
      boxSizing: "border-box"
    } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 600, color: "var(--ink)" } }, "Ajustes"), /* @__PURE__ */ React.createElement("button", { onClick: onClose, style: { background: "none", border: "none", cursor: "pointer" } }, /* @__PURE__ */ React.createElement(X, { size: 20, color: "var(--ink-soft)" }))), /* @__PURE__ */ React.createElement(Card, null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: "var(--ink-soft)", marginBottom: 8, fontFamily: "var(--font-body)" } }, "Sexo biol\xF3gico"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 14 } }, /* @__PURE__ */ React.createElement(Pill, { active: sex === "female", onClick: () => setSex("female") }, "Femenino"), /* @__PURE__ */ React.createElement(Pill, { active: sex === "male", onClick: () => setSex("male") }, "Masculino")), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 } }, /* @__PURE__ */ React.createElement(NumberField, { label: "Edad", value: age, onChange: setAge, suffix: "a\xF1os" }), /* @__PURE__ */ React.createElement(NumberField, { label: "Altura", value: height, onChange: setHeight, suffix: "cm" })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: "var(--ink-soft)", marginBottom: 8, fontFamily: "var(--font-body)" } }, "Nivel de actividad"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8, marginBottom: 6 } }, Object.entries(ACTIVITY).map(([k, v]) => /* @__PURE__ */ React.createElement(Pill, { key: k, active: activityLevel === k, onClick: () => setActivityLevel(k) }, v.label))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, color: "var(--ink-soft)", fontFamily: "var(--font-body)", marginBottom: 12, lineHeight: 1.5 } }, "Cambiar esto recalcula tus metas de calor\xEDas y macros al instante. El peso se sigue cargando desde la solapa Peso."), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: "var(--ink-soft)", marginBottom: 8, fontFamily: "var(--font-body)" } }, "Objetivo"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 } }, /* @__PURE__ */ React.createElement(Pill, { active: goalType === "lose", onClick: () => setGoalType("lose") }, "Bajar grasa"), /* @__PURE__ */ React.createElement(Pill, { active: goalType === "gain", onClick: () => setGoalType("gain") }, "Ganar m\xFAsculo"), /* @__PURE__ */ React.createElement(Pill, { active: goalType === "recomp", onClick: () => setGoalType("recomp") }, "Las dos a la vez (recomposici\xF3n)")), goalType === "recomp" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(NumberField, { label: "Revisamos el rumbo cada", value: goalWeeks, onChange: setGoalWeeks, suffix: "semanas" }), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, color: "var(--ink-soft)", fontFamily: "var(--font-body)", marginBottom: 12, lineHeight: 1.5 } }, "Con recomposici\xF3n dejamos de perseguir un peso objetivo: apuntamos a mantenerte estable en la balanza con un d\xE9ficit leve y prote\xEDna alta, mientras entren\xE1s fuerza para ganar m\xFAsculo y perder grasa a la vez.")) : /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 } }, /* @__PURE__ */ React.createElement(NumberField, { label: goalType === "lose" ? "Kilos a bajar" : "Kilos a ganar", value: goalChange, onChange: setGoalChange, suffix: "kg" }), /* @__PURE__ */ React.createElement(NumberField, { label: "En cu\xE1ntas semanas", value: goalWeeks, onChange: setGoalWeeks, suffix: "semanas" })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: "var(--ink-soft)", marginBottom: 8, marginTop: 4, fontFamily: "var(--font-body)" } }, "API key de Anthropic"), /* @__PURE__ */ React.createElement(TextField, { label: "", value: apiKey, onChange: setApiKey, placeholder: "sk-ant-...", type: "password" }), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--ink-soft)", fontFamily: "var(--font-body)", marginBottom: 12, marginTop: -8, lineHeight: 1.5 } }, "Se guarda solo en este navegador, nunca sale de tu celular salvo para hablar directo con Anthropic. La consegu\xEDs en console.anthropic.com."), /* @__PURE__ */ React.createElement(PrimaryButton, { onClick: () => {
      localStorage.setItem("nutritrack_api_key", apiKey.trim());
      save();
    }, variant: "coral", style: { width: "100%" }, icon: Check }, "Guardar"))));
  }
  function App() {
    const [loading, setLoading] = useState(true);
    const [profile, setProfile] = useState(null);
    const [weights, setWeights] = useState([]);
    const [meals, setMeals] = useState([]);
    const [foods, setFoods] = useState([]);
    const [water, setWater] = useState([]);
    const [mealPlan, setMealPlan] = useState("");
    const [tab, setTab] = useState("meals");
    const [showSettings, setShowSettings] = useState(false);
    useEffect(() => {
      (async () => {
        const p = await safeGet("profile");
        if (p) {
          setProfile(p);
          setWeights(await safeGet("weights") || []);
          setMeals(await safeGet("meals") || []);
          setFoods(await safeGet("foods") || []);
          setWater(await safeGet("water") || []);
          let plan = await safeGet("mealPlan");
          if (plan === null) {
            plan = DEFAULT_MEAL_PLAN;
            await safeSet("mealPlan", plan);
          }
          setMealPlan(plan);
        }
        setLoading(false);
      })();
    }, []);
    const currentWeight = weights.length ? weights[weights.length - 1].weight : profile == null ? void 0 : profile.initialWeight;
    const goals = useMemo(() => profile ? computeGoals(profile, currentWeight) : null, [profile, currentWeight]);
    const fontImport = `@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Inter:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap');`;
    const rootStyle = {
      "--bg": "#F3F7F5",
      "--surface": "#FFFFFF",
      "--surface-alt": "#DCEEEA",
      "--ink": "#0E2E2C",
      "--ink-soft": "#6B8481",
      "--hairline": "#E3ECE9",
      "--ring-track": "#DCEEEA",
      "--accent": "#FF6B4A",
      "--teal": "#146A63",
      "--teal-deep": "#0A3F3B",
      "--steel": "#C6E85B",
      "--coral": "#FF6B4A",
      "--coral-soft": "#FFE3DB",
      "--font-display": "'Outfit', sans-serif",
      "--font-body": "'Inter', sans-serif",
      "--font-mono": "'Space Mono', monospace",
      background: "var(--bg)",
      minHeight: "100vh",
      maxWidth: 480,
      margin: "0 auto",
      position: "relative",
      fontFamily: "var(--font-body)"
    };
    if (loading) {
      return /* @__PURE__ */ React.createElement("div", { style: { ...rootStyle, display: "flex", alignItems: "center", justifyContent: "center", height: "100vh" } }, /* @__PURE__ */ React.createElement("style", null, fontImport), /* @__PURE__ */ React.createElement(Loader2, { className: "spin", size: 26, color: "#146A63" }));
    }
    if (!profile) {
      return /* @__PURE__ */ React.createElement("div", { style: rootStyle }, /* @__PURE__ */ React.createElement("style", null, fontImport, `.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}`), /* @__PURE__ */ React.createElement(Onboarding, { onDone: (p) => {
        setProfile(p);
        safeGet("weights").then((w) => setWeights(w || []));
        setMealPlan(DEFAULT_MEAL_PLAN);
      } }));
    }
    const NAV = [
      { id: "meals", label: "Comidas", icon: UtensilsCrossed },
      { id: "weight", label: "Peso", icon: Scale },
      { id: "summary", label: "Resumen", icon: TrendingUp }
    ];
    return /* @__PURE__ */ React.createElement("div", { style: rootStyle }, /* @__PURE__ */ React.createElement("style", null, fontImport, `.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
        input:focus, select:focus{outline:2px solid var(--accent); outline-offset:1px;}
        button:focus-visible{outline:2px solid var(--accent); outline-offset:2px;}
      `), /* @__PURE__ */ React.createElement("div", { style: { padding: "22px 16px 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, letterSpacing: "-0.5px", color: "var(--ink)" } }, "Hola, ", profile.name), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--ink-soft)", fontFamily: "var(--font-body)", marginTop: 4, display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement("span", { style: { width: 6, height: 6, borderRadius: "50%", background: "var(--coral)", display: "inline-block", flexShrink: 0 } }), goals.goalType === "recomp" ? "Recomposici\xF3n \xB7 manteniendo peso, priorizando prote\xEDna" : `${goals.weeklyRate < 0 ? "Bajando" : goals.weeklyRate > 0 ? "Subiendo" : "Manteniendo"} ritmo \xB7 meta ${round(goals.targetWeight)}kg en ${Math.ceil(goals.weeksRemaining)} semanas`)), tab === "summary" && /* @__PURE__ */ React.createElement("button", { onClick: () => setShowSettings(true), style: {
      width: 38,
      height: 38,
      borderRadius: 12,
      background: "var(--surface)",
      border: "1px solid var(--hairline)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      flexShrink: 0
    } }, /* @__PURE__ */ React.createElement(Settings, { size: 18, color: "#5F7C78" }))), /* @__PURE__ */ React.createElement("div", { style: { padding: "0 16px" } }, /* @__PURE__ */ React.createElement(PulseLine, null)), showSettings && /* @__PURE__ */ React.createElement(SettingsSheet, { profile, setProfile, onClose: () => setShowSettings(false) }), tab === "meals" && /* @__PURE__ */ React.createElement(MealsTab, { profile, weights, meals, setMeals, foods, setFoods, goals, water, setWater, mealPlan, setMealPlan }), tab === "weight" && /* @__PURE__ */ React.createElement(WeightTab, { profile, setProfile, weights, setWeights, goals }), tab === "summary" && /* @__PURE__ */ React.createElement(SummaryTab, { profile, weights, meals, goals }), /* @__PURE__ */ React.createElement("div", { style: {
      position: "fixed",
      bottom: 14,
      left: 14,
      right: 14,
      maxWidth: 452,
      margin: "0 auto",
      background: "var(--ink)",
      borderRadius: 20,
      display: "flex",
      padding: "8px",
      zIndex: 40,
      paddingBottom: "calc(8px + env(safe-area-inset-bottom))",
      boxShadow: "0 14px 30px -12px rgba(14,46,44,0.45)"
    } }, NAV.map(({ id, label, icon: Icon2 }) => /* @__PURE__ */ React.createElement("button", { key: id, onClick: () => setTab(id), style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 4,
      background: tab === id ? "var(--teal)" : "none",
      borderRadius: 14,
      border: "none",
      padding: "9px 0",
      cursor: "pointer",
      color: tab === id ? "#FFFFFF" : "#8FB4AF",
      transition: "background .15s ease"
    } }, /* @__PURE__ */ React.createElement(Icon2, { size: 19, strokeWidth: tab === id ? 2.4 : 2 }), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 10.5, fontFamily: "var(--font-body)", fontWeight: 600 } }, label)))));
  }
  window.storage = {
    async get(key) {
      const v = localStorage.getItem("nt:" + key);
      if (v === null) throw new Error("not found");
      return { key, value: v };
    },
    async set(key, value) {
      localStorage.setItem("nt:" + key, value);
      return { key, value };
    },
    async delete(key) {
      localStorage.removeItem("nt:" + key);
      return { key, deleted: true };
    },
    async list(prefix) {
      const keys = Object.keys(localStorage).filter((k) => k.startsWith("nt:")).map((k) => k.slice(3)).filter((k) => !prefix || k.startsWith(prefix));
      return { keys };
    }
  };
  function ApiKeyGate({ children }) {
    const [key, setKey] = useState(localStorage.getItem("nutritrack_api_key") || "");
    const [input, setInput] = useState("");
    if (key) return children;
    return /* @__PURE__ */ React.createElement("div", { style: {
      minHeight: "100vh",
      background: "#F3F7F5",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 20,
      boxSizing: "border-box",
      fontFamily: "'Inter', sans-serif"
    } }, /* @__PURE__ */ React.createElement("div", { style: { maxWidth: 380, width: "100%", background: "#FFFFFF", borderRadius: 22, padding: 24, border: "1px solid #E3ECE9" } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "'Outfit', sans-serif", fontSize: 21, fontWeight: 700, color: "#0E2E2C", marginBottom: 8 } }, "Una config \xFAnica"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13.5, color: "#6B8481", lineHeight: 1.6, marginBottom: 16 } }, "Esta app te va a pedir tu propia API key de Anthropic para poder usar las funciones con IA (estimar comidas, recomendaciones). Se guarda solo en este navegador, en este celular \u2014 nunca se manda a ning\xFAn lado salvo directo a Anthropic.", /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("br", null), "La consegu\xEDs gratis creando una cuenta en ", /* @__PURE__ */ React.createElement("b", null, "console.anthropic.com"), ', secci\xF3n "API Keys". Vas a necesitar cargar algo de saldo para usarla (unos centavos alcanzan para mucho uso personal).'), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "password",
        value: input,
        onChange: (e) => setInput(e.target.value),
        placeholder: "sk-ant-...",
        style: { width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 12, border: "1px solid #E3ECE9", fontFamily: "monospace", fontSize: 13, marginBottom: 12 }
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => {
          if (input.trim()) {
            localStorage.setItem("nutritrack_api_key", input.trim());
            setKey(input.trim());
          }
        },
        style: { width: "100%", padding: 14, borderRadius: 14, border: "none", background: "#0E2E2C", color: "#FFF", fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 14.5, cursor: "pointer" }
      },
      "Guardar y entrar"
    )));
  }
  var rootEl = document.getElementById("root");
  var root = ReactDOM.createRoot(rootEl);
  root.render(/* @__PURE__ */ React.createElement(ApiKeyGate, null, /* @__PURE__ */ React.createElement(App, null)));
})();
