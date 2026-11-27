import { useEffect, useRef, useState } from "react"
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  LayersIcon,
  MoonIcon,
  MousePointerClickIcon,
  PencilRulerIcon,
  SendIcon,
  StoreIcon,
  SunIcon,
} from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import { AuroraText } from "@/components/ui/aurora-text"
import { Badge } from "@/components/ui/badge"
import { BorderBeam } from "@/components/ui/border-beam"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { DotPattern } from "@/components/ui/dot-pattern"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { LEGAL, PhoneFrame, PhonePreview, PlanDialog, SitePreview } from "@/components/previews"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

const TG = "https://t.me/BarniSolo"
const AURORA = ["#6366f1", "#8b5cf6", "#0ea5e9", "#6366f1"]
const tones = {
  indigo: { chip: "bg-indigo-500/15 text-indigo-600 ring-indigo-500/30 dark:text-indigo-300", wash: "from-indigo-500/25", line: "via-indigo-400/80", badge: "bg-indigo-500 text-white" },
  violet: { chip: "bg-violet-500/15 text-violet-600 ring-violet-500/30 dark:text-violet-300", wash: "from-violet-500/25", line: "via-violet-400/80", badge: "bg-violet-500 text-white" },
  sky: { chip: "bg-sky-500/15 text-sky-600 ring-sky-500/30 dark:text-sky-300", wash: "from-sky-500/25", line: "via-sky-400/80", badge: "bg-sky-500 text-white" },
  emerald: { chip: "bg-emerald-500/15 text-emerald-600 ring-emerald-500/30 dark:text-emerald-300", wash: "from-emerald-500/25", line: "via-emerald-400/80", badge: "bg-emerald-500 text-white" },
} as const

type ProjectId = "disp" | "alex" | "lapki"

const projects: Record<
  ProjectId,
  { name: string; url: string; href: string; phone: string; bar: "light" | "dark"; links: [string, string, string][] }
> = {
  disp: {
    name: "Голосовой диспетчер",
    url: "restdisp.ru",
    href: "https://restdisp.ru",
    phone: "img/disp-phone.jpg",
    bar: "light",
    links: [
      ["Главная", "https://restdisp.ru/#home", "img/rd-home.jpg"],
      ["Экономия", "https://restdisp.ru/#calc", "img/rd-calc.jpg"],
      ["Касса", "https://restdisp.ru/#pos", "img/rd-pos.jpg"],
      ["Веб-панель", "https://restdisp.ru/#panel", "img/rd-panel.jpg"],
      ["Бронь и баллы", "https://restdisp.ru/#more", "img/rd-more.jpg"],
      ["Механика", "https://restdisp.ru/#logic", "img/rd-logic.jpg"],
      ["Сравнение", "https://restdisp.ru/#compare", "img/rd-compare.jpg"],
      ["Тарифы", "https://restdisp.ru/#tariff", "img/rd-tariff.jpg"],
    ],
  },
  alex: {
    name: "Алекс Авто",
    url: "alex-cars.ru",
    href: "https://alex-cars.ru",
    phone: "img/alex-phone.jpg",
    bar: "dark",
    links: [
      ["Главная", "https://alex-cars.ru/", "img/alex-desk.jpg"],
      ["Каталог", "https://alex-cars.ru/#/catalog", "img/al-catalog.jpg"],
      ["Статьи", "https://alex-cars.ru/#/live", "img/al-live.jpg"],
      ["Как работаем", "https://alex-cars.ru/#/#how", "img/al-how.jpg"],
      ["Контакты", "https://alex-cars.ru/#/#contacts", "img/al-contacts.jpg"],
    ],
  },
  lapki: {
    name: "Ярки Лапки",
    url: "yarkilapki.ru",
    href: "https://yarkilapki.ru",
    phone: "img/yl-phone.jpg",
    bar: "light",
    links: [
      ["Главная", "https://yarkilapki.ru/", "img/yl-desk.jpg"],
      ["Зверята", "https://yarkilapki.ru/zveryata/", "img/yl-zveryata.jpg"],
      ["Производство", "https://yarkilapki.ru/proizvodstvo/", "img/yl-proizvodstvo.jpg"],
      ["Качество", "https://yarkilapki.ru/kachestvo/", "img/yl-kachestvo.jpg"],
      ["О компании", "https://yarkilapki.ru/kompaniya/", "img/yl-kompaniya.jpg"],
    ],
  },
}
const order: ProjectId[] = ["disp", "alex", "lapki"]

