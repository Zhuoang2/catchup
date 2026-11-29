## MODIFIED Requirements

### Requirement: Preview an X account
When the pasted address is an X account address, the preview SHALL look the account up through the X API, and show:
- the account's display name, `@username`, and profile address;
- the kind "X account", and that posts are read through the X API with the user's token;
- up to five of the account's recent posts, without retweets or replies, each with the start of its text, its link, and its time.

The preview MUST make at most one account lookup and read at most five posts. Previewing MUST NOT save anything.

The system SHALL tell the user why an X account cannot be added:
- no X token is saved: that an X token is needed, with a way to paste one in place. The API reports "X token needed."; the Sources page explains it in a notice with the token field (see "Ask for the X token where it is needed" in `user-interface`);
- X rejected the token;
- the account does not exist, or is suspended;
- the account is protected, because its posts cannot be read with an app-only token;
- X is rate limiting requests, with when to try again;
- the account is already followed.

#### Scenario: Preview with a saved token
- **WHEN** a token is saved and the user pastes `https://x.com/simonw`
- **THEN** the preview shows the account's name, `@simonw`, the kind "X account", and up to five recent posts

#### Scenario: No token yet
- **WHEN** no X token is saved and the user pastes an X profile address
- **THEN** the system reports that an X token is needed, offers a field to paste the token, and saves nothing

#### Scenario: Protected account
- **WHEN** the account is protected
- **THEN** the preview reports that protected accounts cannot be followed, and saves nothing

#### Scenario: Rejected token
- **WHEN** X answers the lookup with 401
- **THEN** the system reports that X rejected the token, and says to replace it in Settings
