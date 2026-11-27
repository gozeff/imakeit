import { useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  LayersIcon,
  MoonIcon,
  PencilRulerIcon,
  PhoneCallIcon,
  RocketIcon,
  SearchIcon,
  SendIcon,
  ShoppingBagIcon,
  SmartphoneIcon,
  SparklesIcon,
  StoreIcon,
  SunIcon,
  CarIcon,
  WalletIcon,
} from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AuroraText } from "@/components/ui/aurora-text"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { Switch } from "@/components/ui/switch"
import { LEGAL, PhoneFrame, PhonePreview, PlanDialog, SitePreview } from "@/components/previews"
import { cn } from "@/lib/utils"

const TG = "https://t.me/BarniSolo"
const tone = {
  chip: "bg-primary/10 text-primary ring-primary/20",
  wash: "from-primary/10",
  line: "via-primary/60",
  badge: "bg-primary text-primary-foreground",
}
const AURORA = ["#a5b4fc", "#c4b5fd", "#7dd3fc", "#a5b4fc"]

type ProjectId = "disp" | "alex" | "lapki"

const projects: Record<
  ProjectId,
  {
    name: string
    kind: string
    url: string
    href: string
    icon: typeof LayersIcon
    phone: string
    bar: "light" | "dark"
    links: [string, string, string][]
  }
