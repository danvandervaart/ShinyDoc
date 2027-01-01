# Keep code away from AI

Some files must never leave your computer: keys, certificates, customer data, code under a stricter licence. Put them
in the list **Files never sent** and no AI feature sends them, not even as context for another element.

> **In VS Code:** **Settings** is behind the **ShinyDoc icon in the left bar**.

![Files never sent, locked by the team](images/n14-settings-never-send.png "The team's patterns stay; you can add your own")

## Steps

1. Open **Extensions ▸ Shiny Doc ▸ Settings** and choose the **AI** category.
2. Beside **Files never sent**, choose **Edit list**. `**/Secrets/**` is there by default, even before any settings file exists.
3. Type a pattern and press **Enter**:

   | Pattern | Keeps away |
   |---|---|
   | `*.pfx` | That kind of file in every folder |
   | `Keys/` | Every file in any folder named Keys |
   | `src/Billing` | That folder of the solution and everything below it |
   | `C:\Certificates\signing.pfx` | That one file |

4. Choose **Save** at the top right. The list counts from then on.
5. For your whole team, set **Applies to** to **This solution** first, then commit `.shinydoc\settings.json`
   ([Share settings](howto-share-settings.md)). The team's patterns and your own count together; each is changed where it
   was set.

## Other ways to send less

In **Settings ▸ AI**:

- **Hide passwords and keys before sending** (on by default): passwords, keys, tokens and connection strings found in the code
  are replaced before anything is sent. What was sent then says how many were hidden, never their values.
- **What is sent with a request:** **The element and its type's signatures** by default; **The element only** sends less.
- **Ask me before the first request from a solution:** the consent question, once per solution, engine and kind of data.

Ask sends documentation only, unless you choose **Include code** for a session.

A solution's `.shinydoc\shinydoc.json` can limit all of this for everyone, including which engines are allowed
([the solution's AI policy](howto-share-settings.md#the-solutions-ai-policy)). ShinyDoc always applies the stricter
value. **Settings ▸ Team and files ▸ This solution's own rules for AI** says what the file allows.

## Good to know

- **Files to skip** is not the same: it keeps files out of documentation runs, spelling and Health, but is not a
  privacy setting.
- Generated files are not sent as context.
- To check what actually left your computer, see [See and clear what was sent](howto-request-log.md).