const pages = ["Работы", "Услуги и цены"]

function ThemeSwitch() {
  const { theme, setTheme } = useTheme()
  const dark =
    theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)
  return (
    <label className="flex items-center gap-2 text-muted-foreground">
      <SunIcon className="size-4" aria-hidden="true" />
      <Switch checked={dark} onCheckedChange={(v) => setTheme(v ? "dark" : "light")} aria-label="Тёмная тема" />
      <MoonIcon className="size-4" aria-hidden="true" />
    </label>
  )
}

function ext(href: string) {
  return <a href={href} target="_blank" rel="noreferrer" />
}

/* ---------- Экран 1: работы ---------- */

function Works({ main, onPick }: { main: ProjectId; onPick: (id: ProjectId) => void }) {
  return (
    <div role="radiogroup" aria-label="Работы" className="flex flex-col gap-1.5">
      {order.map((id) => {
        const p = projects[id]
        const on = id === main
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onPick(id)}
            className={cn(
              "group/work flex items-center gap-4 rounded-xl p-2 pr-4 text-left ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring",
              on ? "bg-card/85 shadow-lg ring-foreground/15 backdrop-blur-md" : "ring-transparent hover:bg-muted/60"
            )}
          >
            <span
              className={cn(
                "relative aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-md border",
                p.bar === "dark" ? "bg-neutral-950" : "bg-white"
              )}
            >
              <img src={p.links[0][2]} alt="" className="absolute inset-x-0 top-0 h-auto w-full" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-base leading-tight font-medium">{p.name}</span>
              <span className="text-sm text-muted-foreground">{p.url}</span>
            </span>
            <ArrowRightIcon
              className={cn(
                "size-4 shrink-0 transition-all",
                on ? "text-foreground" : "text-muted-foreground/50 group-hover/work:translate-x-0.5 group-hover/work:text-foreground"
              )}
              aria-hidden="true"
            />
          </button>
        )
      })}
    </div>
  )
}

