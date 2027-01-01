# Improve a comment

Ask your AI engine to make an existing comment clearer, more accurate or more consistent. Because the comment is text a
person wrote, every change waits in Review with its reason, and nothing changes until you accept it.

> **In VS Code:** **Improve with AI** is under right-click ▸ **ShinyDoc**. The new comment opens beside the old one,
> with **Apply** and **Discard**.

You need an AI engine ([Getting started](getting-started.md#choosing-an-ai-engine-or-none)).

![An improvement in Review](images/hub-review-improve.png "Each change with its reason; an accuracy change names its fact from the code")

## Steps

1. Put the caret on the member whose comment you want to improve.
2. Choose **Improve with AI** in the light bulb (**Ctrl+.**), or open the Docs hub's **Comment** tab (code window ▸
   **Shiny Doc ▸ Edit Comment**) and choose **Improve**.
3. The proposal opens in the Docs hub's **Review** tab. Each changed part (summary, a parameter, the return value)
   shows the old and the new text and why: *grammar*, *clarity*, *consistency*, *terminology* or *accuracy*. An
   accuracy change names the fact from the code it rests on.
4. **Accept** or **Reject** each part, or select the proposal and press **Enter** to accept it whole.
5. Not quite right? Type an instruction under the proposal ("shorter", "mention thread safety") and choose
   **Regenerate**.

## Make a type's members consistent

On a class, struct, interface, record or enum, choose **Make member comments consistent** (light bulb, or the Comment
tab). The type's documented members are sent together, and wording that should match is proposed in Review, for
example "Sets" for every builder method instead of a mix of "Sets" and "Adds".

## Check before you improve

**Does it still fit?** (light bulb or Comment tab) asks whether the comment still describes the code, without changing
anything. When it does not, its **Improve with Claude (opens in Review)** sends the problems on as the instruction.

## Good to know

- Improvements follow your team's [style guide](howto-style-guide.md).
- An improvement that names no fact from the code for an accuracy change is dropped; the proposal's **Why** says so.
