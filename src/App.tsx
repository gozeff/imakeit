import { useEffect, useRef, useState } from "react"
import {
  ArrowRightIcon,
  LayersIcon,
  Maximize2Icon,
  MoonIcon,
  MousePointerClickIcon,
  PencilRulerIcon,
  SendIcon,
  ShoppingBagIcon,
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
const AURORA_PRICE = ["#0ea5e9", "#06b6d4", "#10b981", "#0ea5e9"]
const tones = {
  sky: { chip: "bg-sky-500/15 text-sky-600 ring-sky-500/30 dark:text-sky-300", wash: "from-sky-500/20", line: "via-sky-400/80", badge: "bg-sky-500 text-white" },
  cyan: { chip: "bg-cyan-500/15 text-cyan-600 ring-cyan-500/30 dark:text-cyan-300", wash: "from-cyan-500/20", line: "via-cyan-400/80", badge: "bg-cyan-500 text-white" },
  teal: { chip: "bg-teal-500/15 text-teal-600 ring-teal-500/30 dark:text-teal-300", wash: "from-teal-500/20", line: "via-teal-400/80", badge: "bg-teal-500 text-white" },
  emerald: { chip: "bg-emerald-500/15 text-emerald-600 ring-emerald-500/30 dark:text-emerald-300", wash: "from-emerald-500/20", line: "via-emerald-400/80", badge: "bg-emerald-500 text-white" },
  green: { chip: "bg-green-500/15 text-green-600 ring-green-500/30 dark:text-green-300", wash: "from-green-500/20", line: "via-green-400/80", badge: "bg-green-500 text-white" },
} as const

type ProjectId = "disp" | "alex" | "lapki"

const projects: Record<
  ProjectId,
  { tab: string; name: string; url: string; href: string; img: string; phone: string; bar: "light" | "dark"; tags: [string, string, string][] }
> = {
  disp: {
    tab: "Диспетчер",
    name: "Голосовой диспетчер",
    url: "restdisp.ru",
    href: "https://restdisp.ru",
    phone: "img/disp-phone.jpg",
    bar: "light",
    img: "img/rd-home.jpg",
    tags: [
      ["Расчёт экономии", "https://restdisp.ru/#calc", "img/rd-calc.jpg"],
      ["Веб-панель со звонком", "https://restdisp.ru/#panel", "img/rd-panel.jpg"],
      ["Мини-игры: бронь и баллы", "https://restdisp.ru/#more", "img/rd-more.jpg"],
    ],
  },
  alex: {
    tab: "Алекс Авто",
    name: "Алекс Авто",
    url: "alex-cars.ru",
    href: "https://alex-cars.ru",
    phone: "img/alex-phone.jpg",
    bar: "dark",
    img: "img/alex-desk.jpg",
    tags: [
      ["Каталог из Telegram-канала", "https://alex-cars.ru/#/catalog", "img/al-catalog.jpg"],
      ["Подбор по цене", "https://alex-cars.ru/", "img/alex-desk.jpg"],
      ["Заявки в Telegram и Excel", "https://alex-cars.ru/#/#contacts", "img/al-contacts.jpg"],
    ],
  },
  lapki: {
    tab: "Ярки Лапки",
    name: "Ярки Лапки",
    url: "yarkilapki.ru",
    href: "https://yarkilapki.ru",
    phone: "img/yl-phone.jpg",
    bar: "light",
    img: "img/yl-desk.jpg",
    tags: [
      ["SEO-продвижение", "https://yarkilapki.ru/polotence-s-kapyushonom", "img/yl-landing.jpg"],
      ["Отдельный оптовый раздел", "https://opt.yarkilapki.ru/mochalki-optom", "img/yl-opt.jpg"],
      ["Кнопки Ozon и Wildberries", "https://yarkilapki.ru/", "img/yl-desk.jpg"],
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

type Shot = { href: string; img: string }

function Stage({ id, onOpen }: { id: ProjectId; onOpen: (shot?: Shot) => void }) {
  const p = projects[id]
  const dot = "size-2.5 rounded-full bg-muted-foreground/30"
  return (
    <div className="flex animate-in flex-col gap-4 duration-500 fade-in">
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-indigo-500/25 via-violet-500/20 to-sky-500/25 blur-3xl"
        />
        <div className="relative hidden flex-col overflow-hidden rounded-xl border bg-card shadow-2xl sm:flex">
          <div className="grid h-11 shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b px-4">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className={dot} />
              <span className={dot} />
              <span className={dot} />
            </span>
            <span className="w-64 rounded-md bg-muted py-0.5 text-center text-xs text-muted-foreground">{p.url}</span>
          </div>
          <button
            type="button"
            onClick={() => onOpen()}
            aria-label={`Открыть сайт ${p.url}`}
            className={cn("relative aspect-[16/10] w-full overflow-hidden", p.bar === "dark" ? "bg-neutral-950" : "bg-white")}
          >
            <img src={p.img} alt={`Сайт ${p.url}`} className="absolute inset-0 size-full object-cover object-top" />
          </button>
          <BorderBeam size={260} duration={12} />
        </div>
        <PhonePreview
          name={p.name}
          href={p.href}
          poster={p.phone}
          bar={p.bar}
          trigger={
            <div className="relative mx-auto w-56 cursor-zoom-in sm:hidden" aria-label={`Полистать ${p.name} на телефоне`}>
              <PhoneFrame bar={p.bar}>
                <img src={p.phone} alt="" className="absolute inset-0 size-full object-cover object-top" />
              </PhoneFrame>
            </div>
          }
        />
      </div>
      <ul className="flex flex-wrap justify-center gap-2 sm:justify-start" aria-label={`Что есть на сайте ${p.url}`}>
        {p.tags.map(([t, href, img]) => (
          <li key={t}>
            <Badge
              variant="outline"
              className="group/tag h-8 gap-1.5 bg-card/60 px-3 text-sm backdrop-blur-md transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              render={<button type="button" onClick={() => onOpen({ href, img })} />}
            >
              {/* под курсором название сменяется словом «Посмотреть», ширина метки та же */}
              <span className="grid">
                <span className="col-start-1 row-start-1 transition-opacity group-hover/tag:opacity-0">{t}</span>
                <span aria-hidden="true" className="col-start-1 row-start-1 text-center opacity-0 transition-opacity group-hover/tag:opacity-100">
                  Посмотреть
                </span>
              </span>
              <ArrowRightIcon data-icon="inline-end" />
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- Экран 2: услуги и цены ---------- */

const plans = [
  {
    t: "Визитка", price: "от 25 000", d: "Одна страница с контактами", ex: null,
    icon: PencilRulerIcon, tone: "sky",
    b: ["Кнопки звонка и Telegram", "Форма заявки на странице", "Светлая и тёмная тема"],
    more: ["Одна красивая страница о вас и вашем деле", "Кнопки Telegram и телефона", "Форма заявки - заявки приходят в Telegram", "Версия для телефона", "Светлая и тёмная тема", "Свой домен с https, хостинг бесплатно"],
    need: ["Рассказ о деле: что делаете и для кого", "Логотип и фото, если есть", "Домен - поможем выбрать и подключить"],
  },
  {
    t: "Сайт продукта", price: "от 60 000", d: "Экраны листаются, как презентация", ex: ["restdisp.ru", "https://restdisp.ru", "img/rd-home.jpg"],
    icon: LayersIcon, tone: "cyan",
    b: ["Экраны с вкладками", "Расчёт по цифрам клиента", "Примеры, сравнение, тарифы"],
    more: ["Несколько экранов, каждый со своей мыслью", "Вкладки сверху, «Назад» и «Дальше» снизу", "Расчёт выгоды прямо на странице - по цифрам клиента", "Примеры, сравнение, тарифы", "Отдельная вёрстка для телефона", "Заявки в Telegram, свой домен с https"],
    need: ["Рассказ о продукте и кому он нужен", "Цифры для расчёта и тарифы", "Домен - поможем выбрать и подключить"],
  },
  {
    t: "Витрина из канала", price: "от 40 000", d: "Пост в канале сам становится карточкой", ex: ["alex-cars.ru", "https://alex-cars.ru", "img/alex-desk.jpg"],
    icon: SendIcon, tone: "teal",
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
  {
    t: "Сайт бренда", price: "от 80 000", d: "Товары, рассказ о\u00a0бренде и\u00a0оптовый раздел", ex: ["yarkilapki.ru", "https://yarkilapki.ru", "img/yl-desk.jpg"],
    icon: ShoppingBagIcon, tone: "green",
    b: ["Своя страница у каждого товара", "Страницы под запросы в поиске", "Оптовый раздел с расчётом партии"],
    more: ["Своя страница у каждого товара", "Страницы под запросы в поиске", "Оптовый раздел с расчётом партии", "Кнопки Ozon и Wildberries", "Страницы о производстве и компании", "Версия для телефона, свой домен с https"],
    need: ["Фото и описания товаров", "Рассказ о бренде и производстве", "Домен - поможем выбрать и подключить"],
  },
] as const

function Plans() {
  return (
    <div className="@container">
      <div className="grid gap-4 sm:grid-cols-2 @4xl:grid-cols-3 @[72rem]:grid-cols-5 lg:gap-5">
        {plans.map((p) => {
          const t = tones[p.tone]
          return (
            <PlanDialog
              key={p.t}
              plan={p}
              tone={t}
              icon={p.icon}
              trigger={
                <Card className="relative cursor-pointer gap-5 overflow-hidden bg-card/85 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <span aria-hidden="true" className={cn("pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b to-transparent", t.wash)} />
                  <span aria-hidden="true" className={cn("pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent to-transparent", t.line)} />
                  <CardHeader className="relative flex-1 content-start gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className={cn("flex size-11 items-center justify-center rounded-xl", t.badge)}>
                        <p.icon className="size-5" aria-hidden="true" />
                      </span>
                      {p.ex && <Badge variant="outline">{"Как " + p.ex[0]}</Badge>}
                    </div>
                    <CardTitle className="text-xl">{p.t}</CardTitle>
                    <CardDescription className="text-sm text-balance">{p.d}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="flex items-baseline gap-1.5 tabular-nums">
                      <span className="text-sm text-muted-foreground">от</span>
                      <span className="text-4xl font-semibold tracking-tight">{p.price.replace(/^от\s/, "")} ₽</span>
                    </p>
                  </CardContent>
                  <CardFooter className="justify-between text-sm font-medium">
                    Подробнее и заявка
                    <ArrowRightIcon
                      className="size-4 text-muted-foreground transition-transform group-hover/card:translate-x-1"
                      aria-hidden="true"
                    />
                  </CardFooter>
                </Card>
              }
            />
          )
        })}
      </div>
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
          <span className="font-medium">{s}</span>
          {i < steps.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-border lg:block" />}
        </li>
      ))}
    </ol>
  )
}

function Ask() {
  return (
    <form
      className="relative flex flex-col gap-3 overflow-hidden rounded-xl border bg-card/85 p-4 backdrop-blur-md lg:flex-row lg:items-center lg:gap-4 lg:p-5"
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
      <BorderBeam size={220} duration={10} colorFrom="#0ea5e9" colorTo="#10b981" />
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
  // Работы листаются сами, пока посетитель их не тронул
  const [auto, setAuto] = useState(true)
  // Что открыто: окно с сайтом на компьютере, телефон на телефоне; shot - страница, если нажали на метку
  const [live, setLive] = useState<"desk" | "phone" | null>(null)
  const [shot, setShot] = useState<Shot>()
  const open = (s?: Shot) => {
    setShot(s)
    setLive(scene || window.matchMedia("(width >= 40rem)").matches ? "desk" : "phone")
  }
  const work = projects[main]
  const next = () => setMain((m) => order[(order.indexOf(m) + 1) % order.length])

  const goTo = (i: number) => {
    const el = track.current
    if (!el) return
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" })
  }

  useEffect(() => {
    order.forEach((id) => {
      new Image().src = projects[id].img
    })
  }, [])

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
  const wrap = "mx-auto w-full max-w-[100rem] px-4 md:px-6 lg:px-16"

  return (
    <div
      className={cn("relative flex h-svh flex-col overflow-hidden bg-background text-foreground light:bg-muted/50", scene && "scene")}
      style={scene ? { zoom: scene.k, width: scene.w, height: scene.h } : undefined}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className={cn("absolute -top-40 -left-40 size-[36rem] rounded-full blur-3xl transition-colors duration-700", page ? "bg-sky-500/10 light:bg-sky-500/20" : "bg-indigo-500/10 light:bg-indigo-500/20")} />
        <div className={cn("absolute top-1/4 -right-20 size-[40rem] rounded-full blur-3xl transition-colors duration-700", page ? "bg-teal-500/15 light:bg-teal-500/20" : "bg-violet-500/15 light:bg-sky-500/20")} />
        <div className={cn("absolute -bottom-48 left-1/3 size-[30rem] rounded-full blur-3xl transition-colors duration-700", page ? "bg-emerald-500/10 light:bg-emerald-500/20" : "bg-sky-500/10 light:bg-violet-500/20")} />
        <DotPattern
          className={cn("text-muted-foreground/20", "[mask-image:radial-gradient(70%_60%_at_50%_40%,white,transparent)]")}
        />
      </div>

      <header className="relative">
        <div className={cn(wrap, "flex h-16 items-center justify-between gap-3")}>
          <div className="flex items-center gap-8">
            <span className="text-xl font-semibold tracking-tight">imakeit</span>
            <Tabs value={String(page)} onValueChange={(v) => goTo(Number(v))}>
              <TabsList variant="line" className="gap-4">
                {pages.map((p, i) => (
                  <TabsTrigger key={p} value={String(i)}>
                    {p}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
          <div className="hidden items-center gap-5 sm:flex">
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
          <div className={cn(wrap, "grid grid-cols-1 gap-10 py-6 lg:h-full lg:grid-cols-[minmax(29rem,1fr)_minmax(0,58rem)] lg:content-center lg:items-center lg:gap-6 lg:py-0")}>
            <div className="flex min-w-0 flex-col items-start gap-6 *:animate-in *:duration-700 *:fill-mode-both *:fade-in *:slide-in-from-bottom-3 *:nth-2:delay-75 *:nth-3:delay-150 *:nth-4:delay-200 motion-reduce:*:animate-none">
              <Badge
                variant="outline"
                className="h-8 gap-2 rounded-full bg-card/60 px-3 text-sm backdrop-blur-md transition-colors hover:bg-accent"
                render={<button type="button" onClick={() => goTo(1)} />}
              >
                <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
                Демо бесплатно, оплата после
                <ArrowRightIcon data-icon="inline-end" />
              </Badge>
              <h1 className="text-[2.5rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.125rem]">
                Делаю красивые сайты <AuroraText colors={AURORA}>по канонам</AuroraText>
              </h1>
              <p className="max-w-md text-lg text-balance text-muted-foreground lg:text-xl">
                Сайты продуктов, брендов и{"\u00A0"}витрины, которые наполняются сами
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
            </div>
            <div
              className="works @container flex min-w-0 flex-col gap-4"
              onPointerDownCapture={() => setAuto(false)}
              onKeyDownCapture={() => setAuto(false)}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Tabs value={main} onValueChange={(v) => setMain(v as ProjectId)} className="w-full sm:w-auto">
                  <TabsList className="w-full p-1 group-data-horizontal/tabs:h-10 sm:w-fit">
                    {order.map((id) => (
                      <TabsTrigger key={id} value={id} className="overflow-hidden px-4">
                        {projects[id].tab}
                        {auto && id === main && (
                          <span aria-hidden="true" className="work-timer absolute inset-x-0 bottom-0 h-0.5 bg-foreground/50" onAnimationEnd={next} />
                        )}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
                <Button variant="outline" size="lg" className="hidden h-10 px-4 sm:inline-flex @max-[30rem]:hidden" onClick={() => open()}>
                  <Maximize2Icon data-icon="inline-start" />
                  Открыть сайт
                </Button>
              </div>
              <p className="flex items-center gap-2 text-sm text-muted-foreground sm:hidden">
                <MousePointerClickIcon className="size-4" aria-hidden="true" />
                Сайт и телефон живые - нажмите и листайте
              </p>
              <Stage key={main} id={main} onOpen={open} />
              <SitePreview
                open={live === "desk"}
                onOpenChange={(o) => setLive(o ? "desk" : null)}
                name={work.name}
                url={work.url}
                href={shot?.href ?? work.href}
                poster={shot?.img ?? work.img}
              />
              <PhonePreview
                open={live === "phone"}
                onOpenChange={(o) => setLive(o ? "phone" : null)}
                name={work.name}
                href={shot?.href ?? work.href}
                poster={work.phone}
                bar={work.bar}
              />
            </div>
          </div>
        </section>

        <section className={panel} aria-label={pages[1]}>
          <div className={cn(wrap, "flex flex-col gap-8 py-6 lg:min-h-full lg:justify-center lg:gap-10 lg:py-0 lg:pb-10")}>
            <h2 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance lg:text-6xl">
              Сначала сайт, <AuroraText colors={AURORA_PRICE}>потом оплата</AuroraText>
            </h2>
            <Steps />
            <Plans />
            <Ask />
            <p className="text-xs text-muted-foreground">Исполнитель: {LEGAL}</p>
          </div>
        </section>
      </div>
    </div>
  )
}