function Stage({ id }: { id: ProjectId }) {
  const p = projects[id]
  const [sec, setSec] = useState(0)
  const [, href, img] = p.links[sec]
  useEffect(() => {
    p.links.forEach(([, , src]) => {
      new Image().src = src
    })
  }, [p])
  const dot = "size-2.5 rounded-full bg-muted-foreground/30"
  return (
    <div id="work-main" className="flex min-w-0 animate-in flex-col gap-4 duration-500 fade-in">
      <div className="relative flex flex-col gap-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-indigo-500/25 via-violet-500/20 to-sky-500/25 blur-3xl"
        />
        <div className="relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-2xl lg:mr-14">
          <div className="flex h-10 shrink-0 items-center border-b px-4">
            <span className="flex flex-1 gap-1.5" aria-hidden="true">
              <span className={dot} />
              <span className={dot} />
              <span className={dot} />
            </span>
            <span className="rounded-md bg-muted px-8 py-0.5 text-xs text-muted-foreground">{p.url}</span>
            <span className="flex flex-1 justify-end">
              <Button variant="ghost" size="icon-sm" aria-label={`Открыть ${p.url} в новой вкладке`} render={ext(p.href)}>
                <ArrowUpRightIcon />
              </Button>
            </span>
          </div>
          <div className="flex h-10 shrink-0 items-center gap-0.5 overflow-x-auto border-b px-2 [scrollbar-width:none]">
            {p.links.map(([label], i) => (
              <Button
                key={label}
                variant={i === sec ? "secondary" : "ghost"}
                size="sm"
                className={cn("shrink-0", i !== sec && "text-muted-foreground")}
                aria-pressed={i === sec}
                onClick={() => setSec(i)}
              >
                {label}
              </Button>
            ))}
          </div>
          <SitePreview
            name={p.name}
            url={p.url}
            href={href}
            poster={img}
            trigger={
              <div
                className={cn("relative aspect-[16/10] cursor-zoom-in overflow-hidden", p.bar === "dark" ? "bg-neutral-950" : "bg-white")}
                aria-label={`Открыть ${p.name} живьём`}
              >
                <img
                  key={img}
                  src={img}
                  alt={`${p.name}: ${p.links[sec][0]}`}
                  className="absolute inset-x-0 top-0 h-auto w-full animate-in duration-500 fade-in"
                />
              </div>
            }
          />
          <BorderBeam size={260} duration={12} />
        </div>
        <PhonePreview
          name={p.name}
          href={p.href}
          poster={p.phone}
          bar={p.bar}
          trigger={
            <div
              className="mx-auto w-48 cursor-zoom-in transition-transform duration-500 ease-out hover:-translate-y-2 motion-reduce:transition-none lg:absolute lg:right-0 lg:-bottom-14 lg:w-44"
              aria-label={`Полистать ${p.name} на телефоне`}
            >
              <PhoneFrame bar={p.bar}>
                <img src={p.phone} alt="" className="absolute inset-0 size-full object-cover object-top" />
              </PhoneFrame>
            </div>
          }
        />
      </div>
      <p className="flex items-center gap-2 px-1 text-sm text-muted-foreground max-lg:justify-center lg:pr-48">
        <MousePointerClickIcon className="size-4" aria-hidden="true" />
        Сайт и телефон живые - нажмите и листайте
      </p>
    </div>
  )
}

/* ---------- Экран 2: услуги и цены ---------- */

const plans = [
  {
    t: "Визитка", price: "от 15 000", d: "Одна страница с контактами", ex: null,
    icon: PencilRulerIcon, tone: "indigo",
    b: ["Кнопки звонка и Telegram", "Форма заявки на странице", "Светлая и тёмная тема"],
    more: ["Одна красивая страница о вас и вашем деле", "Кнопки Telegram и телефона", "Форма заявки - заявки приходят в Telegram", "Версия для телефона", "Светлая и тёмная тема", "Свой домен с https, хостинг бесплатно"],
    need: ["Рассказ о деле: что делаете и для кого", "Логотип и фото, если есть", "Домен - поможем выбрать и подключить"],
  },
  {
    t: "Сайт продукта", price: "от 60 000", d: "Экраны листаются, как презентация", ex: ["restdisp.ru", "https://restdisp.ru", "img/rd-home.jpg"],
    icon: LayersIcon, tone: "violet",
    b: ["Экраны с вкладками", "Расчёт по цифрам клиента", "Примеры, сравнение, тарифы"],
    more: ["Несколько экранов, каждый со своей мыслью", "Вкладки сверху, «Назад» и «Дальше» снизу", "Расчёт выгоды прямо на странице - по цифрам клиента", "Примеры, сравнение, тарифы", "Отдельная вёрстка для телефона", "Заявки в Telegram, свой домен с https"],
    need: ["Рассказ о продукте и кому он нужен", "Цифры для расчёта и тарифы", "Домен - поможем выбрать и подключить"],
  },
  {
    t: "Витрина из канала", price: "от 40 000", d: "Пост в канале сам становится карточкой", ex: ["alex-cars.ru", "https://alex-cars.ru", "img/alex-desk.jpg"],
    icon: SendIcon, tone: "sky",
    b: ["Каталог из постов канала", "Новый пост на сайте за минуты", "Подбор по цене и параметрам"],
    more: ["Каталог собирается из постов канала сам", "Новый пост на сайте через пару минут", "Подбор по цене и параметрам", "Заявки с сайта сразу в Telegram", "Все заявки в Excel одной кнопкой", "Версия для телефона, свой домен с https"],
    need: ["Ссылка на открытый Telegram-канал", "Добавить нашего бота в канал администратором", "Домен - поможем выбрать и подключить"],
  },
  {
    t: "Витрина из Авито", price: "от 50 000", d: "Объявления сами появляются на сайте", ex: null,
    icon: StoreIcon, tone: "emerald",
    b: ["Объявления переносятся сами", "Сообщения с Авито - в Telegram", "Заявки в Excel одной кнопкой"],
    more: ["Ваши объявления с Авито сами появляются на сайте", "Сообщения покупателей с Авито приходят в Telegram", "Заявки с сайта - туда же", "Все заявки в Excel одной кнопкой", "Версия для телефона, свой домен с https"],
    need: ["Кабинет Авито и ключи доступа из раздела «Для профессионалов»", "Домен - поможем выбрать и подключить"],
  },
] as const

