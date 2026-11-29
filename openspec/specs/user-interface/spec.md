# user-interface Specification

## Purpose
Defines how CatchUp's interface presents its screens and states: a newspaper-style layout that reads well in both themes and at any window width, one clear action per state, and behavior that works for keyboard and screen-reader users.

## Requirements

### Requirement: One grid for masthead, navigation, and content
The system SHALL place the masthead, the navigation, and page content in one shared container whose left and right edges align on every screen. On wide windows the content uses a 12-column grid, and page content MUST NOT be centered independently of the masthead. Below 900 px of window width, content becomes a single column. Screens MUST NOT scroll horizontally at a width of 320 px. Text without break points, such as a long address in a title, MUST wrap inside its column instead of widening the screen.

#### Scenario: Wide window
- **WHEN** the user opens any screen in a 1440 px wide window
- **THEN** the left edge of the page headline aligns with the left edge of the masthead rule

#### Scenario: Narrow window
- **WHEN** the window is 420 px wide
- **THEN** content is a single column and the navigation fits on one row

#### Scenario: Long unbroken title at 320 px
- **WHEN** the window is 320 px wide, and a digest item, a Creator updates item, a run's source check, a source, or an entry in a source preview has a title with no break points, such as an X post that starts with a long address
- **THEN** the title wraps inside its column, and the screen does not scroll horizontally

### Requirement: Themes follow the system with accessible contrast
The system SHALL use a light or dark theme according to the operating system's color-scheme preference. In both themes, text MUST have a contrast ratio of at least 4.5:1 against its background, including secondary text and placeholders. Component boundaries needed to see a control's state MUST have at least 3:1, such as a switch in its off state. Error, warning, and accent colors MUST be distinct hues, and status MUST never be conveyed by color alone.

#### Scenario: Dark system preference
- **WHEN** the operating system prefers a dark color scheme
- **THEN** CatchUp shows its dark theme without a setting

#### Scenario: Error versus warning
- **WHEN** a run shows one failed source and one source with a possible gap
- **THEN** the two are shown in different hues, each with its text label

### Requirement: Digest reading layout
A digest SHALL open with:
- a masthead: the full masthead with today's date on the main screen while it shows no digest, and a compact one-row masthead whenever a digest is shown, on the main screen and when a saved digest is opened from History
- a headline with the digest's edition number, date, and time
- its item count, source count, model, and token totals

When the digest has more than one section, an index of its topics and of Creator updates MUST follow. In a window 640 px wide or narrower, the index MUST start folded into one line that names it and its number of sections, such as "In this digest · 7 sections", and MUST open to show its entries. Each topic MUST be a section row: its title and overview beside its items. Each item MUST show:
- its source kind
- its source name and publish time
- its title linked to the original
- its summary: paragraphs, with "- " lines as a list
- when its summary used gathered context: an "Also read" line after the summary, with each used page's or reply's title linked to its source
- its Bookmark, Like, and Feedback controls (see "Bookmark, like, and give feedback on digest items")

In windows wider than 1100 px, each item MUST be a row of its topic: its source line, linked title, and controls, in that order, beside its summary. From 901 to 1100 px, an item's source line, title, summary, and controls MUST stack within the item area, beside the topic's title and overview. At 900 px and wider, every item's summary MUST have the same width and end at the right edge of the content, whatever the summary's length, the item's position, or the number of items in the topic. In a 1440 px window, a summary line MUST hold no more than 40 Chinese characters or 80 Latin characters. At 900 px and below, an item's source line, title, summary, and controls MUST stack in one column, in that order. A digest with only Creator updates MUST say that nothing could be summarized this time. The main screen and a saved digest opened from History MUST use the same layout.

#### Scenario: Long transcript summary
- **WHEN** a topic has one item with an overview and key points, and another item with a two-sentence summary
- **THEN** both summaries have the same width and end at the content's right edge, the key points show as a list, and both item titles have the same size

#### Scenario: Single-item topic
- **WHEN** a topic has a single item and the window is 1440 px wide
- **THEN** the item's title sits beside its summary, and the summary ends at the content's right edge, with no empty column after it

#### Scenario: Medium window
- **WHEN** a digest is opened in a 1000 px wide window
- **THEN** the topic's title and overview stay beside its items, each item shows its source line, title, and summary stacked, and each summary ends at the content's right edge

#### Scenario: Narrow window
- **WHEN** a digest is opened in a 420 px wide window
- **THEN** each item shows its source line, title, and summary stacked in one column

#### Scenario: Only Creator updates
- **WHEN** the user opens a digest whose only section is Creator updates
- **THEN** no index is shown and a line explains that nothing could be summarized this time

#### Scenario: Same digest in both places
- **WHEN** the main screen shows digest No. 7, and the user then opens No. 7 from History
- **THEN** both show the same compact masthead, headline, index, topics, items, marks, and Creator updates. They differ only in the main screen's run bar and the saved digest's link back to History

#### Scenario: Item with also-read links
- **WHEN** an item's summary used a GitHub release page and a changelog page
- **THEN** the item shows "Also read:" after its summary, with both titles linked, and opening a link leaves the digest open

#### Scenario: Item controls beside the summary
- **WHEN** a digest is opened in a 1440 px wide window
- **THEN** each topic item's Bookmark, Like, and Feedback controls sit under its title, beside its summary

#### Scenario: Item controls after the summary
- **WHEN** a digest is opened in a 420 px wide window
- **THEN** each topic item's controls follow its summary, and "Also read" when it has one

#### Scenario: Masthead before the first digest
- **WHEN** no digest has been saved and the user opens the main screen
- **THEN** the full masthead with today's date is shown

