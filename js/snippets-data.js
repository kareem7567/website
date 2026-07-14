// Auto-generated snippet database
window.SNIPPETS_DATA = [
  {
    "id": "debounce",
    "category": "javascript",
    "title": "Debounce Function",
    "code": "function debounce(fn, delay = 300) {\n  let timer;\n  return function (...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn.apply(this, args), delay);\n  };\n}"
  },
  {
    "id": "throttle",
    "category": "javascript",
    "title": "Throttle Function",
    "code": "function throttle(fn, limit = 300) {\n  let waiting = false;\n  return function (...args) {\n    if (!waiting) {\n      fn.apply(this, args);\n      waiting = true;\n      setTimeout(() => { waiting = false; }, limit);\n    }\n  };\n}"
  },
  {
    "id": "deepclone",
    "category": "javascript",
    "title": "Deep Clone",
    "code": "function deepClone(obj) {\n  if (!obj || typeof obj !== \"object\") return obj;\n  if (Array.isArray(obj)) return obj.map(deepClone);\n  const copy = {};\n  for (const key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {\n      copy[key] = deepClone(obj[key]);\n    }\n  }\n  return copy;\n}"
  },
  {
    "id": "sleep",
    "category": "javascript",
    "title": "Sleep Function",
    "code": "function sleep(ms) {\n  return new Promise((resolve) => setTimeout(resolve, ms));\n}\n\n// usage: await sleep(1000);"
  },
  {
    "id": "unique",
    "category": "javascript",
    "title": "Array Unique",
    "code": "function unique(arr) {\n  return [...new Set(arr)];\n}"
  },
  {
    "id": "capitalize",
    "category": "javascript",
    "title": "Capitalize",
    "code": "function capitalize(str) {\n  if (!str) return \"\";\n  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();\n}"
  },
  {
    "id": "slugify",
    "category": "javascript",
    "title": "Slugify",
    "code": "function slugify(str) {\n  return str\n    .toLowerCase()\n    .trim()\n    .replace(/[^\\w\\s-]/g, \"\")\n    .replace(/\\s+/g, \"-\");\n}"
  },
  {
    "id": "random",
    "category": "javascript",
    "title": "Random Number In Range",
    "code": "function random(min, max) {\n  return Math.floor(Math.random() * (max - min + 1)) + min;\n}"
  },
  {
    "id": "randomid",
    "category": "javascript",
    "title": "Random ID",
    "code": "function randomId(len = 8) {\n  const chars = \"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789\";\n  let result = \"\";\n  for (let i = 0; i < len; i++) {\n    result += chars[Math.floor(Math.random() * chars.length)];\n  }\n  return result;\n}"
  },
  {
    "id": "isempty",
    "category": "javascript",
    "title": "Is Empty Check",
    "code": "function isEmpty(value) {\n  if (value == null) return true;\n  if (Array.isArray(value) || typeof value === \"string\") return value.length === 0;\n  if (typeof value === \"object\") return Object.keys(value).length === 0;\n  return false;\n}"
  },
  {
    "id": "curry",
    "category": "javascript",
    "title": "Curry Function",
    "code": "function curry(fn) {\n  return function curried(...args) {\n    if (args.length >= fn.length) return fn.apply(this, args);\n    return (...more) => curried.apply(this, [...args, ...more]);\n  };\n}\n\n// const add3 = curry((a, b, c) => a + b + c);\n// add3(1)(2)(3) === 6"
  },
  {
    "id": "memoize",
    "category": "javascript",
    "title": "Memoize Function",
    "code": "function memoize(fn) {\n  const cache = new Map();\n  return function (...args) {\n    const key = JSON.stringify(args);\n    if (cache.has(key)) return cache.get(key);\n    const result = fn.apply(this, args);\n    cache.set(key, result);\n    return result;\n  };\n}"
  },
  {
    "id": "groupby",
    "category": "javascript",
    "title": "Group By Key",
    "code": "function groupBy(arr, key) {\n  return arr.reduce((acc, item) => {\n    const group = typeof key === \"function\" ? key(item) : item[key];\n    (acc[group] = acc[group] || []).push(item);\n    return acc;\n  }, {});\n}"
  },
  {
    "id": "chunkarray",
    "category": "javascript",
    "title": "Chunk Array",
    "code": "function chunkArray(arr, size) {\n  const chunks = [];\n  for (let i = 0; i < arr.length; i += size) {\n    chunks.push(arr.slice(i, i + size));\n  }\n  return chunks;\n}"
  },
  {
    "id": "flattenarray",
    "category": "javascript",
    "title": "Flatten Nested Array",
    "code": "function flatten(arr, depth = Infinity) {\n  return depth > 0\n    ? arr.reduce((acc, val) =>\n        acc.concat(Array.isArray(val) ? flatten(val, depth - 1) : val), [])\n    : arr.slice();\n}"
  },
  {
    "id": "pick",
    "category": "javascript",
    "title": "Pick Object Keys",
    "code": "function pick(obj, keys) {\n  return keys.reduce((result, key) => {\n    if (key in obj) result[key] = obj[key];\n    return result;\n  }, {});\n}"
  },
  {
    "id": "omit",
    "category": "javascript",
    "title": "Omit Object Keys",
    "code": "function omit(obj, keys) {\n  const result = { ...obj };\n  keys.forEach((key) => delete result[key]);\n  return result;\n}"
  },
  {
    "id": "deepequal",
    "category": "javascript",
    "title": "Deep Equal Check",
    "code": "function deepEqual(a, b) {\n  if (a === b) return true;\n  if (typeof a !== \"object\" || typeof b !== \"object\" || !a || !b) return false;\n  const keysA = Object.keys(a), keysB = Object.keys(b);\n  if (keysA.length !== keysB.length) return false;\n  return keysA.every((key) => deepEqual(a[key], b[key]));\n}"
  },
  {
    "id": "formatcurrency",
    "category": "javascript",
    "title": "Format Currency",
    "code": "function formatCurrency(amount, currency = \"USD\", locale = \"en-US\") {\n  return new Intl.NumberFormat(locale, { style: \"currency\", currency }).format(amount);\n}\n\n// formatCurrency(1234.5) -> \"$1,234.50\""
  },
  {
    "id": "copytoclipboard",
    "category": "javascript",
    "title": "Copy To Clipboard",
    "code": "async function copyToClipboard(text) {\n  try {\n    await navigator.clipboard.writeText(text);\n    return true;\n  } catch (err) {\n    // fallback for older browsers\n    const ta = document.createElement(\"textarea\");\n    ta.value = text;\n    document.body.appendChild(ta);\n    ta.select();\n    document.execCommand(\"copy\");\n    document.body.removeChild(ta);\n    return true;\n  }\n}"
  },
  {
    "id": "queryparams",
    "category": "javascript",
    "title": "Parse Query String",
    "code": "function parseQueryParams(url = window.location.href) {\n  const params = new URL(url).searchParams;\n  return Object.fromEntries(params.entries());\n}\n\n// parseQueryParams(\"https://x.com?a=1&b=2\") -> { a: \"1\", b: \"2\" }"
  },
  {
    "id": "eventemitter",
    "category": "javascript",
    "title": "Simple Event Emitter",
    "code": "class EventEmitter {\n  constructor() {\n    this.events = {};\n  }\n  on(event, listener) {\n    (this.events[event] = this.events[event] || []).push(listener);\n    return () => this.off(event, listener);\n  }\n  off(event, listener) {\n    if (!this.events[event]) return;\n    this.events[event] = this.events[event].filter((l) => l !== listener);\n  }\n  emit(event, ...args) {\n    (this.events[event] || []).forEach((listener) => listener(...args));\n  }\n}"
  },
  {
    "id": "lazyloadimages",
    "category": "javascript",
    "title": "Lazy Load Images",
    "code": "function lazyLoadImages(selector = \"img[data-src]\") {\n  const observer = new IntersectionObserver((entries, obs) => {\n    entries.forEach((entry) => {\n      if (entry.isIntersecting) {\n        const img = entry.target;\n        img.src = img.dataset.src;\n        img.removeAttribute(\"data-src\");\n        obs.unobserve(img);\n      }\n    });\n  });\n  document.querySelectorAll(selector).forEach((img) => observer.observe(img));\n}"
  },
  {
    "id": "retrypromise",
    "category": "javascript",
    "title": "Retry A Promise",
    "code": "async function retry(fn, attempts = 3, delayMs = 500) {\n  for (let i = 0; i < attempts; i++) {\n    try {\n      return await fn();\n    } catch (err) {\n      if (i === attempts - 1) throw err;\n      await new Promise((r) => setTimeout(r, delayMs));\n    }\n  }\n}"
  },
  {
    "id": "timeago",
    "category": "javascript",
    "title": "Time Ago Formatter",
    "code": "function timeAgo(date) {\n  const seconds = Math.floor((Date.now() - new Date(date)) / 1000);\n  const steps = [\n    [60, \"second\"], [60, \"minute\"], [24, \"hour\"],\n    [7, \"day\"], [4.345, \"week\"], [12, \"month\"], [Infinity, \"year\"]\n  ];\n  let unit = \"second\", value = seconds;\n  for (const [amount, name] of steps) {\n    if (value < amount) { unit = name; break; }\n    value = Math.floor(value / amount);\n  }\n  return `${value} ${unit}${value !== 1 ? \"s\" : \"\"} ago`;\n}"
  },
  {
    "id": "shufflearray",
    "category": "javascript",
    "title": "Shuffle Array (Fisher-Yates)",
    "code": "function shuffle(arr) {\n  const result = [...arr];\n  for (let i = result.length - 1; i > 0; i--) {\n    const j = Math.floor(Math.random() * (i + 1));\n    [result[i], result[j]] = [result[j], result[i]];\n  }\n  return result;\n}"
  },
  {
    "id": "classnames",
    "category": "javascript",
    "title": "Class Names Helper",
    "code": "function classNames(...args) {\n  return args\n    .filter(Boolean)\n    .map((arg) => {\n      if (typeof arg === \"string\") return arg;\n      if (typeof arg === \"object\") {\n        return Object.keys(arg).filter((key) => arg[key]).join(\" \");\n      }\n      return \"\";\n    })\n    .join(\" \")\n    .trim();\n}\n\n// classNames(\"btn\", { active: true, disabled: false }) -> \"btn active\""
  },
  {
    "id": "parsecookies",
    "category": "javascript",
    "title": "Parse Cookies",
    "code": "function parseCookies() {\n  return document.cookie.split(\"; \").reduce((acc, part) => {\n    const [key, value] = part.split(\"=\");\n    if (key) acc[decodeURIComponent(key)] = decodeURIComponent(value || \"\");\n    return acc;\n  }, {});\n}"
  },
  {
    "id": "downloadblob",
    "category": "javascript",
    "title": "Download Data As File",
    "code": "function downloadBlob(content, filename, type = \"text/plain\") {\n  const blob = new Blob([content], { type });\n  const url = URL.createObjectURL(blob);\n  const a = document.createElement(\"a\");\n  a.href = url;\n  a.download = filename;\n  a.click();\n  URL.revokeObjectURL(url);\n}"
  },
  {
    "id": "uselocal",
    "category": "react",
    "title": "useLocalStorage Hook",
    "code": "function useLocalStorage(key, initialValue) {\n  const [value, setValue] = React.useState(() => {\n    try {\n      const item = window.localStorage.getItem(key);\n      return item ? JSON.parse(item) : initialValue;\n    } catch {\n      return initialValue;\n    }\n  });\n\n  React.useEffect(() => {\n    try {\n      window.localStorage.setItem(key, JSON.stringify(value));\n    } catch {}\n  }, [key, value]);\n\n  return [value, setValue];\n}"
  },
  {
    "id": "usefetch",
    "category": "react",
    "title": "useFetch Hook",
    "code": "function useFetch(url) {\n  const [data, setData] = React.useState(null);\n  const [loading, setLoading] = React.useState(true);\n  const [error, setError] = React.useState(null);\n\n  React.useEffect(() => {\n    let cancelled = false;\n    setLoading(true);\n    fetch(url)\n      .then((res) => res.json())\n      .then((json) => { if (!cancelled) setData(json); })\n      .catch((err) => { if (!cancelled) setError(err); })\n      .finally(() => { if (!cancelled) setLoading(false); });\n    return () => { cancelled = true; };\n  }, [url]);\n\n  return { data, loading, error };\n}"
  },
  {
    "id": "usedebounce",
    "category": "react",
    "title": "useDebounce Hook",
    "code": "function useDebounce(value, delay = 300) {\n  const [debounced, setDebounced] = React.useState(value);\n\n  React.useEffect(() => {\n    const timer = setTimeout(() => setDebounced(value), delay);\n    return () => clearTimeout(timer);\n  }, [value, delay]);\n\n  return debounced;\n}"
  },
  {
    "id": "usetoggle",
    "category": "react",
    "title": "useToggle Hook",
    "code": "function useToggle(initial = false) {\n  const [value, setValue] = React.useState(initial);\n  const toggle = React.useCallback(() => setValue((v) => !v), []);\n  return [value, toggle, setValue];\n}"
  },
  {
    "id": "usewindowsize",
    "category": "react",
    "title": "useWindowSize Hook",
    "code": "function useWindowSize() {\n  const [size, setSize] = React.useState({\n    width: window.innerWidth,\n    height: window.innerHeight\n  });\n\n  React.useEffect(() => {\n    function handleResize() {\n      setSize({ width: window.innerWidth, height: window.innerHeight });\n    }\n    window.addEventListener(\"resize\", handleResize);\n    return () => window.removeEventListener(\"resize\", handleResize);\n  }, []);\n\n  return size;\n}"
  },
  {
    "id": "useonclickoutside",
    "category": "react",
    "title": "useOnClickOutside Hook",
    "code": "function useOnClickOutside(ref, handler) {\n  React.useEffect(() => {\n    function listener(event) {\n      if (!ref.current || ref.current.contains(event.target)) return;\n      handler(event);\n    }\n    document.addEventListener(\"mousedown\", listener);\n    return () => document.removeEventListener(\"mousedown\", listener);\n  }, [ref, handler]);\n}"
  },
  {
    "id": "usecopytoclipboard",
    "category": "react",
    "title": "useCopyToClipboard Hook",
    "code": "function useCopyToClipboard() {\n  const [copied, setCopied] = React.useState(false);\n\n  const copy = React.useCallback(async (text) => {\n    await navigator.clipboard.writeText(text);\n    setCopied(true);\n    setTimeout(() => setCopied(false), 2000);\n  }, []);\n\n  return [copied, copy];\n}"
  },
  {
    "id": "useprevious",
    "category": "react",
    "title": "usePrevious Hook",
    "code": "function usePrevious(value) {\n  const ref = React.useRef();\n  React.useEffect(() => { ref.current = value; }, [value]);\n  return ref.current;\n}"
  },
  {
    "id": "useinterval",
    "category": "react",
    "title": "useInterval Hook",
    "code": "function useInterval(callback, delay) {\n  const savedCallback = React.useRef(callback);\n\n  React.useEffect(() => { savedCallback.current = callback; }, [callback]);\n\n  React.useEffect(() => {\n    if (delay === null) return;\n    const id = setInterval(() => savedCallback.current(), delay);\n    return () => clearInterval(id);\n  }, [delay]);\n}"
  },
  {
    "id": "usemediaquery",
    "category": "react",
    "title": "useMediaQuery Hook",
    "code": "function useMediaQuery(query) {\n  const [matches, setMatches] = React.useState(() => window.matchMedia(query).matches);\n\n  React.useEffect(() => {\n    const mq = window.matchMedia(query);\n    const handler = (e) => setMatches(e.matches);\n    mq.addEventListener(\"change\", handler);\n    return () => mq.removeEventListener(\"change\", handler);\n  }, [query]);\n\n  return matches;\n}\n\n// const isMobile = useMediaQuery(\"(max-width: 768px)\");"
  },
  {
    "id": "useonlinestatus",
    "category": "react",
    "title": "useOnlineStatus Hook",
    "code": "function useOnlineStatus() {\n  const [online, setOnline] = React.useState(navigator.onLine);\n\n  React.useEffect(() => {\n    const setTrue = () => setOnline(true);\n    const setFalse = () => setOnline(false);\n    window.addEventListener(\"online\", setTrue);\n    window.addEventListener(\"offline\", setFalse);\n    return () => {\n      window.removeEventListener(\"online\", setTrue);\n      window.removeEventListener(\"offline\", setFalse);\n    };\n  }, []);\n\n  return online;\n}"
  },
  {
    "id": "errorboundary",
    "category": "react",
    "title": "Error Boundary Component",
    "code": "class ErrorBoundary extends React.Component {\n  constructor(props) {\n    super(props);\n    this.state = { hasError: false };\n  }\n\n  static getDerivedStateFromError() {\n    return { hasError: true };\n  }\n\n  componentDidCatch(error, info) {\n    console.error(\"ErrorBoundary caught:\", error, info);\n  }\n\n  render() {\n    if (this.state.hasError) {\n      return this.props.fallback || <p>Something went wrong.</p>;\n    }\n    return this.props.children;\n  }\n}"
  },
  {
    "id": "useform",
    "category": "react",
    "title": "useForm Hook (Controlled Inputs)",
    "code": "function useForm(initialValues) {\n  const [values, setValues] = React.useState(initialValues);\n\n  const handleChange = (e) => {\n    const { name, value, type, checked } = e.target;\n    setValues((prev) => ({ ...prev, [name]: type === \"checkbox\" ? checked : value }));\n  };\n\n  const reset = () => setValues(initialValues);\n\n  return { values, handleChange, reset, setValues };\n}"
  },
  {
    "id": "modalcomponent",
    "category": "react",
    "title": "Reusable Modal Component",
    "code": "function Modal({ isOpen, onClose, children }) {\n  if (!isOpen) return null;\n\n  return ReactDOM.createPortal(\n    <div className=\"modal-overlay\" onClick={onClose}>\n      <div className=\"modal-content\" onClick={(e) => e.stopPropagation()}>\n        <button className=\"modal-close\" onClick={onClose}>&times;</button>\n        {children}\n      </div>\n    </div>,\n    document.body\n  );\n}"
  },
  {
    "id": "useintersectionobserver",
    "category": "react",
    "title": "useIntersectionObserver Hook",
    "code": "function useIntersectionObserver(options) {\n  const ref = React.useRef(null);\n  const [isVisible, setIsVisible] = React.useState(false);\n\n  React.useEffect(() => {\n    const observer = new IntersectionObserver(([entry]) => {\n      setIsVisible(entry.isIntersecting);\n    }, options);\n\n    if (ref.current) observer.observe(ref.current);\n    return () => observer.disconnect();\n  }, [options]);\n\n  return [ref, isVisible];\n}"
  },
  {
    "id": "usethemecontext",
    "category": "react",
    "title": "Theme Context Provider",
    "code": "const ThemeContext = React.createContext();\n\nfunction ThemeProvider({ children }) {\n  const [theme, setTheme] = React.useState(\"dark\");\n  const toggleTheme = () => setTheme((t) => (t === \"dark\" ? \"light\" : \"dark\"));\n\n  return (\n    <ThemeContext.Provider value={{ theme, toggleTheme }}>\n      {children}\n    </ThemeContext.Provider>\n  );\n}\n\nfunction useTheme() {\n  return React.useContext(ThemeContext);\n}"
  },
  {
    "id": "paginationcomponent",
    "category": "react",
    "title": "Pagination Component",
    "code": "function Pagination({ page, totalPages, onChange }) {\n  return (\n    <div className=\"pagination\">\n      <button disabled={page <= 1} onClick={() => onChange(page - 1)}>Prev</button>\n      <span>{page} / {totalPages}</span>\n      <button disabled={page >= totalPages} onClick={() => onChange(page + 1)}>Next</button>\n    </div>\n  );\n}"
  },
  {
    "id": "useasync",
    "category": "react",
    "title": "useAsync Hook",
    "code": "function useAsync(asyncFn, deps = []) {\n  const [state, setState] = React.useState({ loading: true, data: null, error: null });\n\n  React.useEffect(() => {\n    let active = true;\n    setState({ loading: true, data: null, error: null });\n    asyncFn()\n      .then((data) => { if (active) setState({ loading: false, data, error: null }); })\n      .catch((error) => { if (active) setState({ loading: false, data: null, error }); });\n    return () => { active = false; };\n  }, deps);\n\n  return state;\n}"
  },
  {
    "id": "usekeypress",
    "category": "react",
    "title": "useKeyPress Hook",
    "code": "function useKeyPress(targetKey, handler) {\n  React.useEffect(() => {\n    function onKeyDown(e) {\n      if (e.key === targetKey) handler(e);\n    }\n    window.addEventListener(\"keydown\", onKeyDown);\n    return () => window.removeEventListener(\"keydown\", onKeyDown);\n  }, [targetKey, handler]);\n}\n\n// useKeyPress(\"Escape\", () => setOpen(false));"
  },
  {
    "id": "glass",
    "category": "css",
    "title": "Glassmorphism Card",
    "code": ".glass-card {\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid rgba(255, 255, 255, 0.15);\n  border-radius: 16px;\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);\n}"
  },
  {
    "id": "grid",
    "category": "css",
    "title": "Responsive Auto Grid",
    "code": ".auto-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 20px;\n}"
  },
  {
    "id": "flex",
    "category": "css",
    "title": "Flex Center",
    "code": ".flex-center {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}"
  },
  {
    "id": "animation",
    "category": "css",
    "title": "Fade In Up Animation",
    "code": "@keyframes fadeInUp {\n  from { opacity: 0; transform: translateY(20px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n\n.fade-in-up {\n  animation: fadeInUp 0.6s ease forwards;\n}"
  },
  {
    "id": "darkmode",
    "category": "css",
    "title": "Dark Mode Variables",
    "code": ":root {\n  --bg: #ffffff;\n  --text: #111111;\n}\n\n[data-theme=\"dark\"] {\n  --bg: #0b0e14;\n  --text: #e8ecf1;\n}\n\nbody {\n  background: var(--bg);\n  color: var(--text);\n  transition: background 0.3s ease, color 0.3s ease;\n}"
  },
  {
    "id": "scrollbar",
    "category": "css",
    "title": "Custom Scrollbar",
    "code": ".custom-scroll::-webkit-scrollbar {\n  width: 6px;\n}\n.custom-scroll::-webkit-scrollbar-track {\n  background: transparent;\n}\n.custom-scroll::-webkit-scrollbar-thumb {\n  background: rgba(255, 255, 255, 0.2);\n  border-radius: 10px;\n}\n.custom-scroll::-webkit-scrollbar-thumb:hover {\n  background: rgba(255, 255, 255, 0.4);\n}"
  },
  {
    "id": "gradienttext",
    "category": "css",
    "title": "Gradient Text",
    "code": ".gradient-text {\n  background: linear-gradient(135deg, #E3A72E, #4FD1C5);\n  -webkit-background-clip: text;\n  background-clip: text;\n  -webkit-text-fill-color: transparent;\n  font-weight: 700;\n}"
  },
  {
    "id": "cardhover",
    "category": "css",
    "title": "Card Hover Lift",
    "code": ".hover-card {\n  transition: transform 0.3s ease, box-shadow 0.3s ease;\n}\n.hover-card:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);\n}"
  },
  {
    "id": "skeleton",
    "category": "css",
    "title": "Loading Skeleton",
    "code": ".skeleton {\n  background: linear-gradient(90deg, #2a2a2a 25%, #3a3a3a 37%, #2a2a2a 63%);\n  background-size: 400% 100%;\n  animation: skeleton-loading 1.4s ease infinite;\n  border-radius: 6px;\n}\n\n@keyframes skeleton-loading {\n  0%   { background-position: 100% 50%; }\n  100% { background-position: 0 50%; }\n}"
  },
  {
    "id": "truncate",
    "category": "css",
    "title": "Multi-Line Text Truncate",
    "code": ".truncate-lines {\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}"
  },
  {
    "id": "stickyfooter",
    "category": "css",
    "title": "Sticky Footer Layout",
    "code": "html, body { height: 100%; }\n\n.page-wrapper {\n  min-height: 100%;\n  display: flex;\n  flex-direction: column;\n}\n\n.page-wrapper main {\n  flex: 1;\n}"
  },
  {
    "id": "responsivegrid",
    "category": "css",
    "title": "Responsive Grid With Min Width",
    "code": ".cards-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n  gap: 24px;\n}\n\n@media (max-width: 480px) {\n  .cards-grid {\n    grid-template-columns: 1fr;\n  }\n}"
  },
  {
    "id": "buttonripple",
    "category": "css",
    "title": "Button Ripple Effect",
    "code": ".ripple-btn {\n  position: relative;\n  overflow: hidden;\n}\n\n.ripple-btn::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  background: radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%);\n  opacity: 0;\n  transform: scale(0);\n  transition: transform 0.5s ease, opacity 0.5s ease;\n}\n\n.ripple-btn:active::after {\n  opacity: 1;\n  transform: scale(2);\n  transition: 0s;\n}"
  },
  {
    "id": "aspectratio",
    "category": "css",
    "title": "Aspect Ratio Box",
    "code": ".aspect-16-9 {\n  aspect-ratio: 16 / 9;\n  width: 100%;\n  object-fit: cover;\n  border-radius: 12px;\n}"
  },
  {
    "id": "centerabsolute",
    "category": "css",
    "title": "Absolute Center",
    "code": ".center-absolute {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}"
  },
  {
    "id": "customcheckbox",
    "category": "css",
    "title": "Custom Styled Checkbox",
    "code": ".custom-checkbox {\n  appearance: none;\n  width: 20px;\n  height: 20px;\n  border: 2px solid var(--border);\n  border-radius: 5px;\n  cursor: pointer;\n  position: relative;\n  transition: all 0.2s ease;\n}\n\n.custom-checkbox:checked {\n  background: var(--accent);\n  border-color: var(--accent);\n}\n\n.custom-checkbox:checked::after {\n  content: \"✓\";\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  color: #14110A;\n  font-size: 13px;\n}"
  },
  {
    "id": "printstyles",
    "category": "css",
    "title": "Print-Friendly Styles",
    "code": "@media print {\n  .no-print { display: none !important; }\n  body { background: #fff; color: #000; }\n  a::after { content: \" (\" attr(href) \")\"; font-size: 0.8em; }\n}"
  },
  {
    "id": "containerqueries",
    "category": "css",
    "title": "Container Query Layout",
    "code": ".card-container {\n  container-type: inline-size;\n  container-name: card;\n}\n\n@container card (min-width: 400px) {\n  .card-body {\n    display: grid;\n    grid-template-columns: 120px 1fr;\n  }\n}"
  },
  {
    "id": "fetchapi",
    "category": "api",
    "title": "Basic Fetch Wrapper",
    "code": "async function fetchApi(url, options = {}) {\n  const res = await fetch(url, {\n    headers: { \"Content-Type\": \"application/json\", ...options.headers },\n    ...options\n  });\n  if (!res.ok) throw new Error(`Request failed: ${res.status}`);\n  return res.json();\n}"
  },
  {
    "id": "axiosinterceptor",
    "category": "api",
    "title": "Axios Request/Response Interceptor",
    "code": "axios.interceptors.request.use((config) => {\n  const token = localStorage.getItem(\"token\");\n  if (token) config.headers.Authorization = `Bearer ${token}`;\n  return config;\n});\n\naxios.interceptors.response.use(\n  (response) => response,\n  (error) => {\n    if (error.response?.status === 401) {\n      // redirect to login, clear token, etc.\n    }\n    return Promise.reject(error);\n  }\n);"
  },
  {
    "id": "fetchwithtimeout",
    "category": "api",
    "title": "Fetch With Timeout",
    "code": "async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {\n  const controller = new AbortController();\n  const id = setTimeout(() => controller.abort(), timeoutMs);\n\n  try {\n    const res = await fetch(url, { ...options, signal: controller.signal });\n    return res;\n  } finally {\n    clearTimeout(id);\n  }\n}"
  },
  {
    "id": "fetchretry",
    "category": "api",
    "title": "Fetch With Retry",
    "code": "async function fetchWithRetry(url, options = {}, retries = 3) {\n  for (let i = 0; i < retries; i++) {\n    try {\n      const res = await fetch(url, options);\n      if (!res.ok) throw new Error(`HTTP ${res.status}`);\n      return res;\n    } catch (err) {\n      if (i === retries - 1) throw err;\n      await new Promise((r) => setTimeout(r, 500 * (i + 1)));\n    }\n  }\n}"
  },
  {
    "id": "graphqlfetch",
    "category": "api",
    "title": "GraphQL Fetch Helper",
    "code": "async function graphqlRequest(endpoint, query, variables = {}) {\n  const res = await fetch(endpoint, {\n    method: \"POST\",\n    headers: { \"Content-Type\": \"application/json\" },\n    body: JSON.stringify({ query, variables })\n  });\n  const json = await res.json();\n  if (json.errors) throw new Error(json.errors[0].message);\n  return json.data;\n}"
  },
  {
    "id": "paginatedfetch",
    "category": "api",
    "title": "Paginated API Fetch",
    "code": "async function fetchAllPages(baseUrl, pageParam = \"page\") {\n  let page = 1;\n  let results = [];\n  while (true) {\n    const res = await fetch(`${baseUrl}?${pageParam}=${page}`);\n    const data = await res.json();\n    if (!data.items || data.items.length === 0) break;\n    results = results.concat(data.items);\n    page++;\n  }\n  return results;\n}"
  },
  {
    "id": "uploadfilefetch",
    "category": "api",
    "title": "Upload File With Fetch",
    "code": "async function uploadFile(url, file, extraFields = {}) {\n  const formData = new FormData();\n  formData.append(\"file\", file);\n  Object.entries(extraFields).forEach(([key, value]) => formData.append(key, value));\n\n  const res = await fetch(url, { method: \"POST\", body: formData });\n  if (!res.ok) throw new Error(\"Upload failed\");\n  return res.json();\n}"
  },
  {
    "id": "downloadfilefetch",
    "category": "api",
    "title": "Download File As Blob",
    "code": "async function downloadFile(url, filename) {\n  const res = await fetch(url);\n  const blob = await res.blob();\n  const objectUrl = URL.createObjectURL(blob);\n  const a = document.createElement(\"a\");\n  a.href = objectUrl;\n  a.download = filename;\n  a.click();\n  URL.revokeObjectURL(objectUrl);\n}"
  },
  {
    "id": "restapiclient",
    "category": "api",
    "title": "Small REST API Client Class",
    "code": "class ApiClient {\n  constructor(baseUrl, defaultHeaders = {}) {\n    this.baseUrl = baseUrl;\n    this.headers = defaultHeaders;\n  }\n\n  async request(path, options = {}) {\n    const res = await fetch(this.baseUrl + path, {\n      ...options,\n      headers: { ...this.headers, ...options.headers }\n    });\n    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    return res.json();\n  }\n\n  get(path) { return this.request(path); }\n  post(path, body) {\n    return this.request(path, { method: \"POST\", body: JSON.stringify(body), headers: { \"Content-Type\": \"application/json\" } });\n  }\n}"
  },
  {
    "id": "websocketclient",
    "category": "api",
    "title": "WebSocket Client With Reconnect",
    "code": "function createWebSocket(url, onMessage) {\n  let ws;\n  let attempts = 0;\n\n  function connect() {\n    ws = new WebSocket(url);\n    ws.onopen = () => { attempts = 0; };\n    ws.onmessage = (event) => onMessage(JSON.parse(event.data));\n    ws.onclose = () => {\n      const delay = Math.min(1000 * 2 ** attempts, 30000);\n      attempts++;\n      setTimeout(connect, delay);\n    };\n  }\n\n  connect();\n  return () => ws.close();\n}"
  },
  {
    "id": "abortablefetch",
    "category": "api",
    "title": "Abortable Fetch (Cancel On Unmount)",
    "code": "function useAbortableFetch(url) {\n  const [data, setData] = React.useState(null);\n\n  React.useEffect(() => {\n    const controller = new AbortController();\n    fetch(url, { signal: controller.signal })\n      .then((res) => res.json())\n      .then(setData)\n      .catch((err) => { if (err.name !== \"AbortError\") console.error(err); });\n\n    return () => controller.abort();\n  }, [url]);\n\n  return data;\n}"
  },
  {
    "id": "parallelfetch",
    "category": "api",
    "title": "Parallel Requests With Promise.all",
    "code": "async function fetchAllParallel(urls) {\n  const responses = await Promise.all(urls.map((url) => fetch(url)));\n  return Promise.all(responses.map((res) => res.json()));\n}"
  },
  {
    "id": "fetchwithauth",
    "category": "api",
    "title": "Fetch With Auth Header And Refresh",
    "code": "async function fetchWithAuth(url, options = {}) {\n  let token = localStorage.getItem(\"access_token\");\n  let res = await fetch(url, { ...options, headers: { ...options.headers, Authorization: `Bearer ${token}` } });\n\n  if (res.status === 401) {\n    const refreshed = await fetch(\"/api/refresh\", { method: \"POST\" });\n    if (refreshed.ok) {\n      const { access_token } = await refreshed.json();\n      localStorage.setItem(\"access_token\", access_token);\n      res = await fetch(url, { ...options, headers: { ...options.headers, Authorization: `Bearer ${access_token}` } });\n    }\n  }\n  return res.json();\n}"
  },
  {
    "id": "ratelimitedfetch",
    "category": "api",
    "title": "Simple Client-Side Rate Limiter",
    "code": "function createRateLimiter(maxPerSecond) {\n  const queue = [];\n  let active = 0;\n\n  function next() {\n    if (active >= maxPerSecond || queue.length === 0) return;\n    active++;\n    const { fn, resolve, reject } = queue.shift();\n    fn().then(resolve, reject).finally(() => {\n      active--;\n      setTimeout(next, 1000 / maxPerSecond);\n    });\n  }\n\n  return function limited(fn) {\n    return new Promise((resolve, reject) => {\n      queue.push({ fn, resolve, reject });\n      next();\n    });\n  };\n}"
  },
  {
    "id": "jsonapierror",
    "category": "api",
    "title": "Normalized API Error Handler",
    "code": "async function safeRequest(promise) {\n  try {\n    const res = await promise;\n    if (!res.ok) {\n      const body = await res.json().catch(() => ({}));\n      return { data: null, error: body.message || `HTTP ${res.status}` };\n    }\n    return { data: await res.json(), error: null };\n  } catch (err) {\n    return { data: null, error: err.message || \"Network error\" };\n  }\n}"
  },
  {
    "id": "storage",
    "category": "utility",
    "title": "LocalStorage Helper",
    "code": "const storage = {\n  get(key, fallback = null) {\n    try {\n      const value = localStorage.getItem(key);\n      return value ? JSON.parse(value) : fallback;\n    } catch {\n      return fallback;\n    }\n  },\n  set(key, value) {\n    localStorage.setItem(key, JSON.stringify(value));\n  },\n  remove(key) {\n    localStorage.removeItem(key);\n  }\n};"
  },
  {
    "id": "email",
    "category": "utility",
    "title": "Basic Email Validation",
    "code": "function isValidEmail(email) {\n  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);\n}"
  },
  {
    "id": "formatdate",
    "category": "utility",
    "title": "Format Date",
    "code": "function formatDate(date, locale = \"en-US\") {\n  return new Intl.DateTimeFormat(locale, {\n    year: \"numeric\", month: \"short\", day: \"numeric\"\n  }).format(new Date(date));\n}"
  },
  {
    "id": "validatephone",
    "category": "utility",
    "title": "Validate Phone Number",
    "code": "function isValidPhone(phone) {\n  return /^\\+?[0-9]{7,15}$/.test(phone.replace(/[\\s-]/g, \"\"));\n}"
  },
  {
    "id": "generateuuid",
    "category": "utility",
    "title": "Generate UUID v4",
    "code": "function generateUUID() {\n  return \"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx\".replace(/[xy]/g, (c) => {\n    const r = (Math.random() * 16) | 0;\n    const v = c === \"x\" ? r : (r & 0x3) | 0x8;\n    return v.toString(16);\n  });\n}"
  },
  {
    "id": "formatbytes",
    "category": "utility",
    "title": "Format File Size (Bytes)",
    "code": "function formatBytes(bytes, decimals = 2) {\n  if (bytes === 0) return \"0 Bytes\";\n  const k = 1024;\n  const sizes = [\"Bytes\", \"KB\", \"MB\", \"GB\", \"TB\"];\n  const i = Math.floor(Math.log(bytes) / Math.log(k));\n  return `${parseFloat((bytes / k ** i).toFixed(decimals))} ${sizes[i]}`;\n}"
  },
  {
    "id": "deepmerge",
    "category": "utility",
    "title": "Deep Merge Objects",
    "code": "function deepMerge(target, source) {\n  const output = { ...target };\n  for (const key in source) {\n    if (source[key] instanceof Object && key in target) {\n      output[key] = deepMerge(target[key], source[key]);\n    } else {\n      output[key] = source[key];\n    }\n  }\n  return output;\n}"
  },
  {
    "id": "arraytocsv",
    "category": "utility",
    "title": "Array Of Objects To CSV",
    "code": "function arrayToCSV(rows) {\n  if (!rows.length) return \"\";\n  const headers = Object.keys(rows[0]);\n  const lines = [headers.join(\",\")];\n  rows.forEach((row) => {\n    lines.push(headers.map((h) => JSON.stringify(row[h] ?? \"\")).join(\",\"));\n  });\n  return lines.join(\"\\n\");\n}"
  },
  {
    "id": "csvtoarray",
    "category": "utility",
    "title": "CSV String To Array Of Objects",
    "code": "function csvToArray(csv) {\n  const [headerLine, ...lines] = csv.trim().split(\"\\n\");\n  const headers = headerLine.split(\",\");\n  return lines.map((line) => {\n    const values = line.split(\",\");\n    return headers.reduce((obj, h, i) => {\n      obj[h.trim()] = (values[i] || \"\").trim();\n      return obj;\n    }, {});\n  });\n}"
  },
  {
    "id": "downloadjson",
    "category": "utility",
    "title": "Download Object As JSON File",
    "code": "function downloadJSON(data, filename = \"data.json\") {\n  const blob = new Blob([JSON.stringify(data, null, 2)], { type: \"application/json\" });\n  const url = URL.createObjectURL(blob);\n  const a = document.createElement(\"a\");\n  a.href = url;\n  a.download = filename;\n  a.click();\n  URL.revokeObjectURL(url);\n}"
  },
  {
    "id": "localstoragewithexpiry",
    "category": "utility",
    "title": "LocalStorage With Expiry",
    "code": "function setWithExpiry(key, value, ttlMs) {\n  localStorage.setItem(key, JSON.stringify({ value, expiry: Date.now() + ttlMs }));\n}\n\nfunction getWithExpiry(key) {\n  const item = localStorage.getItem(key);\n  if (!item) return null;\n  const { value, expiry } = JSON.parse(item);\n  if (Date.now() > expiry) {\n    localStorage.removeItem(key);\n    return null;\n  }\n  return value;\n}"
  },
  {
    "id": "formatnumber",
    "category": "utility",
    "title": "Format Number With Separators",
    "code": "function formatNumber(num, locale = \"en-US\") {\n  return new Intl.NumberFormat(locale).format(num);\n}\n\n// formatNumber(1234567) -> \"1,234,567\""
  },
  {
    "id": "sortbykey",
    "category": "utility",
    "title": "Sort Array Of Objects By Key",
    "code": "function sortByKey(arr, key, direction = \"asc\") {\n  return [...arr].sort((a, b) => {\n    if (a[key] < b[key]) return direction === \"asc\" ? -1 : 1;\n    if (a[key] > b[key]) return direction === \"asc\" ? 1 : -1;\n    return 0;\n  });\n}"
  },
  {
    "id": "getqueryparam",
    "category": "utility",
    "title": "Get Single Query Param",
    "code": "function getQueryParam(name, url = window.location.href) {\n  return new URL(url).searchParams.get(name);\n}"
  },
  {
    "id": "pyapi",
    "category": "python",
    "title": "Simple GET Request",
    "code": "import requests\n\ndef fetch_json(url, params=None):\n    response = requests.get(url, params=params, timeout=10)\n    response.raise_for_status()\n    return response.json()"
  },
  {
    "id": "readjson",
    "category": "python",
    "title": "Read JSON File",
    "code": "import json\n\ndef read_json(path):\n    with open(path, \"r\", encoding=\"utf-8\") as f:\n        return json.load(f)"
  },
  {
    "id": "writejson",
    "category": "python",
    "title": "Write JSON File",
    "code": "import json\n\ndef write_json(path, data):\n    with open(path, \"w\", encoding=\"utf-8\") as f:\n        json.dump(data, f, ensure_ascii=False, indent=2)"
  },
  {
    "id": "flattenlistpy",
    "category": "python",
    "title": "Flatten Nested List",
    "code": "def flatten(nested):\n    result = []\n    for item in nested:\n        if isinstance(item, list):\n            result.extend(flatten(item))\n        else:\n            result.append(item)\n    return result"
  },
  {
    "id": "chunklistpy",
    "category": "python",
    "title": "Chunk List Into Groups",
    "code": "def chunk_list(items, size):\n    return [items[i:i + size] for i in range(0, len(items), size)]"
  },
  {
    "id": "singletondecorator",
    "category": "python",
    "title": "Singleton Decorator",
    "code": "def singleton(cls):\n    instances = {}\n\n    def get_instance(*args, **kwargs):\n        if cls not in instances:\n            instances[cls] = cls(*args, **kwargs)\n        return instances[cls]\n\n    return get_instance\n\n\n@singleton\nclass Config:\n    def __init__(self):\n        self.settings = {}"
  },
  {
    "id": "timingdecorator",
    "category": "python",
    "title": "Timing Decorator",
    "code": "import time\nfrom functools import wraps\n\ndef timed(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        result = fn(*args, **kwargs)\n        elapsed = time.perf_counter() - start\n        print(f\"{fn.__name__} took {elapsed:.4f}s\")\n        return result\n    return wrapper"
  },
  {
    "id": "retrydecorator",
    "category": "python",
    "title": "Retry Decorator",
    "code": "import time\nfrom functools import wraps\n\ndef retry(times=3, delay=1):\n    def decorator(fn):\n        @wraps(fn)\n        def wrapper(*args, **kwargs):\n            last_error = None\n            for attempt in range(times):\n                try:\n                    return fn(*args, **kwargs)\n                except Exception as err:\n                    last_error = err\n                    time.sleep(delay)\n            raise last_error\n        return wrapper\n    return decorator"
  },
  {
    "id": "contextmanagertimer",
    "category": "python",
    "title": "Context Manager Timer",
    "code": "import time\nfrom contextlib import contextmanager\n\n@contextmanager\ndef timer(label=\"block\"):\n    start = time.perf_counter()\n    yield\n    elapsed = time.perf_counter() - start\n    print(f\"{label} took {elapsed:.4f}s\")\n\n# usage:\n# with timer(\"loading data\"):\n#     load_data()"
  },
  {
    "id": "readcsvdict",
    "category": "python",
    "title": "Read CSV As List Of Dicts",
    "code": "import csv\n\ndef read_csv_dict(path):\n    with open(path, newline=\"\", encoding=\"utf-8\") as f:\n        return list(csv.DictReader(f))"
  },
  {
    "id": "simplecachedecorator",
    "category": "python",
    "title": "Simple Cache Decorator",
    "code": "from functools import wraps\n\ndef simple_cache(fn):\n    cache = {}\n\n    @wraps(fn)\n    def wrapper(*args):\n        if args not in cache:\n            cache[args] = fn(*args)\n        return cache[args]\n\n    return wrapper"
  },
  {
    "id": "mergedicts",
    "category": "python",
    "title": "Merge Two Dictionaries",
    "code": "def merge_dicts(a, b):\n    result = dict(a)\n    for key, value in b.items():\n        if key in result and isinstance(result[key], dict) and isinstance(value, dict):\n            result[key] = merge_dicts(result[key], value)\n        else:\n            result[key] = value\n    return result"
  },
  {
    "id": "emailvalidatorpy",
    "category": "python",
    "title": "Validate Email With Regex",
    "code": "import re\n\nEMAIL_RE = re.compile(r\"^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$\")\n\ndef is_valid_email(email):\n    return bool(EMAIL_RE.match(email))"
  },
  {
    "id": "slugifypy",
    "category": "python",
    "title": "Slugify String",
    "code": "import re\n\ndef slugify(text):\n    text = text.lower().strip()\n    text = re.sub(r\"[^\\w\\s-]\", \"\", text)\n    return re.sub(r\"[\\s_-]+\", \"-\", text)"
  },
  {
    "id": "flaskbasicroute",
    "category": "python",
    "title": "Flask Basic Route",
    "code": "from flask import Flask, jsonify\n\napp = Flask(__name__)\n\n@app.route(\"/api/health\")\ndef health():\n    return jsonify({\"status\": \"ok\"})\n\nif __name__ == \"__main__\":\n    app.run(debug=True, port=5000)"
  },
  {
    "id": "fastapibasicroute",
    "category": "python",
    "title": "FastAPI Basic Route",
    "code": "from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI()\n\nclass Item(BaseModel):\n    name: str\n    price: float\n\n@app.get(\"/items/{item_id}\")\ndef get_item(item_id: int):\n    return {\"item_id\": item_id}\n\n@app.post(\"/items\")\ndef create_item(item: Item):\n    return {\"created\": item}"
  },
  {
    "id": "asyncgatherexample",
    "category": "python",
    "title": "Async Gather (Run Tasks Concurrently)",
    "code": "import asyncio\n\nasync def fetch_one(session, url):\n    async with session.get(url) as response:\n        return await response.json()\n\nasync def fetch_all(urls):\n    import aiohttp\n    async with aiohttp.ClientSession() as session:\n        tasks = [fetch_one(session, url) for url in urls]\n        return await asyncio.gather(*tasks)"
  },
  {
    "id": "pywordcount",
    "category": "python",
    "title": "Word Frequency Counter",
    "code": "from collections import Counter\nimport re\n\ndef word_frequency(text):\n    words = re.findall(r\"[a-zA-Z']+\", text.lower())\n    return Counter(words).most_common(10)"
  },
  {
    "id": "tstypes",
    "category": "typescript",
    "title": "Basic Interfaces And Types",
    "code": "interface User {\n  id: number;\n  name: string;\n  email: string;\n  isActive?: boolean;\n}\n\ntype UserRole = \"admin\" | \"editor\" | \"viewer\";\n\nfunction greet(user: User): string {\n  return `Hello, ${user.name}!`;\n}"
  },
  {
    "id": "genericapiresponse",
    "category": "typescript",
    "title": "Generic API Response Type",
    "code": "interface ApiResponse<T> {\n  data: T;\n  error: string | null;\n  status: number;\n}\n\nasync function fetchData<T>(url: string): Promise<ApiResponse<T>> {\n  const res = await fetch(url);\n  const data = await res.json();\n  return { data, error: null, status: res.status };\n}"
  },
  {
    "id": "utilitytypesexample",
    "category": "typescript",
    "title": "Built-in Utility Types Demo",
    "code": "interface Product {\n  id: string;\n  name: string;\n  price: number;\n  description: string;\n}\n\ntype ProductPreview = Pick<Product, \"id\" | \"name\">;\ntype ProductUpdate = Partial<Omit<Product, \"id\">>;\ntype ReadonlyProduct = Readonly<Product>;"
  },
  {
    "id": "discriminatedunion",
    "category": "typescript",
    "title": "Discriminated Union",
    "code": "type Shape =\n  | { kind: \"circle\"; radius: number }\n  | { kind: \"rectangle\"; width: number; height: number };\n\nfunction area(shape: Shape): number {\n  switch (shape.kind) {\n    case \"circle\":\n      return Math.PI * shape.radius ** 2;\n    case \"rectangle\":\n      return shape.width * shape.height;\n  }\n}"
  },
  {
    "id": "typedeventemitter",
    "category": "typescript",
    "title": "Typed Event Emitter",
    "code": "type Events = {\n  login: (userId: string) => void;\n  logout: () => void;\n};\n\nclass TypedEmitter<T extends Record<string, (...args: any[]) => void>> {\n  private listeners: { [K in keyof T]?: T[K][] } = {};\n\n  on<K extends keyof T>(event: K, listener: T[K]) {\n    (this.listeners[event] ||= []).push(listener);\n  }\n\n  emit<K extends keyof T>(event: K, ...args: Parameters<T[K]>) {\n    this.listeners[event]?.forEach((listener) => listener(...args));\n  }\n}\n\nconst emitter = new TypedEmitter<Events>();"
  },
  {
    "id": "genericrepository",
    "category": "typescript",
    "title": "Generic Repository Class",
    "code": "interface Entity {\n  id: string;\n}\n\nclass Repository<T extends Entity> {\n  private items: Map<string, T> = new Map();\n\n  add(item: T): void {\n    this.items.set(item.id, item);\n  }\n\n  getById(id: string): T | undefined {\n    return this.items.get(id);\n  }\n\n  getAll(): T[] {\n    return Array.from(this.items.values());\n  }\n\n  remove(id: string): boolean {\n    return this.items.delete(id);\n  }\n}"
  },
  {
    "id": "typeguard",
    "category": "typescript",
    "title": "Custom Type Guard",
    "code": "interface Cat { meow(): void; }\ninterface Dog { bark(): void; }\n\nfunction isCat(pet: Cat | Dog): pet is Cat {\n  return (pet as Cat).meow !== undefined;\n}\n\nfunction makeSound(pet: Cat | Dog) {\n  if (isCat(pet)) {\n    pet.meow();\n  } else {\n    pet.bark();\n  }\n}"
  },
  {
    "id": "enumexample",
    "category": "typescript",
    "title": "Enum Usage",
    "code": "enum Status {\n  Pending = \"PENDING\",\n  Active = \"ACTIVE\",\n  Completed = \"COMPLETED\"\n}\n\nfunction getStatusLabel(status: Status): string {\n  const labels: Record<Status, string> = {\n    [Status.Pending]: \"Waiting\",\n    [Status.Active]: \"In Progress\",\n    [Status.Completed]: \"Done\"\n  };\n  return labels[status];\n}"
  },
  {
    "id": "mappedtypes",
    "category": "typescript",
    "title": "Mapped Types",
    "code": "type Nullable<T> = { [K in keyof T]: T[K] | null };\n\ninterface Form {\n  name: string;\n  age: number;\n}\n\ntype NullableForm = Nullable<Form>;\n// { name: string | null; age: number | null }"
  },
  {
    "id": "asyncfunctiontype",
    "category": "typescript",
    "title": "Typed Async Function Signature",
    "code": "type FetchUser = (id: string) => Promise<{ id: string; name: string }>;\n\nconst fetchUser: FetchUser = async (id) => {\n  const res = await fetch(`/api/users/${id}`);\n  return res.json();\n};"
  },
  {
    "id": "reactpropsinterface",
    "category": "typescript",
    "title": "React Component Props (TS)",
    "code": "interface ButtonProps {\n  label: string;\n  onClick: () => void;\n  variant?: \"primary\" | \"secondary\";\n  disabled?: boolean;\n}\n\nconst Button: React.FC<ButtonProps> = ({ label, onClick, variant = \"primary\", disabled }) => (\n  <button className={`btn btn-${variant}`} onClick={onClick} disabled={disabled}>\n    {label}\n  </button>\n);"
  },
  {
    "id": "apifetchgeneric",
    "category": "typescript",
    "title": "Generic Fetch Helper Function",
    "code": "async function apiGet<T>(url: string): Promise<T> {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  return res.json() as Promise<T>;\n}\n\n// const users = await apiGet<User[]>(\"/api/users\");"
  },
  {
    "id": "readonlydeep",
    "category": "typescript",
    "title": "Deep Readonly Type",
    "code": "type DeepReadonly<T> = {\n  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];\n};\n\ninterface Settings {\n  theme: { color: string; mode: string };\n}\n\nconst config: DeepReadonly<Settings> = {\n  theme: { color: \"dark\", mode: \"auto\" }\n};\n// config.theme.color = \"light\"; // Error: read-only"
  },
  {
    "id": "tupletype",
    "category": "typescript",
    "title": "Tuple Types",
    "code": "type Coordinate = [number, number];\ntype NamedCoordinate = [x: number, y: number, label?: string];\n\nfunction distance([x1, y1]: Coordinate, [x2, y2]: Coordinate): number {\n  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);\n}"
  },
  {
    "id": "resulttype",
    "category": "typescript",
    "title": "Result Type (Success/Error Pattern)",
    "code": "type Result<T, E = string> =\n  | { ok: true; value: T }\n  | { ok: false; error: E };\n\nfunction divide(a: number, b: number): Result<number> {\n  if (b === 0) return { ok: false, error: \"Division by zero\" };\n  return { ok: true, value: a / b };\n}\n\nconst result = divide(10, 2);\nif (result.ok) {\n  console.log(result.value);\n} else {\n  console.error(result.error);\n}"
  },
  {
    "id": "nodeserver",
    "category": "node",
    "title": "Basic Express Server",
    "code": "const express = require(\"express\");\nconst app = express();\n\napp.use(express.json());\n\napp.get(\"/\", (req, res) => {\n  res.json({ message: \"Server running\" });\n});\n\nconst PORT = process.env.PORT || 3000;\napp.listen(PORT, () => console.log(`Listening on port ${PORT}`));"
  },
  {
    "id": "nodeauth",
    "category": "node",
    "title": "JWT Auth Middleware",
    "code": "const jwt = require(\"jsonwebtoken\");\n\nfunction verifyToken(req, res, next) {\n  const header = req.headers.authorization;\n  if (!header) return res.status(401).json({ error: \"No token\" });\n\n  const token = header.split(\" \")[1];\n  try {\n    req.user = jwt.verify(token, process.env.JWT_SECRET);\n    next();\n  } catch (err) {\n    return res.status(401).json({ error: \"Invalid token\" });\n  }\n}\n\nmodule.exports = verifyToken;"
  },
  {
    "id": "expressmiddlewarelogger",
    "category": "node",
    "title": "Express Request Logger Middleware",
    "code": "function requestLogger(req, res, next) {\n  const start = Date.now();\n  res.on(\"finish\", () => {\n    const duration = Date.now() - start;\n    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);\n  });\n  next();\n}\n\nmodule.exports = requestLogger;"
  },
  {
    "id": "expresserrorhandler",
    "category": "node",
    "title": "Express Global Error Handler",
    "code": "function errorHandler(err, req, res, next) {\n  console.error(err.stack);\n  const status = err.status || 500;\n  res.status(status).json({\n    error: err.message || \"Internal Server Error\"\n  });\n}\n\n// register last: app.use(errorHandler);\nmodule.exports = errorHandler;"
  },
  {
    "id": "envconfig",
    "category": "node",
    "title": "Load Environment Config (dotenv)",
    "code": "require(\"dotenv\").config();\n\nconst config = {\n  port: process.env.PORT || 3000,\n  dbUrl: process.env.DATABASE_URL,\n  jwtSecret: process.env.JWT_SECRET\n};\n\nif (!config.dbUrl) {\n  throw new Error(\"DATABASE_URL is required\");\n}\n\nmodule.exports = config;"
  },
  {
    "id": "readfileasync",
    "category": "node",
    "title": "Read File (Promises API)",
    "code": "const fs = require(\"fs/promises\");\n\nasync function readFileSafe(path) {\n  try {\n    return await fs.readFile(path, \"utf-8\");\n  } catch (err) {\n    if (err.code === \"ENOENT\") return null;\n    throw err;\n  }\n}"
  },
  {
    "id": "writefileasync",
    "category": "node",
    "title": "Write File (Promises API)",
    "code": "const fs = require(\"fs/promises\");\nconst path = require(\"path\");\n\nasync function writeFileEnsureDir(filePath, content) {\n  await fs.mkdir(path.dirname(filePath), { recursive: true });\n  await fs.writeFile(filePath, content, \"utf-8\");\n}"
  },
  {
    "id": "mongodbconnect",
    "category": "node",
    "title": "MongoDB Connection (Native Driver)",
    "code": "const { MongoClient } = require(\"mongodb\");\n\nlet client;\n\nasync function connectDB(uri) {\n  client = new MongoClient(uri);\n  await client.connect();\n  console.log(\"Connected to MongoDB\");\n  return client.db();\n}\n\nasync function closeDB() {\n  if (client) await client.close();\n}\n\nmodule.exports = { connectDB, closeDB };"
  },
  {
    "id": "mongooseschema",
    "category": "node",
    "title": "Mongoose Schema Example",
    "code": "const mongoose = require(\"mongoose\");\n\nconst userSchema = new mongoose.Schema({\n  name: { type: String, required: true },\n  email: { type: String, required: true, unique: true },\n  createdAt: { type: Date, default: Date.now }\n});\n\nmodule.exports = mongoose.model(\"User\", userSchema);"
  },
  {
    "id": "cronjob",
    "category": "node",
    "title": "Scheduled Cron Job",
    "code": "const cron = require(\"node-cron\");\n\n// runs every day at midnight\ncron.schedule(\"0 0 * * *\", () => {\n  console.log(\"Running daily cleanup task...\");\n});"
  },
  {
    "id": "expressratelimit",
    "category": "node",
    "title": "Express Rate Limiting Middleware",
    "code": "const rateLimit = require(\"express-rate-limit\");\n\nconst limiter = rateLimit({\n  windowMs: 15 * 60 * 1000, // 15 minutes\n  max: 100,\n  message: { error: \"Too many requests, please try again later.\" }\n});\n\n// app.use(\"/api/\", limiter);\nmodule.exports = limiter;"
  },
  {
    "id": "multerupload",
    "category": "node",
    "title": "File Upload With Multer",
    "code": "const multer = require(\"multer\");\nconst path = require(\"path\");\n\nconst storage = multer.diskStorage({\n  destination: \"uploads/\",\n  filename: (req, file, cb) => {\n    cb(null, `${Date.now()}${path.extname(file.originalname)}`);\n  }\n});\n\nconst upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });\n\n// app.post(\"/upload\", upload.single(\"file\"), (req, res) => res.json(req.file));\nmodule.exports = upload;"
  },
  {
    "id": "nodemailersend",
    "category": "node",
    "title": "Send Email With Nodemailer",
    "code": "const nodemailer = require(\"nodemailer\");\n\nconst transporter = nodemailer.createTransport({\n  host: process.env.SMTP_HOST,\n  port: 587,\n  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }\n});\n\nasync function sendEmail(to, subject, html) {\n  return transporter.sendMail({ from: process.env.SMTP_USER, to, subject, html });\n}"
  },
  {
    "id": "streampipeline",
    "category": "node",
    "title": "Stream Pipeline (File Copy)",
    "code": "const { pipeline } = require(\"stream/promises\");\nconst fs = require(\"fs\");\nconst zlib = require(\"zlib\");\n\nasync function compressFile(input, output) {\n  await pipeline(\n    fs.createReadStream(input),\n    zlib.createGzip(),\n    fs.createWriteStream(output)\n  );\n}"
  },
  {
    "id": "cssvariablestheme",
    "category": "css",
    "title": "CSS Custom Properties Theme Switch",
    "code": ":root {\n  --spacing-sm: 8px;\n  --spacing-md: 16px;\n  --spacing-lg: 32px;\n  --radius: 12px;\n}\n\n.theme-light { --surface: #fff; --on-surface: #111; }\n.theme-dark  { --surface: #111; --on-surface: #fff; }\n\n.card {\n  background: var(--surface);\n  color: var(--on-surface);\n  padding: var(--spacing-md);\n  border-radius: var(--radius);\n}"
  },
  {
    "id": "focusvisible",
    "category": "css",
    "title": "Accessible Focus Ring",
    "code": "button, a, input {\n  outline: none;\n}\n\nbutton:focus-visible,\na:focus-visible,\ninput:focus-visible {\n  outline: 2px solid var(--accent, #4d90fe);\n  outline-offset: 2px;\n  border-radius: 4px;\n}"
  },
  {
    "id": "usedocumenttitle",
    "category": "react",
    "title": "useDocumentTitle Hook",
    "code": "function useDocumentTitle(title) {\n  React.useEffect(() => {\n    const previous = document.title;\n    document.title = title;\n    return () => { document.title = previous; };\n  }, [title]);\n}"
  },
  {
    "id": "groupbyutility",
    "category": "utility",
    "title": "Group Array Items By Range",
    "code": "function groupByRange(items, key, ranges) {\n  return items.reduce((acc, item) => {\n    const value = item[key];\n    const bucket = ranges.find((r) => value >= r.min && value < r.max);\n    const label = bucket ? bucket.label : \"other\";\n    (acc[label] = acc[label] || []).push(item);\n    return acc;\n  }, {});\n}"
  },
  {
    "id": "throttlescroll",
    "category": "utility",
    "title": "Throttled Scroll Listener",
    "code": "function onScrollThrottled(callback, limit = 150) {\n  let ticking = false;\n  window.addEventListener(\"scroll\", () => {\n    if (!ticking) {\n      requestAnimationFrame(() => {\n        callback(window.scrollY);\n        ticking = false;\n      });\n      ticking = true;\n    }\n  });\n}"
  },
  {
    "id": "expresscors",
    "category": "node",
    "title": "Express CORS Setup",
    "code": "const cors = require(\"cors\");\n\nconst corsOptions = {\n  origin: (origin, callback) => {\n    const allowed = [\"https://example.com\", \"http://localhost:3000\"];\n    if (!origin || allowed.includes(origin)) callback(null, true);\n    else callback(new Error(\"Not allowed by CORS\"));\n  },\n  credentials: true\n};\n\n// app.use(cors(corsOptions));\nmodule.exports = corsOptions;"
  },
  {
    "id": "nodehealthcheck",
    "category": "node",
    "title": "Health Check Endpoint With Uptime",
    "code": "const os = require(\"os\");\n\nfunction healthCheck(req, res) {\n  res.json({\n    status: \"ok\",\n    uptimeSeconds: process.uptime(),\n    memory: process.memoryUsage().rss,\n    hostname: os.hostname(),\n    timestamp: new Date().toISOString()\n  });\n}\n\n// app.get(\"/health\", healthCheck);\nmodule.exports = healthCheck;"
  },
  {
    "id": "fetchjsonlines",
    "category": "api",
    "title": "Stream And Parse NDJSON Response",
    "code": "async function fetchNDJSON(url, onRecord) {\n  const res = await fetch(url);\n  const reader = res.body.getReader();\n  const decoder = new TextDecoder();\n  let buffer = \"\";\n\n  while (true) {\n    const { value, done } = await reader.read();\n    if (done) break;\n    buffer += decoder.decode(value, { stream: true });\n    const lines = buffer.split(\"\\n\");\n    buffer = lines.pop();\n    lines.forEach((line) => { if (line.trim()) onRecord(JSON.parse(line)); });\n  }\n}"
  }
];
