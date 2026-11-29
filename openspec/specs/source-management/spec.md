# source-management Specification

## Purpose
Lets the user add the websites and feeds they follow by pasting a URL, confirm what CatchUp identified before saving, and manage their saved sources safely.

## Requirements

### Requirement: Preview a source from a pasted URL
The system SHALL accept a pasted URL and identify an RSS or Atom feed for it:
- If the URL is itself a feed, the system uses it.
- If the URL is an Apple Podcasts show or episode page, the system looks up the show's feed URL through Apple's public lookup service.
- If the URL is an HTML page, the system looks for a feed the page declares. If the page declares none, the system tries a bounded list of common feed locations on the same site.
- If the pasted page itself answers an HTTP error, the system still tries the same bounded list of common feed locations on the same site. A timeout, an unresolvable host, a blocked address, or a rate limit stops the search as before.
- If the URL is an X account address, the system previews that X account through the X API instead, as the `x-accounts` capability describes, and requests nothing from x.com or twitter.com.
- If the URL is on a Bilibili host, or is the configured RSSHub's address for a Bilibili uploader, the system previews that uploader through RSSHub instead, as the `bilibili-uploaders` capability describes, and requests nothing from Bilibili.

The preview MUST show:
- the feed's title, the feed URL, and the site URL; for a Bilibili uploader, its name and space address, without a feed URL
- whether the source is a website feed, a podcast, a YouTube channel, an X account, or a Bilibili uploader, and for podcasts, YouTube channels, and Bilibili uploaders how transcripts or subtitles will be obtained
- up to five recent entries (title, link, and publish date when available)

Previewing MUST NOT save anything.

#### Scenario: Pasting a feed URL
- **WHEN** the user pastes the URL of a valid RSS or Atom feed
- **THEN** the system shows a preview with the feed title, feed URL, and recent entries

#### Scenario: Pasting a website URL that declares a feed
- **WHEN** the user pastes the URL of an HTML page that declares an RSS or Atom feed
- **THEN** the system previews that declared feed

#### Scenario: Website exposes a feed without declaring it
- **WHEN** the pasted HTML page declares no feed, but a feed exists at a common location on the same site (such as the page URL with `.rss` appended, `/feed`, `/rss.xml`, or `/atom.xml`)
- **THEN** the system finds and previews that feed, and the preview shows the feed URL that was found

#### Scenario: Page refused but feed available
- **WHEN** the pasted site's home page answers HTTP 403, and a feed exists at `/feed` on the same site
- **THEN** the system finds and previews that feed

#### Scenario: Profile or section page with its own declared feed
- **WHEN** the pasted page is a profile or section page (not an article) that declares its own feed
- **THEN** the preview does not say that the whole site's feed will be followed

#### Scenario: Pasting a single article URL
- **WHEN** the pasted page is an individual article on a site that declares a feed
- **THEN** the preview states that CatchUp will follow the site's feed, not only that article

#### Scenario: Pasting an Apple Podcasts show URL
- **WHEN** the user pastes an Apple Podcasts show URL and Apple's lookup service returns a feed URL for the show
- **THEN** the system previews that podcast feed and marks the source as a podcast

#### Scenario: Pasting an Apple Podcasts episode URL
- **WHEN** the user pastes an Apple Podcasts episode URL
- **THEN** the system previews the show's feed and states that CatchUp will follow the whole show, not only that episode

#### Scenario: Apple Podcasts show without a feed
- **WHEN** Apple's lookup service returns no result or no feed URL for the pasted Apple Podcasts URL
- **THEN** the system reports that no supported feed was found at that URL

#### Scenario: Pasting a YouTube channel URL
- **WHEN** the user pastes a YouTube channel page that declares its channel feed
- **THEN** the preview marks the source as a YouTube channel and states whether captions will be fetched under the current setting

#### Scenario: Pasting an X profile URL
- **WHEN** the user pastes `https://x.com/simonw`
- **THEN** the system previews the X account `simonw` through the X API, without looking for a feed

#### Scenario: Pasting a Bilibili space URL
- **WHEN** RSSHub is configured and the user pastes `https://space.bilibili.com/2267573`
- **THEN** the system previews the uploader through RSSHub as a Bilibili uploader, without looking for a feed and without requesting bilibili.com

### Requirement: Explain unsupported and duplicate sources
The system SHALL tell the user why a URL cannot be added:
- it is not a valid URL
- it could not be fetched
- no feed was found
- the site's feed is temporarily unavailable
- the content is not a parsable feed
- it targets a blocked address
- a source with the same feed URL already exists