#### Scenario: Index on a phone
- **WHEN** a digest with six topics and Creator updates is opened in a 390 px wide window
- **THEN** the index shows one line, "In this digest · 7 sections", and opening it lists the six topics and Creator updates

### Requirement: Readable Creator updates
Creator updates SHALL be grouped by source, and each group shows the source kind. Each item SHALL show its title linked to the original, its publish time, and its reason, in sentence case at a readable size, keeping proper nouns such as "YouTube" as written.

#### Scenario: Caption reason
- **WHEN** a video is listed because caption fetching is off
- **THEN** its reason reads "Caption fetching is off"

### Requirement: One primary action per state
Each screen state SHALL offer at most one primary action. A state where nothing needs doing next offers none, such as a run that found no new content, or a run that saved a digest that is now shown. The primary action is:
- **first run** (no model configured): set up the model, with Generate shown as unavailable together with the reason
- **no sources yet** (a model is configured): add sources, with Generate shown as unavailable together with the reason
- **ready to generate** (a model and a source, no run active): generate a digest
- **a configuration error:** check settings
- **another failed run:** try again
- **an open source preview:** confirm the source
- **an X token asked for on the Sources page:** save the token and preview, with Preview as a secondary action

These states apply whether or not the main screen shows a digest. Other actions remain available as secondary actions.

#### Scenario: First run
- **WHEN** no model is configured and the user opens the main screen
- **THEN** "Set up your model" is the only primary action, and Generate is disabled with a visible reason

#### Scenario: No sources yet
- **WHEN** a model is configured, no source has been added, and the user opens the main screen
- **THEN** "Add sources" is the only primary action, and Generate is disabled with a visible reason

#### Scenario: Digest ready
- **WHEN** a run has just saved a digest
- **THEN** the new digest is shown, no primary action is offered, Generate digest remains available as a secondary action, and no "View digest" action is shown

#### Scenario: X token asked for
- **WHEN** no X token is saved and the user previews `https://x.com/simonw` on the Sources page
- **THEN** "Save and preview" is the only primary action, and Preview is shown as a secondary action

### Requirement: Side information reflects the state
On wide windows, Sources and History SHALL show side information beside the main content. So SHALL the main screen while it shows no digest. It MUST describe the actual state:
- On first run, and while no source has been added, getting-started steps instead of source counts. Once the model is set up, its step MUST be shown as done.
- On an empty history, no archive counts.
- Otherwise, real counts: on the main screen, sources by kind; on History, the archive.

History's side information MUST also show how many items are bookmarked, with a link to the Bookmarks screen, or say how to bookmark one when none is.

When the main screen shows a digest, it SHALL show no side information, and the number of sources SHALL be shown in the run bar instead. On narrow windows, the side information follows the main content.

#### Scenario: Empty history
- **WHEN** no digest has been saved and the user opens History
- **THEN** no archive count is shown

#### Scenario: Main screen with a digest
- **WHEN** a digest has been saved and the user opens the main screen in a 1440 px wide window
- **THEN** the digest uses the full content width, no side information is shown, and the run bar shows the number of sources

#### Scenario: Model set up, no source yet
- **WHEN** a model is configured, no source has been added, and the user opens the main screen
- **THEN** the side information shows the getting-started steps with "Set up your model" done, and no source counts

#### Scenario: Bookmarks counted on History
- **WHEN** four items are bookmarked and the user opens History
- **THEN** the side information says that four items are bookmarked and links to the Bookmarks screen

### Requirement: Sources show their kind and confirm deletion inline
Each saved source SHALL show its kind as visible text (Website feed, Podcast, YouTube channel, X account, Bilibili uploader, or Saved from browser), its feed URL in full (wrapping when long), and its last check outcome and time. An X account shows its profile address, and a Bilibili uploader its space address, in place of a feed URL. The built-in "Saved from browser" source SHALL show how many pages are waiting, in place of a feed URL and check outcome.

When a source's last check failed, its row SHALL show that check's error under its address, and a failed X account's row SHALL also link to Settings to check the X token. A rate-limited source shows that it is rate limited instead of its error. When a source's last check flagged a possible gap, its row SHALL say in visible text that older items may have dropped off the feed between checks. Deleting a source MUST ask for confirmation in place and say that saved digests remain available.

#### Scenario: Delete confirmation
- **WHEN** the user chooses Delete on a source
- **THEN** that row asks "Delete <title>? Saved digests will remain available." with Delete and Cancel

#### Scenario: Saved-from-browser row
- **WHEN** two pages saved from the browser are waiting
- **THEN** the Sources page shows "Saved from browser" with "2 pages waiting"

#### Scenario: Bilibili uploader row
- **WHEN** the uploader `2267573` is followed
- **THEN** its row shows "Bilibili uploader" and `https://space.bilibili.com/2267573`

#### Scenario: Failed source shows why
- **WHEN** an X account's last check failed with "X token needed"
- **THEN** its row shows "Failed", "Last check: X token needed", and a link to Settings

#### Scenario: Possible gap explained
- **WHEN** a website feed's last check found new items and flagged a possible gap
- **THEN** its row shows "Possible gap" and says that older items may have dropped off the feed between checks

### Requirement: Settings explain risk and keep secrets out of view
Settings SHALL group fields into three numbered steps, Model provider, Digest, and YouTube, which Save saves, followed by "Optional connections": a group for the browser extension and one for X accounts, which act as soon as they are used. The save bar MUST say which groups Save saves. The Model and Reasoning choices MUST each say when they are saved: as soon as they are chosen while no new key is typed and the provider and base URL are the saved ones, and otherwise by the next successful test or by Save.
- A saved API key, and a saved X token, MUST each be shown as text naming only its last four characters, never in an input placeholder.
- The YouTube caption risk note MUST appear directly with the "Fetch captions locally" toggle and be associated with it for assistive technology.
- The clickable area of a toggle, and of a button, MUST be limited to the control and its label.

