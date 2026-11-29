# model-settings Specification

## Purpose
Lets the instance owner connect CatchUp to a model provider of their choice, either an OpenAI-compatible API or Anthropic's API, verify the connection, and choose a model, while keeping the API key protected.

## Requirements

### Requirement: Test the connection and list models
The system SHALL let the user test a configuration, whether or not one is saved. A successful test MUST return the provider's available model IDs so the user can pick one. The system MUST NOT rely on a hard-coded model list. The test request itself MUST NOT change the saved configuration; Settings saves the tested configuration in a separate step after a successful test (see "Save the model settings after a successful test"). For the Anthropic provider, the model IDs come from Anthropic's model list, in the order it gives, except that `claude-opus-5-5` MUST be listed first when Anthropic lists it, so that a first setup selects it.

#### Scenario: Valid credentials
- **WHEN** the user tests a configuration with a valid base URL and key
- **THEN** the system reports success and returns the provider's model IDs

#### Scenario: Invalid key
- **WHEN** the provider rejects the key
- **THEN** the system reports that the API key was rejected, without exposing the key

#### Scenario: Unreachable provider
- **WHEN** the base URL cannot be reached or does not answer within 15 seconds
- **THEN** the system reports a connection error that names the base URL

#### Scenario: Anthropic lists its models
- **WHEN** the user tests an Anthropic configuration, and Anthropic lists `claude-sonnet-5-5`, `claude-opus-5-5`, and `claude-haiku-5-5`, in that order
- **THEN** the test returns `claude-opus-5-5`, `claude-sonnet-5-5`, and `claude-haiku-5-5`, in that order

### Requirement: Protect the stored API key
The system MUST store the API key encrypted, using a secret supplied through the instance's environment. The system MUST NOT return the key through any API response or write it to logs. It MAY return only the key's last four characters.

#### Scenario: Reading settings
- **WHEN** any client reads the model settings
- **THEN** the response contains no full API key, only whether a key is set and its last four characters

#### Scenario: Missing instance secret
- **WHEN** the user tries to save an API key and the instance secret is not configured
- **THEN** the system refuses to save and explains how to set the secret

### Requirement: Never send the stored key to a different provider address
The system MUST use the stored API key only with the stored provider and base URL. A save or connection test that changes the provider or the base URL MUST include a new API key.

#### Scenario: Base URL changed without a key
- **WHEN** a key is stored for one base URL and the user saves or tests a different base URL without entering a key
- **THEN** the request is refused with a message asking for the API key, and no request is sent to the new address

#### Scenario: Provider changed without a key
- **WHEN** a key is stored for an OpenAI-compatible provider, and the user saves or tests the Anthropic provider without entering a key
- **THEN** the request is refused with a message asking for the API key, no request is sent to Anthropic, and the saved configuration is unchanged

### Requirement: Accept requests only for allowed hosts
The system MUST reject HTTP requests whose Host header is not in the instance's configured list of allowed hosts. By default, the list contains only local addresses.

#### Scenario: Request for an unknown host
- **WHEN** a request arrives with a Host header that is not in the allowed list
- **THEN** the system rejects it without performing the requested action

### Requirement: Report provider errors meaningfully
When a model call fails, the system SHALL distinguish authentication failure, insufficient balance, rate limiting, and temporary provider errors, and show the user a message suited to each. For the Anthropic provider, a rejected request because the account reached its spend limit counts as insufficient balance and is not retried, and an overloaded answer (HTTP 529) counts as a temporary provider error.

#### Scenario: Insufficient balance
- **WHEN** the provider responds that the account balance is insufficient
- **THEN** the user sees a message saying the provider account has insufficient balance

#### Scenario: Anthropic spend limit reached
- **WHEN** Anthropic answers HTTP 429 with the error code `enforced_spend_limit_reached`
- **THEN** the call is not retried, and the user sees the insufficient-balance message

