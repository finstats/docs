---
title: Components
description: Every component of FinUI, each with an example to copy.
---

<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->

# Components

76 of them, each with an example to copy, its props and its keys. They are all [live in the gallery](https://finui.finstats.no/#/components), where every one can be switched about in light, in dark and at a phone’s width.

## Primitives

The controls and marks everything else is made of.

<div class="fs-index" markdown>

- [Animated icon](animated-icon.md)
  An icon that moves: drawn in, doing what it is about (refresh turns, download drops into its tray, a heart beats) and drawn out again.
- [Avatar](avatar.md)
  Shows who: a person’s picture in a circle, or their initials.
- [Avatar group](avatar-group.md)
  Shows several people as a row of overlapping faces, as many as fit and how many more.
- [Badge](badge.md)
  A small label that says something about what it sits beside: a state, a count, how something went.
- [Button](button.md)
  A control that does something when pressed, or a link that looks like one.
- [Card](card.md)
  A surface for one thing: a heading, an optional line under it, actions on the right, and a body.
- [Chip](chip.md)
  One value in a small rounded frame: a genre, a filter in force, an option that is on or off.
- [Choice](choice.md)
  Asks for one thing on or off, several of a list, or one of a list, each with its words beside it.
- [Combobox](combobox.md)
  Chooses one or several things from a list too long to show all at once.
- [Copy](copy.md)
  Copies a value (an address, a key, a path) and says that it did.
- [Empty](empty.md)
  Says that there is nothing here, why, and what to do about it if anything.
- [Error](error.md)
  Says a view could not load, gives the reason, and offers to try again.
- [Facts](facts.md)
  Lists label and value pairs about one thing, in a grid that wraps.
- [Field](field.md)
  A labelled place to type, with help beneath it and an error that says what was wrong.
- [Icon](icon.md)
  Draws one of FinUI’s icons, inline, in the colour of the text around it.
- [Kbd](kbd.md)
  Writes a keyboard shortcut as the keys to press.
- [Meter](meter.md)
  Shows how far along something is, or how full, as a bar.
- [Number stepper](number-stepper.md)
  Takes an exact number, typed or stepped down and up, kept inside its ends.
- [Otp](otp.md)
  Takes a one-time code in a row of boxes, a character each, and hands it over when the last fills.
- [Pagination](pagination.md)
  Says which part of a long list is shown, and moves to the part before or after.
- [Poster](poster.md)
  Shows a title’s picture, or its initials when it has none.
- [Progress](progress.md)
  Shows how far along something happening now is, and the time left once there is a rate to tell it from.
- [Segmented](segmented.md)
  Picks one of a few choices that exclude each other, with all of them in view.
- [Skeleton](skeleton.md)
  Holds the place of what is loading, in its shape, so the page does not jump when it arrives.
- [Slider](slider.md)
  Picks a number along a track, or a stretch of it between two thumbs, by dragging, pressing or the keys.
- [Spinner](spinner.md)
  Shows that something is happening and will finish soon.
- [Stat tile](stat-tile.md)
  Shows one number with its label, and how it changed since the period before.
- [Swatch](swatch.md)
  Shows a look small: its colours, a corner, a typeface or an icon’s stroke, beside the name of what would give it.
- [Toggle](toggle.md)
  Switches something on or off, at once.

</div>

## Patterns

Whole parts of a page: lists, tables, dialogs, menus.

<div class="fs-index" markdown>

- [Breadcrumb](breadcrumb.md)
  Says where a page sits: the places above it, each a link, and the page itself last.
- [Calendar](calendar.md)
  A month to pick in: one day, several days, or a range from one day to another.
- [Callout](callout.md)
  Says something on the page that stays until it is dealt with, in words, with what to do about it.
- [Code block](code-block.md)
  Shows code to read and take: a command on one line, or panes of code to choose between, each with a way to copy it.
- [Context menu](context-menu.md)
  What can be done to the thing under the pointer, in a menu that grows out of the point that was pressed.
- [Data table](data-table.md)
  Makes a table readable and sortable: a scroll box, sort buttons in every header, a filter as you type.
- [Date picker](date-picker.md)
  Takes a day, typed in the ways people write one or picked on a calendar that opens under the field.
- [Date range](date-range.md)
  How far back to look: a few ranges with a name, and "Custom", which opens a panel to choose the first and the last day in.
- [Desktop nav](desktop-nav.md)
  The menu of a wide screen, in eight styles the person chooses between, the sidebars on either side.
- [Drawer](drawer.md)
  Slides a panel in from an edge over the page, for something that needs room but not a page of its own.
- [Dropdown menu](dropdown-menu.md)
  Opens a menu of actions under the button that names them.
- [File drop](file-drop.md)
  Takes files dropped on it or chosen by pressing it, says what it cannot take and why, and shows each file as it goes.
- [Hero](hero.md)
  Opens a landing page: what it is in a large title, a line or two under it, what to do next, and the thing itself beside it.
- [Jump bar](jump-bar.md)
  Says where a long page is, and jumps to any other part of it, where a list beside the page does not fit.
- [Media card](media-card.md)
  Shows a title as its poster, its name and a line under it, the whole card leading to it.
- [Mobile nav](mobile-nav.md)
  The menu of a phone, in five styles the person chooses between: Tab bar, Peek, Full screen, Thumb arc and Address bar.
- [Modal](modal.md)
  Asks for one thing, or shows one thing closer, above the page.
- [Page header](page-header.md)
  Names the page and says in a line what it shows.
- [Picker](picker.md)
  Picks one option out of a short list, each shown as what it looks like, and lets each be seen before it is kept.
- [Popover](popover.md)
  Opens a small box beside what was pressed: more about it, a short form, a few choices.
- [Rank list](rank-list.md)
  Lists the most of something in order, with the figure each was ranked by.
- [Search](search.md)
  Search that lives where it was opened (in a menu or in the page), never as a dialog over everything.
- [Sections](sections.md)
  Shows one section of a long page at a time, with the list of all of them to move between.
- [Setting row](setting-row.md)
  Lays out one setting: its name and a line of help on the left, its control on the right.
- [Sheet](sheet.md)
  Slides a panel up from the bottom of a phone, where the thumb can drag it away again.
- [Shelf](shelf.md)
  Lays out a row of cards that goes on past the edge, moved by hand or a page at a time by its arrows and keys.
- [Stat card](stat-card.md)
  Shows one statistic as a card: what leads it in a picture, the measure, and the ranked rows beneath.
- [Stat figure](stat-figure.md)
  Writes a figure the way a classic stats page does: a label over large numbers, each with its small unit.
- [Steps](steps.md)
  Shows the way through a wizard: which steps are done, which is now, which are to come.
- [Stream card](stream-card.md)
  Shows one stream as it plays: what and how it plays, where from, how far it has got and who is watching.
- [Tabs](tabs.md)
  Shows one of several views of the same thing at a time, under a row of tabs.
- [Tag input](tag-input.md)
  Takes a short list of words in one field, each a tag with its own way out.
- [Theme frame](theme-frame.md)
  Draws what it holds in one theme, whatever the page around it is in, or at a phone’s width.
- [Theme switch](theme-switch.md)
  Chooses the theme: light, the device’s, or dark.
- [Tile stat](tile-stat.md)
  Shows one thing as a coloured tile or a picture, its name, and a figure in large numbers beside it.
- [Timeline](timeline.md)
  Shows what happened, newest first, along a line: when, what, and a line more.
- [To top](to-top.md)
  Takes a long page back to its top from wherever it has been scrolled to.
- [Toast](toast.md)
  Says briefly at the edge of the window that something happened, with at most one thing to do about it.
- [Tooltip](tooltip.md)
  Shows the numbers behind one mark of a chart, beside it, while it is pointed at or focused.
- [Top bar](top-bar.md)
  Carries a site’s name and its sections across the top of every page, the one you are in marked.

</div>

## Charts

Numbers drawn.

<div class="fs-index" markdown>

- [Bar chart](bar-chart.md)
  Compares amounts per category as columns from one baseline, stacked when there are several series.
- [Bar list](bar-list.md)
  Ranks things by an amount, each row’s bar as long as its share of the largest.
- [Chart](chart.md)
  Holds what every FinUI chart shares: its figure and title, a legend, the table twin, colours by place, drawing at its width, a tooltip for pointer and keys.
- [Donut chart](donut-chart.md)
  Shows the parts of one whole as slices of a ring, the whole said in its middle.
- [Heatmap](heatmap.md)
  Shows how busy each moment was as a grid of cells, from quiet to busy in steps of one colour.
- [Line chart](line-chart.md)
  Shows how a measure changes over time as a line, with a crosshair that says every series at a moment.
- [Sparkline](sparkline.md)
  Shows a measure’s recent shape, small enough to sit beside its number.

</div>