#### Scenario: Saved key
- **WHEN** a key is saved and the user opens Settings
- **THEN** the page reads "Saved key ending in 3f9a", and the key input is empty

#### Scenario: Optional connections
- **WHEN** the user opens Settings
- **THEN** Model provider, Digest, and YouTube are numbered steps 1 to 3, and Browser extension and X accounts follow under "Optional connections" without step numbers

### Requirement: Keyboard and screen-reader support
The system SHALL support keyboard and assistive technology use:
- The skip link and the digest index MUST move keyboard focus to their targets, not only scroll.
- Generated digest text MUST carry the language it was written in.
- Item titles and source names whose letters are mostly Chinese characters, with no Japanese kana, MUST be marked as Chinese, in digests, on the Bookmarks screen, in a run's source checks, and on the Sources screen. Other item titles and source names keep the page language.
- Run progress and the run result MUST be announced through one persistent status region. When sources need attention after a run, the announcement MUST say how many.
- When a run's saved digest replaces the digest shown on the main screen, keyboard focus MUST NOT move, except when focus is on a control of an item in the replaced digest, or on its button that shows all items or the most important ones; then it moves as "Bookmark, like, and give feedback on digest items" and "Show only the most important items" say.
- The progress bar MUST have an accessible name.
- Field errors and hints MUST be linked to their inputs, and invalid inputs marked invalid.
- Scrolling MUST NOT animate when the user prefers reduced motion.
- Each screen MUST have its own document title that names the screen, and a digest's title MUST include its edition number. The main screen's title names the main screen and, when it shows a digest, that digest's edition number.

#### Scenario: Skip link
- **WHEN** a keyboard user activates "Skip to content"
- **THEN** focus moves to the main content, and the next Tab moves within it

#### Scenario: Chinese digest
- **WHEN** a digest written in Simplified Chinese is shown
- **THEN** its topic titles, overviews, and summaries are marked as Simplified Chinese, and item titles in English keep the page language

#### Scenario: Run finishes
- **WHEN** a run finishes with a saved digest while the user is on the main screen, and focus is not on an item's control or on the button that shows all items or the most important ones
- **THEN** the status region announces that the digest is ready and how many items it has, counting Creator updates, the new digest replaces the one shown, and keyboard focus stays where it was

#### Scenario: Run fails
- **WHEN** a run fails while the user is on the main screen
- **THEN** the failure is announced once, through the status region

#### Scenario: Page title
- **WHEN** the user opens digest No. 3 from History
- **THEN** the document title names the digest by its edition number, and each other screen has a different title

#### Scenario: Main screen title
- **WHEN** the main screen shows digest No. 3
- **THEN** the document title names the main screen and edition No. 3, and differs from the title of digest No. 3 opened from History

#### Scenario: Chinese title in an English digest
- **WHEN** a digest written in English has the item "旧城更新里的步行街实验" from the source "城市与设计", and the item "Rust 2.0 发布" from the source "Field Notes"
- **THEN** the first item's title and source name are marked as Chinese, and the second item's title and source name keep the page language

#### Scenario: Run finishes with sources that need attention
- **WHEN** a run saves a digest with 5 items, and one source's check failed
- **THEN** the status region announces "Digest ready: 5 items · 1 source needs attention"

### Requirement: Main screen shows the latest digest
The main screen SHALL show the newest saved digest in the digest reading layout, without another click. A run bar above the digest SHALL offer Generate and show:
- the number of sources, with a link to manage them
- while a run is active: its stage, its progress, the sources that need attention so far, and "Show every source (N)", which shows each checked source's outcome
- after a run ends: its result, the counts of held-back items, and the sources that need attention

The result of a run that saved a digest MUST name the digest by its edition number, as "Digest No. <edition> is ready", with its item count and token totals, and without a source count. When a run found no new content and every source's check failed, the result MUST say, after saying that there is no new content, that none of the sources could be checked, with their number.

A source needs attention when its check in that run failed, including a rate limit, or flagged a possible gap. Each one MUST be shown with its outcome, and with its error when it has one. Sources whose checks failed with the same error MUST be shown as one entry that names them all, with the error once. A failed X account MUST also link to Settings to check the X token. A source that flagged a possible gap MUST say that older items may have dropped off the feed between checks. A rate-limited source is shown as rate limited in place of its error. When no source needs attention, the main screen MUST NOT show a source list for the ended run. Each source's last outcome stays available on the Sources screen. The same rule applies to the result of an ended run when no digest has been saved yet.

While a run is active, and after a run ends with no new content or fails, the digest already shown MUST stay visible. When a run saves a digest, that digest MUST replace the one shown, without reloading the page. When no digest has been saved, the main screen SHALL guide the user instead, as described under "One primary action per state". The navigation SHALL name the main screen "Latest".

#### Scenario: Returning user
- **WHEN** digests No. 1 to No. 4 are saved and the user opens the main screen
- **THEN** digest No. 4 is shown with its headline, topics, and Creator updates, and Generate is available above it

#### Scenario: Run saves a new digest
- **WHEN** the main screen shows digest No. 12 and the user generates a digest that is saved as No. 13
- **THEN** progress is shown above digest No. 12 while the run is active, and digest No. 13 then replaces it without another click

