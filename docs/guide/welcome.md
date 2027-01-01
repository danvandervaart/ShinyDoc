# Set up AI

Here you choose which AI writes comments for you, and how it should phrase them. One small screen, **Turn on AI**, does it.

> **In VS Code:** click **ShinyDoc** in the status bar, or choose **Set Up AI...** behind the **ShinyDoc icon in the
> left bar**.

**For example:** choose **Claude**, pick **Short and plain** and choose **Turn on AI**. From then on AI
writes a short comment when you type `///` above a method.

The screen opens the first time ShinyDoc starts, and when you use an AI command while AI is off. Open it
again any time from **Extensions ▸ Shiny Doc ▸ Set Up AI...**: once AI is on, it is called **Set up AI**, and **Save** keeps
what you changed.

The first line of **Extensions ▸ Shiny Doc** says whether AI is on. Choosing it opens this screen, too.

| Dot | The line | Meaning |
|---|---|---|
| Green | **AI is on: Claude** | Ready to use. |
| Amber | **Sign in to Claude** | You chose this AI, but nobody is signed in. |
| Amber | **Claude is not installed** | You chose this AI, but its program is missing. |
| Grey | **AI is off** | No AI is chosen, or it is not allowed for the open solution. |

With the other AI the line says **GitHub Copilot** instead of Claude.

![Turn on AI](images/dialog-welcome.png "Which AI, and how it should phrase your docs")

- **Which AI?** **Claude** or **GitHub Copilot**, each with your own sign-in.
- **Model**. Leave it as it is, or pick another one ([more](#the-model)).
- **How should it phrase your docs?** Optional. Pick **Short and plain**, **Detailed** or **Like the .NET docs**, change
  the text, or say it in your own words. It goes with every AI request. It changes the wording only: the summary,
  parameters, return value and exceptions are always written.

**Not now** changes nothing: everything except the AI features works, and your templates write the comments.

**Document with AI...** asks the same questions in its own popup while AI is off; its button is **Turn on AI and
document**. Once AI is on, choose **Change** in that popup to answer differently.

You find the AI and its model again in [Settings](settings.md), under **AI**, and the phrasing in
[Solution Settings](solution-settings.md#comments), under **Comments ▸ How your docs should read**.

## The model

The list under **Model** has the models your own account has with the AI, as the AI itself names them. **For example:** pick
**Opus 5.5** to stay with that version when a newer one comes out.

- The first one is **recommended**, and the line beside it says which model that is now, such as **Now Opus 5.6**. With
  Claude it is **Newest Opus**: a newer version is used as soon as Claude has it. With GitHub Copilot it is
  the newest Opus of your plan, or the newest Sonnet when the plan has no Opus.
- A model that is not in the list can be typed, by name (**Opus 5.5**) or by id (**claude-opus-5-5**).
- Each AI keeps its own model, also while you use the other one.
- When the AI no longer has your model, ShinyDoc says so, and goes on with the recommended one.

You find the list in **Settings ▸ AI ▸ Model** too; there it counts once you choose **Save**. ShinyDoc asks the AI for the list
when you open it. That sends no code and uses none of your plan.

## Sign in

You sign in to the AI with your own account, once on this computer. For example, choose **Sign in** beside **Claude**, pick
**Claude subscription** and finish in your browser. ShinyDoc then says who is signed in.

What stands beside each AI:

- **Signed in as name@example.com (Claude Max)**: the account and its plan. Nothing to do. **Reauthorize** beside it signs in again, or with another account.
- **Not signed in**: choose **Sign in**. For Claude, pick your kind of account first: **Claude subscription (Pro, Max,
  Team or Enterprise)** or **Anthropic Console (pay per use)**. The AI's own sign-in window opens, and your browser with
  it. When you are done and that window closes, ShinyDoc shows who is signed in, and **Turn on AI** is one click.
  Changed your mind? Choose **Stop waiting**.
- **Not installed**: **Get Claude Code** opens its official install page. GitHub Copilot can also be missing the
  program that signs you in; **Get GitHub Copilot CLI** opens the page for that one. Come back to ShinyDoc when it is installed: the
  state changes by itself.
- **Ready to set up** (GitHub Copilot, the first time): turn it on as it is. With your first request ShinyDoc asks to fetch the
  part it needs, about 100 MB from GitHub, and offers **Sign in** if you are not signed in.

The sign-in is between you and the AI's own program. ShinyDoc never sees, stores or logs your password, a key or a
token; it only asks that program who is signed in.

Later you find the same in **Settings ▸ AI ▸ Account**. When an AI command fails because nobody is signed in, its message
has a **Sign in** button, and ShinyDoc goes on where it stopped.

## What is sent

The code you document goes to the AI you choose, with your own sign-in. Secrets are blanked first, and there is no
telemetry. Turning AI on allows this for the solution that is open; any other solution asks once before its code is sent.