### Requirement: Learn the model's context window
At the start of a digest run, when the saved configuration has no recorded context window, the system SHALL ask the provider's model list once. When that list reports a context window for the entry whose ID equals the selected model ID, the system SHALL record it with the configuration. Only a positive integer is a valid context window. Later runs MUST reuse the recorded value without asking again. Changing the provider, the base URL, or the model ID MUST clear the recorded value. For the Anthropic provider, the context window is the maximum number of input tokens that Anthropic's model list reports for the model. A missing or invalid value MUST NOT block saving or running; it means the context window is unknown.

#### Scenario: Provider reports a context window
- **WHEN** a run starts and the provider lists the selected model with a context window of 1,000,000 tokens
- **THEN** the run uses that context window, the configuration records it, and the next run does not ask the provider again

#### Scenario: Provider reports none
- **WHEN** the provider's model list has no context window for the selected model
- **THEN** the run treats the context window as unknown and still completes

#### Scenario: Invalid value
- **WHEN** the provider lists the selected model with a context window of `"12"` (a string) or `true`
- **THEN** the context window is treated as unknown

#### Scenario: Model changed
- **WHEN** the user saves a different model ID
- **THEN** the recorded context window is cleared and the next run asks the provider again

#### Scenario: Provider changed
- **WHEN** a context window is recorded, and the user saves the Anthropic provider with a new key and the same model ID
- **THEN** the recorded context window is cleared, and the next run asks Anthropic's model list

### Requirement: Refuse write requests from other sites
The system MUST refuse any request that changes data or starts work (`POST`, `PUT`, `PATCH`, or `DELETE`) when a browser sent it from a page on another origin, and MUST perform none of the requested action. A request counts as coming from another origin when either holds:
- its `Origin` header is `null`, is not an http or https origin, or names a different host or port than its `Host` header;
- its `Sec-Fetch-Site` header is `cross-site` or `same-site`.

A page on another port of the same machine is another origin. Requests from CatchUp's own pages, and requests that carry neither header (such as command-line tools), are accepted as before. Read-only requests are not affected.

A request that carries a valid browser connection token (see the `browser-extension` capability) MUST be accepted for the extension's operations, even when it comes from the extension's origin. These are: previewing and saving a source; saving, listing, and removing pages saved from the browser; and saving the X API token when none is saved. A token MUST NOT allow any other request that changes data or starts work. A request with an invalid or disconnected token MUST be refused, and MUST perform none of the requested action.

#### Scenario: Another site tries to start a digest run
- **WHEN** a page on another site submits a form to CatchUp's digest-run address, while a model is configured
- **THEN** the request is refused, and no digest run starts

#### Scenario: Another local app writes to CatchUp
- **WHEN** a page served from `http://localhost:3000` sends a request that changes CatchUp's settings on port 8000
- **THEN** the request is refused, and the settings are unchanged

#### Scenario: CatchUp's own pages
- **WHEN** the user saves settings, previews or deletes a source, or starts a run from CatchUp's own pages
- **THEN** the requests are accepted as before

#### Scenario: Command-line tools
- **WHEN** a request without `Origin` or `Sec-Fetch-Site` headers changes data, for an allowed host
- **THEN** it is accepted as before

#### Scenario: Deployed behind a domain
- **WHEN** CatchUp is served at `https://catchup.example.org` through a proxy that passes the browser's `Host` header, and that host is allowed
- **THEN** its own pages can save settings

#### Scenario: Connected extension saves a page
- **WHEN** the connected extension saves a page, sending its token from its own origin
- **THEN** the page is saved

#### Scenario: Disconnected token
- **WHEN** a request carries a token whose browser was disconnected
- **THEN** it is refused, and nothing is saved

#### Scenario: Token used for another write
- **WHEN** a request with a valid token tries to change CatchUp's settings
- **THEN** it is refused, and the settings are unchanged

#### Scenario: Connected extension saves the first X token
- **WHEN** no X token is saved, and the connected extension sends one with its token
- **THEN** the X token is saved

#### Scenario: Connected extension tries to replace the X token
- **WHEN** an X token is saved, and the connected extension sends another one with its token
- **THEN** it is refused, and the saved X token is unchanged