#### Scenario: Run finds no new content
- **WHEN** the main screen shows digest No. 12, and a run ends with no new content while one source is rate limited
- **THEN** the run bar says that there is no new content and shows that source as rate limited, and digest No. 12 stays shown

#### Scenario: Every source fine after a run
- **WHEN** a run with three sources saves digest No. 5, and every source's check found new items or no new items without a possible gap
- **THEN** the run bar says "Digest No. 5 is ready" with its item count and token totals, shows no source count in that line, and shows no source list

#### Scenario: Some sources need attention after a run
- **WHEN** a run with three sources ends, one source failed with an error, one flagged a possible gap, and one found new items
- **THEN** the run bar lists the failed source with its error and the source with the possible gap, with a line saying that older items may have dropped off the feed between checks, and does not list the third source

#### Scenario: Every checked source shown during a run
- **WHEN** a run is active and two of three sources have been checked, one with new items and one with no new items
- **THEN** the run bar lists neither source, and opening "Show every source (2)" shows both with their outcomes

#### Scenario: No digest yet
- **WHEN** a model is configured, a source is added, and no digest has been saved
- **THEN** the main screen shows Generate digest as its primary action, with the sources and how-it-works side information, and no digest area

#### Scenario: Navigation
- **WHEN** the user opens any screen
- **THEN** the first navigation item reads "Latest" and leads to the main screen

#### Scenario: No source could be checked
- **WHEN** the main screen shows digest No. 12, and a run with eight sources ends with no new content after every check failed with "The source host could not be resolved."
- **THEN** the run bar says that there is no new content and that none of the 8 sources could be checked, shows one entry that names the eight sources with that error once, and digest No. 12 stays shown

#### Scenario: Failed X account
- **WHEN** a run ends after an X account's check failed with "X token needed"
- **THEN** the run bar lists that account with "Failed", its error, and a link to Settings

### Requirement: Show chosen images from their source sites
In the digest reading layout, an item's chosen images SHALL appear under its summary, in the summary's column, in the order chosen. Each image MUST:
- load from its source site;
- load lazily, and send no referrer;
- show its text as a caption directly under it, in the digest's language, no wider than the column;
- be at most 320 px tall and no wider than the column.

Assistive technology MUST get each image's text once, as the caption of its figure: the image itself MUST NOT repeat the text. An image whose text is empty MUST NOT be shown. Digests saved before captions were shown SHALL show their stored text as the caption.

An image that fails to load MUST be hidden together with its caption, without leaving an empty frame. Settings SHALL offer "Show images from source sites" in the Digest group, on by default. Its note MUST say that opening a digest then contacts those sites, and MUST be associated with the toggle for assistive technology. When it is off, the digest MUST NOT request any image, and MUST NOT show captions.

An image whose address names this computer or a device on a local network, by the rules of "Keep image candidates for items" in `content-collection`, MUST NOT be shown or requested. This includes images recorded in digests saved before that rule. An image whose address is a rendered formula, by the same requirement's rules, MUST NOT be shown or requested either, including in digests saved before that rule.

#### Scenario: Item with two chosen images
- **WHEN** an item chose a chart and a screenshot
- **THEN** both appear under its summary in that order, each with its caption under it

#### Scenario: Caption read once
- **WHEN** an item chose a chart whose text is "Sales doubled after the redesign: the chart the post's argument rests on"
- **THEN** that text is shown under the chart, assistive technology reads it once as the figure's caption, and the image itself has no text of its own

#### Scenario: Digest saved before captions
- **WHEN** the user opens a digest saved before this change, whose item recorded an image with the text "SVG of a pelican riding a bicycle, drawn by a model at its highest reasoning level"
- **THEN** that text is shown under the image as its caption

#### Scenario: Image without text
- **WHEN** a saved digest's item recorded one image with an empty text and one with a text
- **THEN** only the image with a text is shown

#### Scenario: Image no longer available
- **WHEN** a chosen image's URL answers 404
- **THEN** that image and its caption are hidden, and the rest of the item is unchanged

#### Scenario: Images turned off
- **WHEN** the user turns off "Show images from source sites" and opens a digest whose items chose images
- **THEN** no image or caption is shown, and no image is requested

#### Scenario: Saved digest with a local image
- **WHEN** a digest saved earlier recorded `http://192.168.1.1/cam.jpg` and a public image for one item, and the user opens it
- **THEN** only the public image is shown, and `http://192.168.1.1/cam.jpg` is never requested

#### Scenario: Saved digest with a formula image
- **WHEN** a digest saved earlier recorded `https://s0.wp.com/latex.php?latex=%7BT%7D` and a chart for one item, and the user opens it
- **THEN** only the chart is shown, and the formula image is never requested

### Requirement: Connect a browser in Settings
Settings SHALL have a "Browser extension" group with:
- "Connect a browser", which asks for the browser's name;
- the new token, shown once in a read-only field with a Copy button, and a note that it is shown only once;
- the list of connected browsers, each with its name, connection date, last use, and "Disconnect", or a line saying "No browser connected yet." when there is none.

The token field and the note MUST be associated for assistive technology, and copying MUST announce its result. "Disconnect" MUST ask for confirmation in place, and say that the extension stops working until the browser is connected again.

#### Scenario: Copy the token
- **WHEN** the user connects a browser and chooses Copy
- **THEN** the token is copied, and the result is announced

#### Scenario: Disconnect asks first
- **WHEN** the user chooses Disconnect on "Chrome on this Mac"
- **THEN** that row asks "Disconnect Chrome on this Mac? The extension stops working until you connect it again." with Disconnect and Cancel, and nothing is disconnected until the user confirms

