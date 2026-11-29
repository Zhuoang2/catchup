## MODIFIED Requirements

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