### Requirement: Refuse to be shown inside other sites' pages
Every response from CatchUp's server MUST tell the browser not to show it inside a frame, with both `X-Frame-Options: DENY` and `Content-Security-Policy: frame-ancestors 'none'`. This covers:
- CatchUp's pages and the files they load, including the offline page, the service worker, and the manifest;
- API responses;
- error responses, including refused requests and internal errors.

A page on another site, or on another local port, therefore cannot show CatchUp inside its own page, and cannot trick the user into clicking CatchUp's controls there. Those clicks would otherwise be accepted as coming from CatchUp's own pages. The policy MUST restrict only framing. Pages, the installed app, the offline page, and the browser extension MUST work as before, and each response MUST keep its status, content type, and body.

#### Scenario: Another site frames CatchUp
- **WHEN** a page on another site embeds CatchUp's address in a frame
- **THEN** the browser does not show CatchUp in that frame, so no click on that page reaches CatchUp's controls

#### Scenario: Pages and files
- **WHEN** a browser requests `/`, a client route such as `/digests/3`, `/offline.html`, `/sw.js`, `/manifest.webmanifest`, or a file under `/assets/`
- **THEN** each response carries both headers, with the same status, content type, and body as before

#### Scenario: API and error responses
- **WHEN** a client requests an API address, an unknown API address, or an address under a host that is not allowed, or sends a write that is refused as cross-site, or a request that fails with an internal error
- **THEN** each response carries both headers, with the same status and body as before

#### Scenario: Installed app and offline page
- **WHEN** the user opens the installed app, and later opens it while CatchUp is not running
- **THEN** the app opens as before, and the offline page is shown as before

### Requirement: Save the model settings after a successful test
In Settings, a successful **Test connection** SHALL save the configuration that was tested, without the user clicking **Save**:
- It saves the provider, the base URL and, when the user entered one, the API key, as they were when the test started.
- It saves the selected model when the provider lists it. Otherwise the first listed model is selected and saved.
- The page MUST say what was saved, naming the key only by its last four characters. When the first listed model replaced the selection and other models are listed, the message MUST say that choosing another model changes it.
- A failed test MUST NOT save anything.
- When the provider lists no models, nothing is saved, and the page says so.
- When saving fails after a successful test, the page MUST say that the connection worked but nothing was saved, and why.

While the provider, base URL, and key fields match the saved configuration (the provider and base URL are unchanged and no new key is entered), choosing another listed model SHALL save it right away. Model choices made in quick succession MUST be saved one at a time in the order they were made, so the last choice is the one kept. Otherwise a model choice is saved only by the next successful test or by **Save**.

When a key is saved, the key field's hint MUST say that testing a new key saves it. The results of a test, of the automatic save, and of a model choice MUST be shown in the Model provider group next to **Test connection**:
- Success messages, and the message that no models were listed, MUST be announced through a status region that stays on the page.
- Errors that are not tied to the base URL or key field MUST be shown and announced as an alert in the same group, not at the bottom of the page.

**Save** keeps saving all fields, and Digest and YouTube settings are saved only by **Save**.

#### Scenario: First setup is saved by the test
- **WHEN** no model settings are saved, the user pastes a key ending in "3f9a", and a test succeeds with the models "live-a" and "live-b"
- **THEN** the base URL, the key, and the model "live-a" are saved, the page reads "Connection succeeded. Saved key ending in 3f9a with model live-a. Choose another model to change it.", the key field is empty, and the page reads "Saved key ending in 3f9a"

#### Scenario: Main screen after only a test
- **WHEN** a test has saved the model settings, a source exists, and the user opens the main screen without having clicked Save
- **THEN** Generate digest is available, and "Set up your model" is not the primary action

#### Scenario: Testing a new key replaces the saved key
- **WHEN** a key ending in "1234" is saved with the model "saved-model", the user pastes a new key ending in "9999", and a test succeeds with "saved-model" listed
- **THEN** the new key is saved with the model "saved-model", and the page reads "Connection succeeded. Saved key ending in 9999 with model saved-model."

#### Scenario: Test with the saved key
- **WHEN** a key is saved, the key field is empty, and a test succeeds with the saved model listed
- **THEN** the saved key is kept, and the page reads "Connection succeeded. Saved model saved-model."