#### Scenario: No browser connected
- **WHEN** no browser is connected and the user opens Settings
- **THEN** the "Connected browsers" list says "No browser connected yet."

### Requirement: Ask for the X token where it is needed
When a preview on the Sources page reports that an X token is needed, the page SHALL show, in place, a notice that following X accounts needs the user's own X API token, and that reads are billed to their X developer account; a password field for the token; a link to how to get one; and "Save and preview". The address MUST NOT be marked invalid, and no error is shown for it. The token field MUST receive focus, and the notice MUST be associated with it for assistive technology. Saving MUST store the token as Settings does, then preview the same address again. The field and its explanation MUST be associated for assistive technology, and the result MUST be announced.

Settings SHALL have an "X accounts" group with the token field, "Test" when a token is saved or typed, "Remove" when a token is saved, and "Delete all X data". "Remove" MUST ask for confirmation in place and say that X accounts are not checked until a token is saved again. "Delete all X data" MUST ask for confirmation in place, say that it also removes followed accounts' items from saved digests, and say that pages saved from X with the extension stay. The group SHALL say that reads are billed to the user's X developer account, and that a spending limit can be set in the X console, with a link named for where it leads.

#### Scenario: Token asked in place
- **WHEN** no X token is saved and the user previews `https://x.com/simonw` on the Sources page
- **THEN** the page asks for the token in place, without marking the address invalid, focus is on the token field, and after "Save and preview" shows the account's preview

#### Scenario: First run with X
- **WHEN** no model key and no X token are saved, and the user opens Settings
- **THEN** the "X accounts" group is optional, and saving the model settings does not require an X token

#### Scenario: No X token saved
- **WHEN** no X token is saved, the token field is empty, and the user opens Settings
- **THEN** the "X accounts" group offers "Save X token" and "Delete all X data", and neither "Test X token" nor "Remove X token"

#### Scenario: Remove the X token
- **WHEN** a token is saved and the user chooses "Remove X token"
- **THEN** the group asks "Remove the X token? X accounts are not checked until you save a token again." with Remove and Cancel, and the token stays saved until the user confirms

### Requirement: Show Settings save results at Save
When the user clicks **Save** in Settings, the result SHALL appear in the save bar next to Save. The save bar MUST contain a status region that is on the page, empty, before any result.
- Success MUST be announced through that status region.
- An error that belongs to no field MUST be shown and announced as an alert in the save bar, and nowhere else on the page.
- An error that belongs to a field MUST mark that field invalid, with its message linked to the field and announced as an alert. The save bar's status region MUST then say that the settings were not saved, and name the field. These errors belong to fields:
  - a missing model belongs to the Model select;
  - an invalid provider address belongs to the Base URL field;
  - an invalid language belongs to the Other language field;
  - a missing or rejected key belongs to the API key field.
- When the model settings were saved, but the Digest and YouTube settings were not, the save bar MUST say so, and why. The page MUST then show the saved key as saved and clear the key field.
- When Settings cannot be loaded, the error MUST be shown at the top of the page.

#### Scenario: Save before choosing a model
- **WHEN** no model has been listed or chosen, and the user clicks Save
- **THEN** the Model select is marked invalid and linked to a message that says to test the connection and choose a model, and the save bar says that the settings were not saved and names the Model field

#### Scenario: Server without an instance secret
- **WHEN** the user saves a new key, and the server refuses because its instance secret is not configured
- **THEN** the save bar shows and announces "Set CATCHUP_SECRET_KEY on the server before saving an API key.", and the message appears nowhere else on the page

#### Scenario: Settings saved
- **WHEN** Save succeeds
- **THEN** the save bar's status region, which was on the page before the click, announces "Settings saved."

#### Scenario: Model saved, other settings refused
- **WHEN** the model settings are saved with a new key ending in "3f9a", but saving the Digest and YouTube settings fails because the server cannot be reached
- **THEN** the save bar says that the model settings were saved but the Digest and YouTube settings were not, and why, the page reads "Saved key ending in 3f9a", and the key field is empty

#### Scenario: Settings cannot be loaded
- **WHEN** loading the settings fails
- **THEN** the error is shown at the top of the page, above the Model provider group

### Requirement: Keep focus and announcements when content changes in place
The web interface SHALL keep keyboard focus and screen-reader announcements when part of a page changes in place.
- **Busy controls.** While a run is in progress, the main screen's Generate / Try again button MUST stay focusable and be announced as unavailable. Activating it MUST do nothing. It MUST look the same as a disabled button.
- **Removed controls.** When an action removes the control that has focus, focus MUST move to this target:
  - "Delete all X data" in Settings: Cancel in its confirmation;
  - Cancel in that confirmation: "Delete all X data";
  - Delete X data, after the deletion succeeds: the X accounts heading;
  - "Remove X token" in Settings: Cancel in its confirmation;
  - Cancel in that confirmation: "Remove X token";
  - Remove in that confirmation, after the token is removed: the X token field;
  - Disconnect for a browser: Cancel in its confirmation;
  - Cancel in that confirmation: that browser's Disconnect;
  - Disconnect in that confirmation, after it succeeds: the "Connected browsers" heading;
  - Preview on the Sources page, when the answer is that an X token is needed: the X token field;
  - "Save and preview" on the Sources page: the preview's heading when the preview is shown, otherwise the address field;
  - Confirm source, after the source is saved, and Cancel in the preview: the address field;
  - when the first digest replaces the Generate screen while Generate has focus: Generate in the run bar;
  - Generate, when the server answers that no model is set up: "Set up your model".

  While the Sources page repeats the preview after "Save and preview", the X token form MUST stay on the page, so focus does not fall to the page before the preview answers.