function Plans() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {plans.map((p) => {
        const t = tones[p.tone]
        return (
          <PlanDialog
            key={p.t}
            plan={p}
            tone={t}
            icon={p.icon}
            trigger={
              <Card className="relative cursor-pointer gap-5 overflow-visible bg-card/85 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span
                  aria-hidden="true"
                  className={cn("pointer-events-none absolute inset-0 rounded-[inherit] bg-radial-[at_0%_0%] to-transparent to-65%", t.wash)}
                />
                <span
                  aria-hidden="true"
                  className={cn("pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent to-transparent", t.line)}
                />
                {p.ex && (
                  <Badge className={cn("absolute -top-2.5 right-4 z-10 rounded-full shadow-md", t.badge)}>
                    {"Как " + p.ex[0]}
                  </Badge>
                )}
                <CardHeader className="relative gap-3">
                  <span className={cn("flex size-10 items-center justify-center rounded-lg ring-1", t.chip)}>
                    <p.icon className="size-5" aria-hidden="true" />
                  </span>
                  <CardTitle className="text-xl">{p.t}</CardTitle>
                  <CardDescription className="text-sm">{p.d}</CardDescription>
                </CardHeader>
                <CardContent className="relative">
                  <p className="flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-sm text-muted-foreground">от</span>
                    <span className="text-3xl font-semibold tracking-tight">{p.price.replace(/^от\s/, "")} ₽</span>
                  </p>
                </CardContent>
                <CardFooter className="relative justify-between text-sm font-medium">
                  Подробнее и заявка
                  <span
                    className={cn(
                      "flex size-7 items-center justify-center rounded-full ring-1 transition-transform group-hover/card:translate-x-1",
                      t.chip
                    )}
                  >
                    <ArrowRightIcon className="size-4" aria-hidden="true" />
                  </span>
                </CardFooter>
              </Card>
            }
          />
        )
      })}
    </div>
  )
}

const steps = ["Смотрю, что у вас есть", "Готовлю демо бесплатно", "Правки и оплата", "Запуск на вашем домене"]

function Steps() {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground/10 text-sm font-semibold tabular-nums">
            {i + 1}
          </span>
          <span className="text-[0.9375rem] font-medium">{s}</span>
          {i < steps.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-border lg:block" />}
        </li>
      ))}
    </ol>
  )
}