When a fetch fails with an HTTP error, the message MUST name the HTTP status:
- For a refused request (401 or 403), it MUST suggest pasting the site's feed URL.
- For a missing page (404 or 410), it MUST suggest checking the URL or pasting the feed URL.
- For a server error (5xx), it MUST suggest trying again later.

Only HTTP error statuses (400 or higher) are named; a fetch that fails for another reason MUST NOT be described with an HTTP status.

A feed that answered an HTTP error, or could not be fetched for another reason, MUST be reported as temporarily unavailable, not as a feed that could not be parsed. A rate limit and a blocked address are the exceptions: they are reported as such. This applies to a feed the pasted page declares and to the feed found through Apple's lookup service. "Not a parsable feed" MUST be reserved for content that was fetched but could not be parsed.

#### Scenario: No feed found
- **WHEN** the pasted page declares no feed, is not a feed itself, and none of the common feed locations returns a feed
- **THEN** the system reports that no supported feed was found at that URL

#### Scenario: Page refused and no feed found
- **WHEN** the pasted page answers HTTP 403, and none of the common feed locations on the same site returns a feed
- **THEN** the system reports that the site refused the request (HTTP 403), and suggests pasting the site's feed URL

#### Scenario: Declared feed unavailable
- **WHEN** the pasted page declares a feed, and fetching that feed answers HTTP 404
- **THEN** the system reports that the site's feed is temporarily unavailable (HTTP 404), and does not say that the feed could not be parsed

#### Scenario: Declared feed cannot be fetched
- **WHEN** the pasted page declares a feed, and fetching that feed times out
- **THEN** the system reports that the site's feed is temporarily unavailable without naming an HTTP status, and does not say that the feed could not be parsed

#### Scenario: Apple Podcasts feed unavailable
- **WHEN** Apple's lookup service returns a feed URL for the pasted Apple Podcasts URL, and fetching that feed answers HTTP 404
- **THEN** the system reports that the feed is temporarily unavailable (HTTP 404), and does not preview another feed found elsewhere on that site

#### Scenario: Duplicate source
- **WHEN** the identified feed URL matches an already saved source
- **THEN** the system reports the duplicate and names the existing source

### Requirement: Confirm and save a source
The system SHALL save a source only after the user confirms a preview. On saving, it MUST record the feed's current entries. Entries published within the last 7 days, up to the 5 most recent, MUST be marked as new for the next digest. All other current entries, including entries without a publish date, MUST be marked as existing so they never appear in a digest. Both limits are configurable instance settings.

#### Scenario: Confirm a feed with old and recent entries
- **WHEN** the user confirms a feed with 2 entries from the last 7 days and 10 older entries
- **THEN** the source is saved, the 2 recent entries will appear in the next digest, and the 10 older entries never will

#### Scenario: Confirm a feed with many recent entries
- **WHEN** the user confirms a feed with 8 entries from the last 7 days
- **THEN** only the 5 most recent of them are marked as new

### Requirement: List and delete sources
The system SHALL list saved sources with their title, feed URL, and the outcome and time of their most recent check. When that check failed, and was not rate limited, the list MUST also return its error; otherwise the error MUST be empty. The system SHALL let the user delete a source. Deleting a source MUST NOT delete digests that were already saved.

#### Scenario: Delete a source
- **WHEN** the user deletes a source that appeared in earlier digests
- **THEN** the source no longer appears in the list and earlier digests still open with their items and links

#### Scenario: Last check failed
- **WHEN** a source's most recent check failed with the error "The source could not be fetched."
- **THEN** the list returns that source with its outcome "failed" and that error

#### Scenario: Last check rate limited or fine
- **WHEN** one source's most recent check was rate limited, and another's found new items
- **THEN** the list returns no error for either source

### Requirement: Fetch user-supplied URLs safely
The system MUST refuse to fetch URLs whose host resolves to private, loopback, link-local, or cloud-metadata addresses, including when such an address is reached through a redirect. The system MUST connect only to an address that passed this check, so a host whose DNS answer changes after the check (DNS rebinding) cannot reach such an address. Connecting to the checked address MUST NOT change how the request names the host: HTTPS certificates are still verified for the URL's host name, and the request still names that host. The only exception is the RSSHub origin the instance configures for Bilibili uploaders: requests for an uploader to exactly that origin are allowed to reach a private or loopback address, and nothing they redirect to is, as the `bilibili-uploaders` capability describes. Fetches MUST time out and MUST stop reading responses above a size limit. Feed documents SHALL use their own configurable limit (default 32 MB). All other responses, such as article pages and transcripts, SHALL use a 5 MB limit.

