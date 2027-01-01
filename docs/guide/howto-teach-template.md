# Teach a template by example

Show ShinyDoc a few comments you like, and AI writes the [template](howto-customise-template.md) that makes them. After that,
**Document This** writes such comments **without AI**.

> **In VS Code:** **Solution Settings...** is behind the **ShinyDoc icon in the left bar**.

## One example

**You show** two properties, with the comment each should get:

| Property | The comment you type |
|---|---|
| `TrackingNumber` | `<summary>Holds the tracking number.</summary>` |
| `DeliveryDate` | `<summary>Holds the delivery date.</summary>` |

**AI writes** the sentence behind them. An example of a result (yours can differ): `Holds [the name].`

**You get** the same kind of comment on every other property. `TotalWeight` becomes:

```csharp
/// <summary>
/// Holds the total weight.
/// </summary>
public decimal TotalWeight { get; set; }
```

## Steps

1. Open **Solution Settings ▸ Templates**, pick the kind of code, for example **Property**, and choose **Teach by
   example...**.
2. **Examples:** one to five elements of that kind, with the comment each should get. ShinyDoc suggests some that are well
   documented. **Add an example** adds the next one, the bin removes one. Change the comments until they read the way you
   want.
3. **Template:** AI writes the template, and ShinyDoc runs it on your examples to check it. The badges say whether it
   **compiles**, how many examples it **reproduces**, and its **revision**. Below them, each example says:
   - **reproduced**: the template writes exactly your comment;
   - **differs**: the lines show what is different;
   - **could not run**: with the reason.

   Notes say, for example, why one example cannot be made exactly, and which AI wrote the template.
4. **Try it on more:** what the template writes for 10 to 20 others. Those that look wrong are marked.
5. **Refine:** say what to change, for example *"use 'Determines whether' for Is methods"*. You see the template and your
   examples before and after.
6. **Use this template** puts it on the **Templates** page. Choose **Save** there to keep it.

![The template checked on your examples](images/dialog-teach-template-checks.png "Two examples come out as you typed them; the third shows what differs")

![Refining the template](images/dialog-teach-template.png "Refine: the template and your examples, before and after")

## Good to know

- **It replaces one text:** the one of the template's last rule, which is for everything no other rule fits. Your other rules
  stay.
- **Changed your mind?** **Bring back the text before** takes the new text away again. After a save, **Earlier versions** has
  the one before.
- **To change it by hand,** use it first, then edit it on the page ([how](howto-customise-template.md#edit-a-template)).
- **If something goes wrong,** for example the AI cannot be reached, the bottom of the dialog says so. Nothing is saved.
- **What was sent** stands at the bottom too: **Sent ...** opens the details.
