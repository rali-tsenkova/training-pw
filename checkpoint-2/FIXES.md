# Fixes · Checkpoint 2

Fill in one section per broken test. Two or three sentences each are enough.

## Broken test 1 · `tests/broken/login-header.spec.ts`

**What I saw (the error):**
First login button was ressolved 6 times, so we need another slector.
Second witout waitForTimeout banner can not be asserted visible.

**Root cause (why it failed):**
Not good egnouf locator for login button.
Using waitForTimeout.

**Fix (what I changed and why this is the right fix):**
Change Login button locator to be specific for the button, so it is available on each run.
Using await expect locator to be visible, so it first waits for the element and then assert it is visible.

## Broken test 2 · `tests/broken/my-requests.spec.ts`

**What I saw (the error):**
Successfull submit element is resolved to 2 elements, so we need to avoid strict mode.
Title is undefined in the second test.

**Root cause (why it failed):**
Successfull submit element should be located with other selector.
Title is defined in the other test, so the second test depends on the first.

**Fix (what I changed and why this is the right fix):**
Successfull submit element is located by its test ID.
Second test needs to be independant, so we need to create new request into the test and interact with it. 