#### Scenario: Failed test saves nothing
- **WHEN** the provider rejects the key during a test
- **THEN** no save request is sent, the saved configuration is unchanged, and the rejection is shown at the key field

#### Scenario: Provider lists no models
- **WHEN** a test succeeds but the provider lists no models
- **THEN** nothing is saved, and the page reads "Connection succeeded, but the provider listed no models. Nothing was saved."

#### Scenario: Saving fails after a successful test
- **WHEN** a test with a new key succeeds, but saving is refused because the instance secret is not configured
- **THEN** the Model provider group says that the connection succeeded but nothing was saved, and explains how to set the secret, and the key stays in the field

#### Scenario: Choosing another model saves it
- **WHEN** a test has saved the model "live-a", and the user chooses "live-b"
- **THEN** "live-b" is saved with the saved key, and the page reads "Saved model live-b."

#### Scenario: Edited fields wait for a test
- **WHEN** a test has saved the settings, the user then pastes another key or changes the base URL, and chooses another model
- **THEN** nothing is saved until the next successful test or Save

#### Scenario: Quick successive choices
- **WHEN** the user chooses "live-b" and then "live-c" before the first choice has finished saving
- **THEN** the second save starts only after the first has finished, "live-c" is the saved model, and the page reads "Saved model live-c."

#### Scenario: Key hint names the new behavior
- **WHEN** a key is saved and the user opens Settings
- **THEN** the key field's hint reads "Leave empty to keep the saved key. Testing a new key saves it."

### Requirement: Configure the model provider
The system SHALL let the user save a provider configuration consisting of a provider, a base URL, an API key, and a model ID. The provider is one of:
- **OpenAI-compatible**, for APIs that follow OpenAI's Chat Completions format, such as DeepSeek;
- **Anthropic**, for Anthropic's Messages API.

Only one configuration is active at a time. Reads MUST report the provider, the base URL, the model ID, and whether a key is set. When nothing is saved, reads report the OpenAI-compatible provider with the base URL `https://api.deepseek.com`. A configuration saved before providers existed is OpenAI-compatible. A save or connection test that names no provider uses the saved provider, or OpenAI-compatible when nothing is saved. Any other provider value MUST be refused, and nothing is saved.

#### Scenario: Save a configuration
- **WHEN** the user submits the Anthropic provider, a base URL, an API key, and a model ID
- **THEN** the system stores the configuration, and later reads report the provider "anthropic", the base URL, the model ID, and that a key is set

#### Scenario: Update without re-entering the key
- **WHEN** the user changes the model ID and leaves the key field empty
- **THEN** the system keeps the previously stored key

#### Scenario: Configuration saved before the upgrade
- **WHEN** a configuration was saved before providers existed, and the instance is upgraded
- **THEN** reads report the provider "openai_compatible", with the same base URL, model ID, and key

#### Scenario: Save without a provider
- **WHEN** an Anthropic configuration is saved, and a client saves another model ID without naming a provider
- **THEN** the provider stays "anthropic"

#### Scenario: Unknown provider
- **WHEN** a client saves the provider "gemini"
- **THEN** the save is refused with a message asking for a valid provider, and the saved configuration is unchanged

### Requirement: Choose the provider in Settings
The Model provider group in Settings SHALL start with a **Provider** select that offers "OpenAI-compatible" and "Anthropic" and shows the saved provider.
- Choosing a provider other than the saved one MUST set **Base URL** to that provider's default address: `https://api.deepseek.com` for OpenAI-compatible, `https://api.anthropic.com` for Anthropic. It MUST empty the model list until the next successful test, hide the saved-key text, and show the key hint "Enter an API key for this provider."
- Choosing the saved provider again MUST restore the saved base URL, the saved model and its list, and the saved-key text.
- **Base URL** stays editable for both providers.
- The message for an invalid provider address MUST name the selected provider's default address as its example.
- Tests and saves send the selected provider.