- **Announcements.** Result messages in Settings and on the Sources page MUST be announced through status regions that are on the page, empty, before the message appears. An empty status region MUST take no visible space. Errors MUST be announced as alerts.

#### Scenario: Generate keeps focus during a run
- **WHEN** a keyboard user presses Generate digest and the run starts
- **THEN** focus stays on the button, the button is announced as unavailable while the run is in progress, and pressing it again starts no second run

#### Scenario: Delete all X data with the keyboard
- **WHEN** a keyboard user chooses "Delete all X data", then Cancel
- **THEN** focus moves to Cancel in the confirmation, then back to "Delete all X data"

#### Scenario: X data deleted
- **WHEN** the user confirms the deletion of all X data, and it succeeds
- **THEN** focus moves to the X accounts heading, and the counts are announced through a status region that was on the page before

#### Scenario: Save and preview on the Sources page
- **WHEN** the user saves the X token from the Sources page, and the preview loads
- **THEN** focus moves to the preview's heading, and "X token saved." is announced through a status region that was on the page before

#### Scenario: Confirm a source
- **WHEN** the user confirms a source preview, and the source is saved
- **THEN** the address field is empty and has focus, and "Source saved." is announced

#### Scenario: First digest replaces the Generate screen
- **WHEN** the first digest is saved while Generate has focus on the Generate screen
- **THEN** the digest is shown, and focus is on Generate in the run bar

#### Scenario: Generate finds no model set up
- **WHEN** a keyboard user presses Generate digest, and the server answers that no model is set up
- **THEN** the page shows the first-run actions, and focus is on "Set up your model"

#### Scenario: Disconnect with the keyboard
- **WHEN** a keyboard user chooses Disconnect for a browser, then Cancel, then Disconnect again and confirms
- **THEN** focus moves to Cancel, then back to that browser's Disconnect, then to Cancel again, and after the browser is disconnected to the "Connected browsers" heading

#### Scenario: Remove the X token with the keyboard
- **WHEN** a keyboard user chooses "Remove X token" and confirms
- **THEN** focus moves to Cancel in the confirmation, and after the token is removed to the X token field, and "X token removed." is announced

### Requirement: Show preview progress, and only the current address's preview
On the Sources page, while a preview loads, Preview SHALL stay focusable and be announced as unavailable, and activating it, including pressing Enter in the address field, MUST do nothing. The page MUST announce "Loading the preview…" through its status region. "Save and preview" in the X token form MUST behave the same way while it works.

Editing the address MUST end the wait: Preview becomes available again, the loading message is removed, and the pending answer is ignored. A preview or an error MUST be shown only when it answers the address the field shows, so that Confirm saves a preview of that address. When the X token is saved but the address changed before the preview started, the page MUST NOT preview the old address, and MUST announce "X token saved." unless a newer preview is loading; then its loading message stays.

#### Scenario: Preview loading
- **WHEN** a keyboard user presses Preview, and the answer takes several seconds
- **THEN** focus stays on Preview, which is announced as unavailable, "Loading the preview…" is announced, and pressing Preview again sends no second request

#### Scenario: Address changed while loading
- **WHEN** the user previews address A, changes the field to address B and previews it, and A answers after B
- **THEN** the page shows B's preview, and Confirm saves B's feed

#### Scenario: Error for an earlier address
- **WHEN** the user previews address A, then changes the field before A's preview fails
- **THEN** A's error is not shown, the loading message is gone, and Preview is available

### Requirement: Choose linked pages in Settings
Settings SHALL offer "Linked pages" in the Digest group: a choice of Off, Shallow, Normal, and Deep, the levels of "Choose how many linked pages a run reads" in `content-collection`. It MUST show the saved level, and Normal when none was saved.
- Off MUST be labeled "Off — no linked pages or author replies".
- Shallow, Normal, and Deep MUST each name how many pages per item they read, with the numbers the server uses, as "Shallow — up to N pages per item", "Normal — up to N pages per item", and "Deep — up to N pages per item".
- A note MUST say that each page read adds time to a run and up to 3,000 characters to that item's summary request (6,000 at Deep, and up to 4,000 for author replies), which uses more tokens, and MUST name the run's limit of page requests at Shallow and Normal and at Deep, robots.txt files included, with the numbers the server uses. It MUST be associated with the choice for assistive technology.

The choice MUST be saved by Save, together with the other Digest settings, and its result shown as "Show Settings save results at Save" describes.

#### Scenario: Default choice
- **WHEN** no level was saved, the server uses its default numbers, and the user opens Settings
- **THEN** "Linked pages" shows "Normal — up to 8 pages per item", its other options read "Off — no linked pages or author replies", "Shallow — up to 3 pages per item", and "Deep — up to 16 pages per item", and its description names 6,000 characters per page at Deep and a limit of 60 page requests per run, 120 at Deep

#### Scenario: Server numbers
- **WHEN** the server's `CATCHUP_LINKS_PER_ITEM` is 5 and `CATCHUP_CONTEXT_FETCHES_PER_RUN` is 40, and the user opens Settings
- **THEN** the options read "Shallow — up to 3 pages per item", "Normal — up to 5 pages per item", and "Deep — up to 10 pages per item", and the description names a limit of 40 page requests per run, 80 at Deep

#### Scenario: Save Off
- **WHEN** the user chooses Off and clicks Save
- **THEN** Off is saved with the other Digest settings, "Settings saved." is announced, and Settings shows Off when it is opened again

#### Scenario: Save Deep
- **WHEN** the user chooses Deep and clicks Save
- **THEN** Deep is saved with the other Digest settings, "Settings saved." is announced, and Settings shows Deep when it is opened again