> = {
  disp: {
    name: "Голосовой диспетчер",
    kind: "Приём заказов по телефону для доставки суши",
    url: "restdisp.ru",
    href: "https://restdisp.ru",
    icon: PhoneCallIcon,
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
    kind: "Витрина автомобилей из Telegram-канала",
    url: "alex-cars.ru",
    href: "https://alex-cars.ru",
    icon: CarIcon,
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
    kind: "Сайт бренда детских полотенец",
    url: "yarkilapki.ru",
    href: "https://yarkilapki.ru",
    icon: ShoppingBagIcon,
    phone: "img/yl-phone.jpg",
    bar: "light",
    links: [
      ["Главная", "https://yarkilapki.ru/", "img/yl-desk.jpg"],
      ["Зверята", "https://yarkilapki.ru/zveryata/", "img/yl-zveryata.jpg"],
      ["Производство", "https://yarkilapki.ru/proizvodstvo/", "img/yl-proizvodstvo.jpg"],
      ["Материалы и качество", "https://yarkilapki.ru/kachestvo/", "img/yl-kachestvo.jpg"],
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

function Logo() {
  return (
    <span className="text-2xl leading-none font-semibold tracking-tight">
      imake<span className="text-muted-foreground">it</span>
    </span>
  )
}

function Shot({ url, src, dark }: { url: string; src: string; dark?: boolean }) {
  return (
    <div className="group/shot flex min-h-48 flex-1 flex-col overflow-hidden rounded-lg border bg-muted">
      <div className="flex h-7 shrink-0 items-center gap-1.5 border-b bg-card px-3">
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="mx-auto rounded bg-muted px-6 text-[11px] text-muted-foreground">{url}</span>
      </div>
      <div className={cn("relative flex-1 overflow-hidden", dark ? "bg-neutral-950" : "bg-white")}>
        <img
          src={src}
          alt={url}
          className="absolute inset-x-0 top-0 h-auto w-full origin-top transition-transform duration-700 ease-out group-hover/shot:scale-[1.03]"
        />
      </div>
    </div>
  )
}

/* ---------- Экран 1: работы ---------- */

function Picker({ main, onPick }: { main: ProjectId; onPick: (id: ProjectId) => void }) {
  return (
    <div role="radiogroup" aria-label="Работы" className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-4">
      {order.map((id) => {
        const q = projects[id]
        const on = id === main
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onPick(id)}
            className={cn(
              "group/pick flex w-full min-w-0 items-center gap-3.5 rounded-xl bg-card p-2.5 pr-4 text-left text-card-foreground shadow-sm ring-1 ring-foreground/10 transition-all outline-none hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring",
              on && "shadow-lg ring-2 ring-primary"
            )}
          >
            <span className={cn("relative aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-md border sm:w-28", q.bar === "dark" ? "bg-neutral-950" : "bg-white")}>
              <img src={q.links[0][2]} alt="" className="absolute inset-x-0 top-0 h-auto w-full" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-base leading-tight font-semibold">{q.name}</span>
              <span className="truncate text-sm text-muted-foreground">{q.url}</span>
            </span>
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full transition-colors",
                on ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground group-hover/pick:bg-primary/10 group-hover/pick:text-primary"
              )}
            >
              {on ? <CheckIcon className="size-4" aria-hidden="true" /> : <ArrowRightIcon className="size-4" aria-hidden="true" />}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function Screen({ id, sec, onSec }: { id: ProjectId; sec: number; onSec: (i: number) => void }) {
  const p = projects[id]
  const [, href, img] = p.links[sec]
  return (
    <Card id="work-main" className="lg:min-h-0">
      <CardHeader className="max-sm:grid-cols-1!">
        <CardDescription>{p.kind}</CardDescription>
        <CardTitle className="text-xl">{p.name}</CardTitle>
        <CardAction className="hidden sm:block">
          <Button render={ext(p.href)}>
            Открыть сайт
            <ArrowUpRightIcon data-icon="inline-end" />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3 lg:min-h-0">
        <SitePreview
          name={p.name}
          url={p.url}
          href={href}
          poster={img}
          trigger={
            <div className="flex flex-1 cursor-zoom-in flex-col lg:min-h-0" aria-label={`Увеличить ${p.name}`}>
              <Shot url={p.url} src={img} dark={p.bar === "dark"} />
            </div>
          }
        />
        <Button size="lg" className="sm:hidden" render={ext(p.href)}>
          Открыть сайт
          <ArrowUpRightIcon data-icon="inline-end" />
        </Button>
      </CardContent>
      <CardFooter className={cn("gap-1.5", p.links.length > 5 ? "grid grid-cols-2 sm:grid-cols-4" : "flex-wrap")}>
        {p.links.map(([label], i) => (
          <Button
            key={label}
            variant={i === sec ? "default" : "outline"}
            size="sm"
            className="rounded-full px-3 sm:h-8"
            aria-pressed={i === sec}
            onClick={() => onSec(i)}
          >
            {label}
          </Button>
        ))}
      </CardFooter>
    </Card>
  )
}

function Phone({ id }: { id: ProjectId }) {
  const p = projects[id]
  return (
    <Card className="group/phone gap-3 pb-0 lg:min-h-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <SmartphoneIcon className="size-4 text-muted-foreground" aria-hidden="true" />
          На телефоне
        </CardTitle>
      </CardHeader>
      <PhonePreview
        name={p.name}
        href={p.href}
        poster={p.phone}
        bar={p.bar}
        trigger={
          <div
            className="relative h-[22rem] cursor-zoom-in overflow-hidden bg-muted lg:h-auto lg:min-h-0 lg:flex-1"
            aria-label={`Полистать ${p.name} на телефоне`}
          >
            <PhoneFrame
              bar={p.bar}
              className="absolute top-5 left-1/2 origin-top -translate-x-1/2 transition-[translate,scale] duration-500 ease-out group-hover/phone:-translate-y-3 group-hover/phone:scale-[1.04] motion-reduce:transition-none"
              style={{ width: "13.5rem" }}
            >
              <img src={p.phone} alt="" className="absolute inset-0 size-full object-cover object-top" />
            </PhoneFrame>
          </div>
        }
      />
    </Card>
  )
}

/* ---------- Экран 2: услуги и цены ---------- */

const plans = [
  {
    t: "Визитка", price: "от 15 000", d: "Одна страница: кто вы, что делаете, как связаться.", ex: null,
    icon: PencilRulerIcon,
    b: ["Кнопки звонка и Telegram", "Форма заявки на странице", "Светлая и тёмная тема"],
    more: ["Одна красивая страница о вас и вашем деле", "Кнопки Telegram и телефона", "Форма заявки - заявки приходят в Telegram", "Версия для телефона", "Светлая и тёмная тема", "Свой домен с https, хостинг бесплатно"],
    need: ["Рассказ о деле: что делаете и для кого", "Логотип и фото, если есть", "Домен - поможем выбрать и подключить"],
  },
  {
    t: "Сайт продукта", price: "от 60 000", d: "Экраны листаются, как презентация.", ex: ["restdisp.ru", "https://restdisp.ru", "img/rd-home.jpg"],
    icon: LayersIcon,
    b: ["Экраны с вкладками", "Расчёт по цифрам клиента", "Примеры, сравнение, тарифы"],
    more: ["Несколько экранов, каждый со своей мыслью", "Вкладки сверху, «Назад» и «Дальше» снизу", "Расчёт выгоды прямо на странице - по цифрам клиента", "Примеры, сравнение, тарифы", "Отдельная вёрстка для телефона", "Заявки в Telegram, свой домен с https"],
    need: ["Рассказ о продукте и кому он нужен", "Цифры для расчёта и тарифы", "Домен - поможем выбрать и подключить"],
  },
  {
    t: "Витрина из канала", price: "от 40 000", d: "Пост в Telegram-канале сам становится карточкой на сайте.", ex: ["alex-cars.ru", "https://alex-cars.ru", "img/alex-desk.jpg"],
    icon: SendIcon,
    b: ["Каталог из постов канала", "Новый пост на сайте за минуты", "Подбор по цене и параметрам"],
    more: ["Каталог собирается из постов канала сам", "Новый пост на сайте через пару минут", "Подбор по цене и параметрам", "Заявки с сайта сразу в Telegram", "Все заявки в Excel одной кнопкой", "Версия для телефона, свой домен с https"],
    need: ["Ссылка на открытый Telegram-канал", "Добавить нашего бота в канал администратором", "Домен - поможем выбрать и подключить"],
  },
  {
    t: "Витрина из Авито", price: "от 50 000", d: "Объявления с Авито сами появляются на сайте.", ex: null,
    icon: StoreIcon,
    b: ["Объявления переносятся сами", "Сообщения с Авито - в Telegram", "Заявки в Excel одной кнопкой"],
    more: ["Ваши объявления с Авито сами появляются на сайте", "Сообщения покупателей с Авито приходят в Telegram", "Заявки с сайта - туда же", "Все заявки в Excel одной кнопкой", "Версия для телефона, свой домен с https"],
    need: ["Кабинет Авито и ключи доступа из раздела «Для профессионалов»", "Домен - поможем выбрать и подключить"],
  },
] as const

function Plans() {
  return (
    <>
      {plans.map((p) => (
        <PlanDialog
          key={p.t}
          plan={p}
          tone={tone}
          icon={p.icon}
          trigger={
            <Card className="relative cursor-pointer gap-4 overflow-visible transition-shadow hover:shadow-lg hover:ring-primary/40">
              {p.ex && (
                <Badge className="absolute -top-2.5 right-4 z-10 rounded-full">
                  {"Как " + p.ex[0]}
                </Badge>
              )}
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg ring-1", tone.chip)}>
                    <p.icon className="size-4.5" aria-hidden="true" />
                  </span>
                  <CardTitle className="text-lg">{p.t}</CardTitle>
                </div>
                <CardDescription className="md:min-h-10">{p.d}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4">
                <p className="flex items-baseline gap-1.5 tabular-nums">
                  <span className="text-sm text-muted-foreground">от</span>
                  <span className="text-4xl font-semibold tracking-tight">{p.price.replace(/^от\s/, "")} ₽</span>
                </p>
              </CardContent>
              <CardFooter className="justify-between text-sm font-medium">
                Подробнее и заявка
                <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover/card:translate-x-1">
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </span>
              </CardFooter>
            </Card>
          }
        />
      ))}
    </>
  )
}

function How() {
  const steps = [
    { icon: SearchIcon, t: "Смотрю, что у вас есть" },
    { icon: SparklesIcon, t: "Готовлю демо бесплатно" },
    { icon: WalletIcon, t: "Правки и оплата" },
    { icon: RocketIcon, t: "Запуск" },
  ]
  return (
    <Card className="md:col-span-2 lg:col-span-4">
      <CardContent className="grid gap-5 lg:grid-cols-[12rem_1fr] lg:gap-8">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground">Как работаю</span>
          <h2 className="text-xl leading-tight font-semibold tracking-tight text-balance">Сначала сайт, потом оплата</h2>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((s, i) => (
            <li key={s.t} className="flex items-center gap-3.5">
              <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <s.icon className="size-5" aria-hidden="true" />
                <span className="absolute -right-1 -bottom-1 flex size-4.5 items-center justify-center rounded-full bg-primary text-[0.625rem] font-bold text-primary-foreground tabular-nums">
                  {i + 1}
                </span>
              </span>
              <span className="text-[0.9375rem] leading-snug font-semibold text-balance">{s.t}</span>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}

function Ask() {
  return (
    <form
      className="flex flex-col gap-2 lg:flex-row"
      onSubmit={(e) => {
        e.preventDefault()
        const link = new FormData(e.currentTarget).get("channel")?.toString().trim()
        const text = link ? `Здравствуйте! Хочу сайт. Вот что у меня есть: ${link}` : "Здравствуйте! Хочу сайт."
        window.open(`${TG}?text=${encodeURIComponent(text)}`, "_blank")
      }}
    >
      <label htmlFor="channel" className="sr-only">
        Расскажите, какой сайт нужен
      </label>
      <InputGroup className="h-14 flex-1 bg-muted">
        <InputGroupInput
          id="channel"
          name="channel"
          className="px-4 text-base"
          placeholder="Ссылка на канал, Авито или сайт - пришлю демо бесплатно"
        />
      </InputGroup>
      <Button type="submit" size="lg" className="h-14 px-8 text-base">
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
  const [main, setMain] = useState<ProjectId>("disp")
  const [sec, setSec] = useState(0)

  useEffect(() => {
    projects[main].links.forEach(([, , src]) => {
      new Image().src = src
    })
  }, [main])

  // на телефоне после выбора работы поднимаем экран к её снимку
  const reveal = () => {
    const el = document.getElementById("work-main")
    const box = el?.closest("section")
    if (scene || !el || !box) return
    const gap = el.getBoundingClientRect().top - box.getBoundingClientRect().top
    box.scrollTo({ top: box.scrollTop + gap - 16, behavior: "smooth" })
  }
  const pick = (id: ProjectId) => {
    if (id === main) return
    const apply = () => {
      setMain(id)
      setSec(0)
    }
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
    if (doc.startViewTransition) doc.startViewTransition(() => flushSync(apply))
    else apply()
    setTimeout(reveal, 50)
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

  const panel = "flex h-full w-full shrink-0 snap-start flex-col overflow-y-auto"
  const wrap = "mx-auto w-full max-w-7xl px-4 md:px-6"

  return (
    <div
      className={cn("relative flex h-svh flex-col overflow-hidden bg-background text-foreground", scene && "scene")}
      style={scene ? { zoom: scene.k, width: scene.w, height: scene.h } : undefined}
    >
      <header className="band relative">
        <div className={cn(wrap, "flex h-16 items-center justify-between gap-4")}>
          <div className="flex flex-1 items-center gap-3 sm:gap-8">
            <Logo />
            <nav className="flex items-center gap-0.5 sm:gap-1">
              {pages.map((p, i) => (
                <Button
                  key={p}
                  variant={i === page ? "secondary" : "ghost"}
                  className="h-9 px-2.5 text-sm sm:px-3.5 sm:text-[0.9375rem]"
                  aria-current={i === page ? "page" : undefined}
                  onClick={() => goTo(i)}
                >
                  {p}
                </Button>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-5">
            <div className="hidden md:flex">
              <ThemeSwitch />
            </div>
            <Button className="h-9 px-2.5 sm:px-4" aria-label="Написать в Telegram" render={ext(TG)}>
              <SendIcon data-icon="inline-start" />
              <span className="hidden sm:inline">Написать в Telegram</span>
            </Button>
          </div>
        </div>
      </header>

      <div
        ref={track}
        className="relative flex flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden [scrollbar-width:none]"
      >
        <section className={panel} aria-label={pages[0]}>
          <div className="band band-glow">
            <div className={cn(wrap, "flex flex-col gap-2 pt-5 pb-16")}>
              <h1 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                Делаю красивые сайты <AuroraText colors={AURORA}>по канонам</AuroraText>
              </h1>
              <p className="text-base text-balance text-muted-foreground md:text-lg">
                Сайты продуктов, брендов и витрины, которые наполняются сами
              </p>
            </div>
          </div>
          <div className={cn(wrap, "-mt-11 flex flex-1 flex-col gap-4 pb-5 lg:min-h-0")}>
            <Picker main={main} onPick={pick} />
            <div
              className="grid gap-4 lg:min-h-0 lg:flex-1 lg:grid-cols-[1fr_17rem]"
              style={{ viewTransitionName: "work" }}
            >
              <Screen id={main} sec={sec} onSec={setSec} />
              <Phone id={main} />
            </div>
          </div>
        </section>

        <section className={panel} aria-label={pages[1]}>
          <div className="band band-glow">
            <div className={cn(wrap, "flex flex-col gap-5 pt-5 pb-7")}>
              <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Услуги и цены</h2>
              </div>
              <Ask />
            </div>
          </div>
          <div className={cn(wrap, "flex flex-1 flex-col justify-center py-6")}>
            <div className="grid gap-x-4 gap-y-7 md:grid-cols-2 lg:grid-cols-4">
              <Plans />
              <How />
            </div>
            <p className="mt-6 text-center text-xs text-muted-foreground lg:hidden">Исполнитель: {LEGAL}</p>
          </div>
        </section>
      </div>

      <footer className="relative border-t bg-card">
        <div className={cn(wrap, "relative flex h-14 items-center justify-center")}>
          {page === pages.length - 1 && (
            <p className="absolute left-6 hidden max-w-[calc(50%-7rem)] text-xs text-muted-foreground lg:block">
              Исполнитель: {LEGAL}
            </p>
          )}
          {page < pages.length - 1 ? (
            <Button size="lg" className="w-40" onClick={() => goTo(page + 1)}>
              Дальше
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          ) : (
            <Button size="lg" className="w-40" onClick={() => goTo(page - 1)}>
              <ArrowLeftIcon data-icon="inline-start" />
              Назад
            </Button>
          )}
        </div>
      </footer>
    </div>
  )
}