#### Scenario: Choose Anthropic
- **WHEN** an OpenAI-compatible configuration with a key ending in "1234" is saved, and the user chooses "Anthropic"
- **THEN** Base URL reads `https://api.anthropic.com`, the Model select reads "Test the connection to list models", "Saved key ending in 1234" is not shown, and the key hint reads "Enter an API key for this provider."

#### Scenario: Back to the saved provider
- **WHEN** the user chooses "Anthropic" and then "OpenAI-compatible" again, without testing
- **THEN** Base URL, the Model select, and "Saved key ending in 1234" show the saved configuration again

#### Scenario: Test a new provider
- **WHEN** the user chooses "Anthropic", pastes a key ending in "7d2e", and a test succeeds with the models `claude-opus-5-5` and `claude-sonnet-5-5`
- **THEN** the provider "anthropic", `https://api.anthropic.com`, the key, and the model `claude-opus-5-5` are saved, and the page reads "Connection succeeded. Saved key ending in 7d2e with model claude-opus-5-5. Choose another model to change it."

#### Scenario: Invalid address for Anthropic
- **WHEN** the selected provider is Anthropic, and Save is refused because the base URL is not a valid address
- **THEN** the Base URL field's message reads "Enter a valid provider URL, such as https://api.anthropic.com."

### Requirement: Choose how much the model reasons
The model configuration SHALL include one Reasoning choice: `default` (Provider default), `low`, or `off`.
- Reads MUST report it. When nothing is saved, and for a configuration saved before this choice existed, it is `default`.
- The OpenAI-compatible provider accepts `default`, `low`, and `off`. The Anthropic provider accepts `default` and `low`. Any other value, and `off` for Anthropic, MUST be refused, and nothing is saved.
- A save that names no Reasoning keeps the saved choice while the provider stays the same. A save that changes the provider and names no Reasoning sets it to `default`.

Every summary, merge, and grouping call of a digest run MUST send the choice that was saved when the run started:
- `default`: no reasoning parameter;
- OpenAI-compatible `low`: `reasoning_effort` set to `"low"`;
- OpenAI-compatible `off`: `reasoning_effort` set to `"none"`;
- Anthropic `low`: `output_config.effort` set to `"low"`, also when the call asks for a fallback model.

No call sends a `thinking` parameter. Listing models, connection tests, and the context-window lookup send no reasoning parameter.

When Reasoning is not `default` and the provider refuses a call with HTTP 400 or 422, the call MUST NOT be retried, and the run MUST fail at once, as for a rejected key: its items stay pending, and the run's message reads "The model provider rejected a request with the Reasoning setting. Choose Provider default in Settings, then generate again." This failure is a configuration error, so the main screen offers checking the settings as the primary action. With `default`, such a refusal is handled like any other provider error.

#### Scenario: Configuration saved before the setting existed
- **WHEN** a configuration was saved before the Reasoning choice existed, and the instance is upgraded
- **THEN** reads report the Reasoning `default`, and a digest run's model calls send no `reasoning_effort` and no `output_config`

#### Scenario: Reasoning off for an OpenAI-compatible provider
- **WHEN** an OpenAI-compatible configuration is saved with Reasoning `off`, and a digest run summarizes an item and groups the topics
- **THEN** every chat completion request of the run contains `"reasoning_effort": "none"`, and none contains `thinking`

#### Scenario: Low reasoning for Anthropic
- **WHEN** an Anthropic configuration with the model `claude-opus-5-5` is saved with Reasoning `low`, and a digest run summarizes an item and groups the topics
- **THEN** every Messages request of the run contains `"output_config": {"effort": "low"}` and asks for a fallback model, and none contains `thinking`

#### Scenario: Provider default sends nothing
- **WHEN** an OpenAI-compatible configuration is saved with Reasoning `default`, and a digest run summarizes an item
- **THEN** the chat completion request contains no `reasoning_effort`

#### Scenario: Off refused for Anthropic
- **WHEN** a client saves an Anthropic configuration with Reasoning `off`
- **THEN** the save is refused with a message asking for a Reasoning choice that the provider supports, and the saved configuration is unchanged

