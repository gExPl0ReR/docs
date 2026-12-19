export const VideoGuideFilter = ({ language = "en" }) => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [count, setCount] = useState(null);
  const ru = language === "ru";
  const categories = ru
    ? [["all", "Все темы"], ["start", "Начало и управление"], ["network", "Сеть и трафик"], ["billing", "Счета и услуги"], ["security", "Безопасность"]]
    : [["all", "All topics"], ["start", "Start and manage"], ["network", "Network and traffic"], ["billing", "Billing"], ["security", "Security"]];
  useEffect(() => {
    const entries = Array.from(document.querySelectorAll(".video-guide-entry"));
    const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    entries.forEach((entry) => {
      const haystack = ((entry.getAttribute("data-search") || "") + " " + entry.textContent).toLocaleLowerCase();
      const show = (category === "all" || entry.getAttribute("data-category") === category) && terms.every((term) => haystack.includes(term));
      entry.hidden = !show;
      if (show) visible += 1;
    });
    setCount(visible);
    return () => entries.forEach((entry) => { entry.hidden = false; });
  }, [query, category]);
  return (
    <div className="video-guide-filter">
      <label htmlFor="video-guide-search">{ru ? "Найти видео" : "Find a video"}</label>
      <input id="video-guide-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={ru ? "Например: SSH, DNS, IPv4…" : "Try SSH, DNS, IPv4…"} />
      <div className="video-guide-categories" role="group" aria-label={ru ? "Категория" : "Category"}>
        {categories.map(([value, label]) => <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>{label}</button>)}
      </div>
      <p className="video-guide-result" role="status" aria-live="polite">{count === null ? "" : ru ? `Найдено: ${count}` : `${count} guides found`}</p>
      {count === 0 && <p>{ru ? "Попробуйте другое слово или сбросьте фильтры." : "Try a different word or reset the filters."}</p>}
      {(query || category !== "all") && <button className="video-guide-reset" type="button" onClick={() => {setQuery(""); setCategory("all");}}>{ru ? "Сбросить фильтры" : "Reset filters"}</button>}
    </div>
  );
};