### Requirement: Bookmark, like, and give feedback on digest items
The main screen, a saved digest opened from History, and the Bookmarks screen SHALL show these controls for each item in a topic. In reading order they follow the item's summary or "Summary unavailable", and "Also read" when it has one; "Digest reading layout" says where they sit on screen. Each control MUST show a border at rest, so that it reads as a button.
- **Bookmark** and **Like**: toggle buttons that show whether the item is bookmarked or liked. A pressed toggle MUST show a check mark and a stronger border, not only another color;
- **Feedback**, for an item with a summary: it shows and hides the item's feedback panel, and MUST look pressed while the panel is open. When the summary has feedback, "Rated: Good" or "Rated: Poor" follows it.

Items in Creator updates have no controls. Each control's accessible name MUST include the item's title: "Bookmark <title>", "Like <title>", and "Feedback on <title>".

The feedback panel MUST:
- ask "How was this summary?", with the choices Good and Poor;
- offer "Note (optional)", with a hint that the note stays in CatchUp and holds up to 500 characters; the field MUST NOT accept more than 500 characters;
- show the saved rating and note when it opens;
- offer "Save feedback", which saves the rating and the note together. Without a chosen rating it MUST send nothing, show "Choose Good or Poor." as an alert linked to the choices, and mark them invalid;
- offer "Remove feedback" when feedback is saved;
- offer "Cancel", which closes the panel without saving.

When the panel closes through Save feedback, Remove feedback, or Cancel, focus MUST move to Feedback.

While a change is being saved, its control MUST stay focusable, be announced as unavailable, ignore activation, and look like a disabled button. A control MUST show its new state only once the change is saved. Results MUST be announced through a status region that is on the page, and empty, before the message appears: "Bookmarked.", "Bookmark removed.", "Liked.", "Like removed.", "Feedback saved.", or "Feedback removed.". A result that repeats the previous message MUST be announced again. The main screen's region for these results is not the run's status region. A change that fails MUST show the server's message as an alert at that item, and leave the control's state as it was.

When a run's saved digest replaces the digest on the main screen while one of the old digest's controls has focus, focus MUST move to Generate in the run bar. In a 320 px window, the controls and the open panel MUST fit without horizontal scrolling.

#### Scenario: Bookmark an item on the main screen
- **WHEN** the main screen shows digest No. 4, and the user activates "Bookmark Rust 2.0 released"
- **THEN** the button is shown as pressed once the bookmark is saved, "Bookmarked." is announced, and focus stays on the button

#### Scenario: Change in progress
- **WHEN** a keyboard user activates Like, and saving takes several seconds
- **THEN** Like keeps focus, is announced as unavailable, and activating it again sends no second request

#### Scenario: Feedback with the keyboard
- **WHEN** a keyboard user opens Feedback, chooses Poor, types a note, and activates Save feedback
- **THEN** the rating and note are saved together, the panel closes, focus is on Feedback, "Rated: Poor" follows it, and "Feedback saved." is announced

#### Scenario: No rating chosen
- **WHEN** the user opens Feedback on an unrated item and activates Save feedback without choosing Good or Poor
- **THEN** nothing is sent, "Choose Good or Poor." is announced as an alert and linked to the choices, and the choices are marked invalid

#### Scenario: Change fails
- **WHEN** the server refuses a bookmark with "Digest item not found."
- **THEN** that message is shown as an alert at the item, and Bookmark stays not pressed

#### Scenario: Summary unavailable
- **WHEN** a topic item's summary is unavailable
- **THEN** it shows Bookmark and Like, and no Feedback

#### Scenario: New digest while a control has focus
- **WHEN** focus is on Like in digest No. 12 on the main screen, and a run saves digest No. 13
- **THEN** digest No. 13 replaces No. 12, and focus is on Generate in the run bar

#### Scenario: Narrow window
- **WHEN** the window is 320 px wide, and an item's feedback panel is open
- **THEN** the controls and the panel fit, and the screen does not scroll horizontally

### Requirement: Bookmarks screen
The system SHALL offer a Bookmarks screen, reached from a "Bookmarks" link on the History screen and from History's side information. It SHALL show the bookmarked items as "List bookmarked items" in `digest-history` returns them, newest bookmark first, and say that they are listed most recently bookmarked first. Each entry MUST show:
- its source kind, source name, and publish time;
- its title linked to the original;
- its summary, marked with the language of its digest, or "Summary unavailable";
- its images, unless images are turned off in Settings;
- its "Also read" links;
- a link "From No. <edition> · <date>" to its digest;
- its controls.

Removing a bookmark on this screen MUST keep the entry listed, with Bookmark not pressed, until the screen is opened again; focus stays on Bookmark. When nothing is bookmarked, the screen MUST say "No bookmarks yet" and link to the main screen. The screen's document title MUST name it "Bookmarks", and its link back MUST read "← History". The navigation keeps its four items, and MUST mark History as the current item on this screen.

#### Scenario: Open Bookmarks from History
- **WHEN** the user bookmarked an item of digest No. 3 and opens Bookmarks from History
- **THEN** the item is shown with its summary, its source, and "From No. 3" linked to that digest, and History is the current navigation item

#### Scenario: Remove a bookmark on the Bookmarks screen
- **WHEN** the user activates Bookmark on a listed entry
- **THEN** "Bookmark removed." is announced, the entry stays with Bookmark not pressed, focus stays on Bookmark, and the entry is gone the next time the screen is opened

#### Scenario: No bookmarks
- **WHEN** nothing is bookmarked and the user opens Bookmarks
- **THEN** the screen says "No bookmarks yet" and links to the main screen