function Ask() {
  return (
    <form
      className="flex flex-col gap-3 rounded-xl bg-gradient-to-r from-indigo-500/20 via-violet-500/15 to-sky-500/20 p-4 ring-1 ring-foreground/10 lg:flex-row lg:items-center lg:gap-4 lg:p-5"
      onSubmit={(e) => {
        e.preventDefault()
        const link = new FormData(e.currentTarget).get("channel")?.toString().trim()
        const text = link ? `Здравствуйте! Хочу сайт. Вот что у меня есть: ${link}` : "Здравствуйте! Хочу сайт."
        window.open(`${TG}?text=${encodeURIComponent(text)}`, "_blank")
      }}
    >
      <label htmlFor="channel" className="shrink-0 text-lg font-semibold">
        Расскажите, какой сайт нужен
      </label>
      <InputGroup className="h-11 bg-background/80 lg:flex-1">
        <InputGroupInput id="channel" name="channel" placeholder="Ссылка на канал, Авито или сайт" />
      </InputGroup>
      <Button type="submit" size="lg" className="h-11 shrink-0 px-5">
        <SendIcon data-icon="inline-start" />
        Отправить в Telegram
      </Button>
    </form>
  )
}

/* ---------- Каркас ---------- */

/* Сцена: на компьютере страница считается под 1440×900 и целиком масштабируется под окно,
   поэтому масштаб Windows/браузера и размер экрана не меняют раскладку. Телефоны не трогаем. */
const SCENE_W = 1440
const SCENE_H = 900
const SCENE_MIN = 0.2

function useScene() {
  const calc = () => {
    if (typeof window === "undefined") return null
    const w = window.innerWidth
    const h = window.innerHeight
    // Ширина окна в точках экрана: от масштаба браузера не зависит (innerWidth при «+» уменьшается)
    const screenW = window.outerWidth || w
    if (screenW < 1024 || !window.matchMedia("(pointer: fine)").matches) return null
    const k = Math.max(SCENE_MIN, Math.min(w / SCENE_W, h / SCENE_H))
    return { k, w: w / k, h: h / k }
  }
  const [scene, setScene] = useState(calc)
  useEffect(() => {
    const on = () => setScene(calc())
    window.addEventListener("resize", on)
    return () => window.removeEventListener("resize", on)
  }, [])
  return scene
}

