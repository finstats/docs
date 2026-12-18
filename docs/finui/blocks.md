# Blocks

The gallery's [blocks](https://finui.finstats.no/#/blocks) are the components put together, a card's worth of an app each.
Each is one block with switches, not a row of fixed variants:

- [**Calendar**](https://finui.finstats.no/#/block-calendar): one day, several or a range, and beside it what comes out,
  times, the week's plans, the pick in words.
- [**Chart**](https://finui.finstats.no/#/block-chart): bars, a line, an area, a donut, rings, a radar, a heatmap, a bar
  list or storage, with a legend, numbers over it, a sentence, an export.
- [**Form**](https://finui.finstats.no/#/block-form): a server address, a user name, names, an e-mail, a password, a
  two-step code, a service, people to invite, a file, notifications, a new key, and the button they call for.
- [**List**](https://finui.finstats.no/#/block-list): one set of rows, numbered or not, with pictures, a line under, values,
  progress, states, unread marks, roles, a timeline or filters.
- [**State**](https://finui.finstats.no/#/block-state): loading, empty, an error, done or a question, as it is, as a banner
  or in a dialog, with a way on and a way to dismiss it.
- [**Look**](https://finui.finstats.no/#/block-look): a preset part by part: colours, type, buttons, badges, focus and
  icons, keys, facts.
- [**Page**](https://finui.finstats.no/#/block-page): a table, settings or not found, with the app's menu, a page header and
  numbers over it.
- [**Watching**](https://finui.finstats.no/#/block-watching): now playing, a title's page, its seasons and episodes, and
  what plays next.
- [**Dashboard**](https://finui.finstats.no/#/block-dashboard): numbers with sparklines over a week of watch time, a year of
  plays, the top titles, when people watch, activity and downloads.
- [**Account**](https://finui.finstats.no/#/block-account): a setup wizard, settings with a slider, a stepper and choices, a
  notifications centre, a profile and a two-step code.
- [**Library**](https://finui.finstats.no/#/block-library): filters, a grid of titles, search results, a person's page and
  an import.
- [**Phone**](https://finui.finstats.no/#/block-phone): a phone's screen with the app's menu in any of its styles and a
  [jump bar](phone.md#a-jump-bar), the menu or the list open.

## Take one

A block is one file, a component whose props are its switches. On its page, **Code** shows that file as it stands, the CSS
of the classes it draws, and its HTML.

1. Have [FinUI in your project](using.md), with the alias `@/components/ui/*`.
2. Save the file, `calendar.tsx` say, and the CSS beside it.
3. Draw it: `<CalendarBlock range words />`.

What it shows is invented and stands at the top of the file. Put your own there, or make it a prop, and take out the parts
you have no use for: from here it is your component.

They are also the cards [FinUI create](create.md) draws a preset on, each in several of its ways.