#### Scenario: Save without a Reasoning choice
- **WHEN** an OpenAI-compatible configuration is saved with Reasoning `low`, and a client saves another model ID without naming a Reasoning choice
- **THEN** the Reasoning stays `low`

#### Scenario: Provider changed without a Reasoning choice
- **WHEN** an OpenAI-compatible configuration is saved with Reasoning `off`, and a client saves an Anthropic configuration with a new key and no Reasoning choice
- **THEN** reads report the provider "anthropic" and the Reasoning `default`

#### Scenario: Provider refuses the setting
- **WHEN** Reasoning is `low`, and the provider answers one item's summary call with HTTP 400
- **THEN** that call is made once, the run fails with the message "The model provider rejected a request with the Reasoning setting. Choose Provider default in Settings, then generate again.", its items stay pending, and the main screen offers "Check settings" as the primary action

#### Scenario: Refusal with Provider default
- **WHEN** Reasoning is `default`, and the provider answers one item's summary call with HTTP 400
- **THEN** that item appears with a note that its summary is unavailable, and the run saves the digest

### Requirement: Choose reasoning in Settings
The Model provider group in Settings SHALL show a **Reasoning** select after **Model**. It shows the saved choice.
- Its options are "Provider default" and "Low", and also "Off" while OpenAI-compatible is the selected provider.
- Its hint reads "Less reasoning makes digests faster and cheaper. Summaries and topics may be less careful." followed by "Saved as soon as you choose." while a choice would be saved right away (see below), and by "Saved by the next successful test or by Save." otherwise. The hint is associated with the select for assistive technology.
- Choosing a provider other than the saved one MUST set Reasoning to "Provider default". Choosing the saved provider again MUST restore the saved choice.

Every save from the Model provider group MUST send the Reasoning choice shown when that save starts: the automatic save after a successful test, a model choice, a Reasoning choice, and **Save**. A choice made while a connection test runs is therefore sent by the test's automatic save too. Only when another provider was chosen during the test does that save send the choice shown when the test started, which belongs to the tested provider.

While the provider, base URL, and key fields match the saved configuration, choosing a Reasoning option SHALL save it right away, one save at a time in the order of the choices, together with model choices. The page MUST then read "Saved reasoning: <option>." with the option's label. Otherwise, the choice is saved by the next successful test or by **Save**. Results and errors MUST be shown and announced in the Model provider group, as for model choices; a failed save reads "The reasoning setting was not saved. " followed by the reason.

#### Scenario: Saved choice is shown
- **WHEN** an OpenAI-compatible configuration with Reasoning `off` is saved, and the user opens Settings
- **THEN** the Reasoning select reads "Off", comes after the Model select, offers "Provider default", "Low", and "Off", and is described by the hint

#### Scenario: Anthropic offers no Off
- **WHEN** an OpenAI-compatible configuration with Reasoning `off` is saved, and the user chooses "Anthropic"
- **THEN** the Reasoning select reads "Provider default" and offers only "Provider default" and "Low"

#### Scenario: Back to the saved provider restores Reasoning
- **WHEN** the user chooses "Anthropic" and then "OpenAI-compatible" again, without testing
- **THEN** the Reasoning select reads "Off" again

#### Scenario: Choosing Low saves it
- **WHEN** a configuration is saved with the model "saved-model", and the user chooses "Low"
- **THEN** the save sends the model "saved-model" and the Reasoning `low` with the saved key, and the page reads "Saved reasoning: Low."

#### Scenario: Edited key waits for a test
- **WHEN** the user pastes a new key, chooses "Low", and then a test succeeds
- **THEN** nothing is saved before the test, and the test's automatic save sends the Reasoning `low`

#### Scenario: Choice made during a connection test
- **WHEN** a configuration is saved with Provider default, the user clicks Test connection, and chooses "Low" before the test answers
- **THEN** the test's automatic save sends the Reasoning `low`, and after the user chooses "Anthropic" and then "OpenAI-compatible" again, the select reads "Low"

#### Scenario: Save sends the choice
- **WHEN** the user pastes a new key, chooses "Off", and clicks Save without testing
- **THEN** nothing is saved before Save, and Save sends the Reasoning `off` with the new key