export default function App() {
  const scene = useScene()
  const track = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const { theme } = useTheme()
  const dark =
    theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)
  // Первым показываем сайт в тон теме: на тёмной Алекс Авто, на светлой Диспетчер
  const [main, setMain] = useState<ProjectId>(dark ? "alex" : "disp")
  useEffect(() => setMain(dark ? "alex" : "disp"), [dark])

  // На телефоне после выбора работы поднимаем экран к её снимку
  const pick = (id: ProjectId) => {
    setMain(id)
    if (scene) return
    setTimeout(() => {
      const el = document.getElementById("work-main")
      const box = el?.closest("section")
      if (!el || !box) return
      const gap = el.getBoundingClientRect().top - box.getBoundingClientRect().top
      box.scrollTo({ top: box.scrollTop + gap - 16, behavior: "smooth" })
    }, 50)
  }

  const goTo = (i: number) => {
    const el = track.current
    if (!el) return
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" })
  }

  useEffect(() => {
    const el = track.current
    if (el && location.hash === "#uslugi") {
      el.scrollLeft = el.clientWidth
      setPage(1)
    }
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => setPage(Math.round(el.scrollLeft / el.clientWidth))
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea")) return
      if (e.key === "ArrowRight") goTo(Math.min(page + 1, pages.length - 1))
      if (e.key === "ArrowLeft") goTo(Math.max(page - 1, 0))
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("keydown", onKey)
    return () => {
      el.removeEventListener("scroll", onScroll)
      window.removeEventListener("keydown", onKey)
    }
  }, [page])

  const panel = "h-full w-full shrink-0 snap-start overflow-y-auto"
  const wrap = "mx-auto w-full max-w-[96rem] px-4 md:px-6 lg:px-10"

  return (
    <div
      className={cn("relative flex h-svh flex-col overflow-hidden bg-background text-foreground light:bg-muted/50", scene && "scene")}
      style={scene ? { zoom: scene.k, width: scene.w, height: scene.h } : undefined}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 size-[36rem] rounded-full bg-indigo-500/10 blur-3xl light:bg-indigo-500/20" />
        <div className="absolute top-1/4 -right-20 size-[40rem] rounded-full bg-violet-500/15 blur-3xl light:bg-sky-500/20" />
        <div className="absolute -bottom-48 left-1/3 size-[30rem] rounded-full bg-sky-500/10 blur-3xl light:bg-violet-500/20" />
        <DotPattern
          className={cn("text-muted-foreground/20", "[mask-image:radial-gradient(70%_60%_at_50%_40%,white,transparent)]")}
        />
      </div>

      <header className="relative">
        <div className={cn(wrap, "flex h-16 items-center justify-between gap-3")}>
          <div className="flex flex-1 items-center">
            <span className="text-xl font-semibold tracking-tight">imakeit</span>
          </div>
          <Tabs value={String(page)} onValueChange={(v) => goTo(Number(v))}>
            <TabsList>
              {pages.map((p, i) => (
                <TabsTrigger key={p} value={String(i)} className="px-3">
                  {p}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="hidden flex-1 items-center justify-end gap-5 sm:flex">
            <ThemeSwitch />
            <Button render={ext(TG)}>
              <SendIcon data-icon="inline-start" />
              Написать в Telegram
            </Button>
          </div>
        </div>
      </header>

      <div
        ref={track}
        className="relative flex flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden [scrollbar-width:none]"
      >
        <section className={panel} aria-label={pages[0]}>
          <div className={cn(wrap, "grid grid-cols-1 gap-10 py-6 lg:h-full lg:grid-cols-[5fr_7fr] lg:content-center lg:items-start lg:gap-14 lg:py-0 lg:pb-6")}>
            <div className="flex min-w-0 flex-col items-start gap-6 *:animate-in *:duration-700 *:fill-mode-both *:fade-in *:slide-in-from-bottom-3 *:nth-2:delay-75 *:nth-3:delay-150 *:nth-4:delay-200 *:nth-5:delay-300 motion-reduce:*:animate-none">
              <Badge variant="outline" className="h-7 gap-2 rounded-full bg-card/60 px-3 text-sm backdrop-blur-md">
                <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
                Демо бесплатно, оплата после
              </Badge>
              <h1 className="text-[2.5rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[4.25rem]">
                Делаю красивые сайты <AuroraText colors={AURORA}>по канонам</AuroraText>
              </h1>
              <p className="max-w-md text-lg text-balance text-muted-foreground lg:text-xl">
                Сайты продуктов, брендов и витрины, которые наполняются сами
              </p>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Button size="lg" className="h-11 px-5 text-base" render={ext(TG)}>
                  <SendIcon data-icon="inline-start" />
                  Написать в Telegram
                </Button>
                <Button variant="outline" size="lg" className="h-11 px-5 text-base" onClick={() => goTo(1)}>
                  Услуги и цены
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </div>
              <div className="mt-4 flex w-full flex-col gap-2.5 lg:max-w-md">
                <span className="px-2 text-sm text-muted-foreground">Работы</span>
                <Works main={main} onPick={pick} />
              </div>
            </div>
            <Stage key={main} id={main} />
          </div>
        </section>

        <section className={panel} aria-label={pages[1]}>
          <div className={cn(wrap, "flex flex-col gap-8 py-6 lg:h-full lg:justify-center lg:gap-10 lg:py-0 lg:pb-10")}>
            <h2 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance lg:text-6xl">
              Сначала сайт, <AuroraText colors={AURORA}>потом оплата</AuroraText>
            </h2>
            <Plans />
            <Steps />
            <Ask />
            <p className="text-xs text-muted-foreground">Исполнитель: {LEGAL}</p>
          </div>
        </section>
      </div>
    </div>
  )
}