#### Scenario: Internal address
- **WHEN** the user pastes a URL whose host resolves to a loopback or private network address
- **THEN** the system refuses to fetch it and reports that the address is not allowed

#### Scenario: Redirect to an internal address
- **WHEN** a public URL redirects to a cloud-metadata or private address
- **THEN** the system stops at the redirect and reports that the address is not allowed

#### Scenario: DNS answer changes after the check
- **WHEN** a host first resolves to a public address and then, when the connection is opened, to a loopback or private address
- **THEN** the system does not connect to that address and reports that the address is not allowed

#### Scenario: Slow or oversized response
- **WHEN** a server does not respond within the timeout or sends more than the size limit
- **THEN** the fetch fails with a timeout or size error instead of hanging

#### Scenario: Large podcast feed
- **WHEN** a feed document is 6 MB and the feed limit is the default 32 MB
- **THEN** the feed is fetched and previewed, while a 6 MB article page or transcript still fails with a size error

#### Scenario: Confirm a large feed after the preview expired
- **WHEN** the user confirms a 6 MB podcast feed after its preview is no longer reusable
- **THEN** the feed is fetched again with the feed limit and the source is saved

#### Scenario: Pasting the RSSHub address for another route
- **WHEN** RSSHub is configured at `http://localhost:1200`, and the user pastes `http://localhost:1200/github/repos/example`
- **THEN** the system refuses it as an address that is not allowed, because only Bilibili uploader requests are allowed to reach the configured origin's private address

### Requirement: Identify CatchUp in outgoing requests
Every request CatchUp makes to a source SHALL carry a User-Agent that names CatchUp, its version, and the project URL. When the instance configures a contact, the User-Agent MUST include it.

#### Scenario: Default User-Agent
- **WHEN** CatchUp fetches a page, feed, or article with no contact configured
- **THEN** the request's User-Agent starts with `CatchUp/` and contains the project URL

#### Scenario: Configured contact
- **WHEN** the instance sets a contact such as `by /u/example`
- **THEN** the User-Agent of every request includes that contact

### Requirement: Honor rate limits when fetching
When a source responds with HTTP 429, or 503 with a `Retry-After` header, the system SHALL wait and retry once if the requested delay is at most 10 seconds and fits within the fetch deadline. Otherwise it MUST stop without retrying and report that the source is rate limited, including the suggested wait when the server provided one. Both `Retry-After` forms (seconds and HTTP date) MUST be understood.

#### Scenario: Short wait requested
- **WHEN** a source answers 429 with `Retry-After: 3` and then succeeds
- **THEN** the system waits about 3 seconds, retries once, and the fetch succeeds

#### Scenario: Long wait requested
- **WHEN** a source answers 429 with `Retry-After: 120`
- **THEN** the system does not wait, makes no further request to it, and reports the source as rate limited with a suggested wait of about 120 seconds

#### Scenario: No wait given
- **WHEN** a source answers 429 without a `Retry-After` header
- **THEN** the system does not retry and reports the source as rate limited

#### Scenario: Rate limited while adding a source
- **WHEN** a preview or confirm request is rate limited
- **THEN** the user sees a "rate limited, try again later" message that differs from other fetch errors

### Requirement: Reuse a recent preview on confirm
When the user confirms a source within 10 minutes of previewing it, the system SHALL use the feed content fetched during the preview instead of fetching the feed again. After that window, or when no preview content is available (e.g. after a restart), confirm MUST fetch the feed as before.

#### Scenario: Confirm right after preview
- **WHEN** the user previews a feed and confirms it a few seconds later
- **THEN** the source is saved without another request to the feed URL

#### Scenario: Confirm after the window
- **WHEN** the user confirms more than 10 minutes after the preview
- **THEN** the system fetches the feed again before saving

### Requirement: A built-in source for pages saved from the browser
The system SHALL keep pages saved from the browser under one built-in source, "Saved from browser", created when the first page is saved. It MUST NOT be previewed or confirmed like a feed, and it MUST NOT be checked as one. Deleting it MUST remove its waiting pages, and saved digests MUST remain available.

#### Scenario: First page saved
- **WHEN** the user saves a page from the browser for the first time
- **THEN** the "Saved from browser" source appears on the Sources page, with one page waiting

#### Scenario: Delete the built-in source
- **WHEN** the user deletes "Saved from browser" while a page is waiting
- **THEN** the waiting page is removed, and earlier digests still show the pages they delivered
