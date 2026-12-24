/* The calculator's logic: the typed expression is a string, evaluated here without eval(). */
const OPS = "+−×÷";
const TOKEN = /\s*(\d+\.?\d*(?:e[+−]\d+)?|\.\d+|[+−×÷()√%²])/y;

function tokenize(text) {
  const out = []; TOKEN.lastIndex = 0;
  while (TOKEN.lastIndex < text.length) { const m = TOKEN.exec(text); if (!m) throw new Error("syntax"); out.push(m[1]); }
  return out;
}

/* Returns a number, or throws. Missing closing brackets are added at the end. */
export function evaluate(text) {
  const t = tokenize(text); let i = 0;
  const sum = () => {
    let a = product().v;
    while (t[i] === "+" || t[i] === "−") {
      const sign = t[i++] === "+" ? 1 : -1, b = product();
      a += sign * (b.percent ? a * b.v : b.v); // 200 + 10% is 220, as on a pocket calculator
    }
    return a;
  };
  const product = () => {
    let a = unary();
    while (i < t.length && !["+", "−", ")"].includes(t[i])) {
      const divide = t[i] === "÷"; if (divide || t[i] === "×") i++; // no sign, as in 2(3+4), means multiply
      const b = unary().v;
      if (divide && b === 0) throw new Error("zero");
      a = {v: divide ? a.v / b : a.v * b};
    }
    return a;
  };
  const unary = () => { if (t[i] === "−") { i++; const a = unary(); return {...a, v: -a.v}; } return postfix(); };
  const postfix = () => {
    let a = {v: primary()};
    while (t[i] === "²" || t[i] === "%") a = t[i++] === "²" ? {v: a.v * a.v} : {v: a.v / 100, percent: true};
    return a;
  };
  const primary = () => {
    const x = t[i++];
    if (x === "(") { const v = sum(); if (i < t.length && t[i++] !== ")") throw new Error("syntax"); return v; }
    if (x === "√") { const v = primary(); if (v < 0) throw new Error("root"); return Math.sqrt(v); }
    const v = x === undefined ? NaN : Number(x.replace("−", "-"));
    if (Number.isNaN(v)) throw new Error("syntax");
    return v;
  };
  const v = sum();
  if (i < t.length) throw new Error("syntax");
  if (!Number.isFinite(v)) throw new Error("size");
  return v;
}

const ERRORS = {zero: "Can't divide by 0", root: "No root of a negative number", size: "Number is too large"};
/* A result keeps 15 digits, so that 1 ÷ 3 × 3 is 1, and is shown with 12. */
const round = (v, digits) => String(parseFloat(v.toPrecision(digits))).replace(/-/g, "−");
export const display = s => s.done ? round(Number(s.text.replace(/−/g, "-")), 12) : s.text || "0";

/* text: what is being typed. past: the last calculation. done: text is a result, so a digit starts afresh. */
export const EMPTY = {text: "", past: "", done: false, error: ""};
export function press(s, key) {
  if (key === "C") return EMPTY;
  if (key === "=") {
    if (!s.text || s.done) return s;
    try { return {text: round(evaluate(s.text), 15), past: `${s.text} =`, done: true, error: ""}; }
    catch (e) { return {...s, error: ERRORS[e.message] || "Check the calculation"}; }
  }
  if (key === "⌫") return s.done ? EMPTY : {...s, text: s.text.slice(0, -1), error: ""};
  let {text} = s;
  const continues = OPS.includes(key) || key === "²" || key === "%";
  if (s.done) text = !continues ? "" : text.startsWith("−") && !OPS.includes(key) ? `(${text})` : text;
  const last = text.slice(-1);
  const next = value => value.length > 60 ? s : {text: value, past: s.done ? "" : s.past, done: false, error: ""};
  if (OPS.includes(key)) {
    if (key === "−" && (!last || "(×÷√".includes(last))) return last === "√" ? s : next(text + key);
    if (!last || last === "(" || last === "√") return s;
    const base = text.replace(/[+−×÷]+$/, ""); // a second sign replaces the first
    return !base || base.endsWith("(") ? s : next(base + key);
  }
  if (key === "²" || key === "%") return /[\d.)²%]/.test(last) ? next(text + key) : s;
  if (key === ")") return text.split("(").length > text.split(")").length && /[\d.)²%]/.test(last) ? next(text + key) : s;
  if (key === ".") { const n = /[\d.]*$/.exec(text)[0]; return n.includes(".") ? s : next(text + (n ? "." : "0.")); }
  return next(text + key);
}