#### Scenario: Chinese digest entry
- **WHEN** a bookmarked item comes from a digest written in Simplified Chinese
- **THEN** its summary is marked as Simplified Chinese

#### Scenario: Back to History
- **WHEN** the user opens Bookmarks
- **THEN** the screen links back with "← History" to the History screen

### Requirement: Choose how many items a digest shows
Settings SHALL offer "Items to show" in the Digest group, after "Linked pages", with these options: "All items", the default, "The 5 most important", "The 10 most important", "The 20 most important", and "The 30 most important". It MUST show the saved choice, and All items when none was saved. A note MUST say that each summary also rates how important its item is, from 1 to 5; that a digest with more items in its topics than the choice shows only the most important ones, with a button that shows the rest; that Creator updates are always shown; and that digests saved before ratings show every item. The note MUST be associated with the choice for assistive technology.

The choice MUST be saved by Save, together with the other Digest settings, and its result shown as "Show Settings save results at Save" describes. The server MUST refuse any value other than these five, and keep the saved choice.

#### Scenario: Default choice
- **WHEN** no choice was saved and the user opens Settings
- **THEN** "Items to show" shows "All items", its other options are the 5, 10, 20, and 30 most important, and its description is the note

#### Scenario: Save a number
- **WHEN** the user chooses "The 10 most important" and clicks Save
- **THEN** the choice is saved with the other Digest settings, "Settings saved." is announced, and Settings shows "The 10 most important" when it is opened again

#### Scenario: Value refused
- **WHEN** a preferences request asks for 7 items, or for the value false
- **THEN** the server refuses it, and the saved choice does not change

### Requirement: Show only the most important items
When "Items to show" is a number, the main screen and a saved digest opened from History SHALL show only that many of a digest's topic items, if the digest has more topic items than the number and at least one of them is rated (see "Saved digests keep each item's importance" in `digest-history`). The items shown are chosen by rank:
- rated items rank by their rating, highest first; an unrated item with a summary ranks as 3, and an item whose summary is unavailable ranks below 1;
- items of equal rank keep the digest's reading order.

The shown items MUST stay in their topics, in the digest's order. A topic with no shown item MUST be left out, and so MUST its index entry. Each index entry MUST show, as visible text, how many of the topic's items are shown: the number alone when every item is shown, and "N of M" when the topic shows N of its M items. A topic that shows fewer than all its items MUST end with a line saying how many are hidden: "1 more item in this topic is hidden." or "N more items in this topic are hidden.". Creator updates MUST always be shown in full, and MUST NOT count toward the number. The headline's item count MUST stay the digest's full count.

Under the headline, a line MUST say "Showing the N most important of the M items in topics.", where N is the choice and M counts the items in the digest's topics, followed by a button "Show all M". Activating the button MUST show every item, change the line to "Showing all M items in topics.", and change the button to "Show the N most important", which limits the digest again. Focus MUST stay on the button, and the digest's status region MUST announce the new line. Each opening of a digest, and each new digest on the main screen, MUST start limited. When a run's saved digest replaces the digest on the main screen while this button has focus, focus MUST move to Generate in the run bar.

A digest with no more topic items than the choice, or with no rated topic item, MUST be shown in full, without the line. The Bookmarks screen MUST NOT be limited. When the saved choice cannot be read, digests MUST be shown in full.

#### Scenario: Limited digest
- **WHEN** "Items to show" is 5, and a digest has the topics Alpha (items rated 2 and 5), Beta (items rated 1 and 1), and Gamma (an item rated 4, an unrated item with a summary, an item whose summary is unavailable, and an item rated 3), and two Creator updates
- **THEN** the digest shows Alpha with both items, and Gamma with its items rated 4, unrated, and 3, in that order, followed by "1 more item in this topic is hidden."; Beta and the unavailable item are not shown; the index lists Alpha with 2, Gamma with "3 of 4", and Creator updates with 2; both Creator updates are shown; the headline still says 10 items; and the line says "Showing the 5 most important of the 8 items in topics." with a button "Show all 8"

#### Scenario: Show all
- **WHEN** the user activates "Show all 8" in that digest
- **THEN** all 8 topic items and Beta are shown, no topic says that items are hidden, the index lists Alpha with 2, Beta with 2, and Gamma with 4, the line says "Showing all 8 items in topics.", focus is on the button, which reads "Show the 5 most important", and the status region announces "Showing all 8 items in topics."

#### Scenario: Short digest
- **WHEN** "Items to show" is 5, and a digest has 5 rated topic items
- **THEN** every item is shown, and there is no line or button

#### Scenario: Digest saved before ratings
- **WHEN** "Items to show" is 5, and the user opens a digest with 8 topic items saved before ratings existed
- **THEN** every item is shown, and there is no line or button

#### Scenario: New digest starts limited
- **WHEN** the user showed every item of the digest on the main screen, and a run's new digest with 8 rated topic items replaces it while focus is elsewhere
- **THEN** the new digest shows its 5 most important topic items and the line

#### Scenario: Show all has focus when a new digest arrives
- **WHEN** a run's saved digest replaces the digest on the main screen while "Show all 8" has focus
- **THEN** focus is on Generate in the run bar

#### Scenario: Choice cannot be read
- **WHEN** "Items to show" is 5, and the preferences request fails while a saved digest is opened from History
- **THEN** every item of the digest is shown, and there is no line or button

#### Scenario: Bookmarks
- **WHEN** "Items to show" is 5, and 8 items are bookmarked
- **THEN** the Bookmarks screen lists all 8
