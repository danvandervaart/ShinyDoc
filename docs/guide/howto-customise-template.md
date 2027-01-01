# Customise a template

A template holds the sentences ShinyDoc writes while AI is off, or when you take the tick from **Use AI**. There is one for each kind of code:
methods, properties, classes and so on. Change a sentence, and new comments use it.

> **In VS Code:** **Solution Settings...** is behind the **ShinyDoc icon in the left bar**; **Edit the Template for
> This** is under right-click ▸ **ShinyDoc**.

## One example

**1. Your code.** A method without a comment:

```csharp
public decimal CalculateWeight(Parcel parcel)
```

**2. The sentence.** On the **Templates** page, **Method** has this sentence under **Normally**:

> [What it does].

The words in `[brackets]` come from your code: here, from the name `CalculateWeight`. The other words are yours to change.
Type some behind the bracket:

> [What it does] for the shipping desk.

The line below the box shows at once how it reads: *For example: Calculates the weight for the shipping desk.*

**3. The comment.** Choose **Save**, put the caret on the method and press **Ctrl+Shift+D**:

```csharp
/// <summary>
/// Calculates the weight for the shipping desk.
/// </summary>
/// <param name="parcel">The parcel.</param>
/// <returns>The weight.</returns>
public decimal CalculateWeight(Parcel parcel)
```

Every method you document from now on gets the new sentence. Comments you already have stay as they are.

## Edit a template

1. Open **Extensions ▸ Shiny Doc ▸ Solution Settings...** and choose **Templates**. Or right-click the code and choose
   **Shiny Doc ▸ Edit the Template for This**: it opens the template that writes this comment.
2. Pick the kind, for example **Property**.
3. Change a sentence.
4. Choose **Try it on my code** to see what it writes for your own code. Nothing is changed yet.
5. Choose **Save**.

![Templates](images/solution-templates.png "The kinds of code on the left; the sentences of the selected one on the right")

A bracket is one piece. Leave it as it is, move it or take it out, but don't change the words inside it. A capital in the
bracket gives a capital in the comment: `[What it does]` writes *Calculates*, `[what it does]` writes *calculates*.

### Async methods

Some kinds have more than one sentence. A method that can be awaited gets the one under **Async methods**.

**1. Your code:**

```csharp
public Task<Shipment> SendParcelAsync(Parcel parcel, CancellationToken cancellationToken)
```

**2. The sentence.** ShinyDoc's own is `Asynchronously [what it does].` Change it:

> [What it does] without blocking the caller.

**3. The comment.** Its summary was *Asynchronously sends the parcel.* Now it is:

```csharp
/// <summary>
/// Sends the parcel without blocking the caller.
/// </summary>
```

### Tests

A method marked as a test, for example with `[Fact]`, `[Test]` or `[TestMethod]`, gets the sentence under **Tests**.

**1. Your code:**

```csharp
[Fact]
public void EmptyParcelIsRefused()
```

**2. The sentence.** ShinyDoc's own is `Tests that [what the name says].` Change it:

> Checks that [what the name says].

**3. The comment:**

```csharp
/// <summary>
/// Checks that [empty parcel is refused].
/// </summary>
```

Here the brackets stay in the comment. ShinyDoc took the words straight from the name, so read them, make them a good
sentence and delete the brackets.

## A rule for a special case

**Add a rule** gives some of your code its own sentence. For example: every method whose name starts with *Load* reads from
the database, and the comment should say so.

**1. Your code:**

```csharp
public Shipment LoadShipment(string trackingNumber)
```

**2. The rule.** Pick **Method**, choose **Add a rule** and fill in three boxes:

| Box | Type |
|---|---|
| **Rule** | `Load methods` (a name for you to recognise it) |
| **Is for** | `name starts with Load` |
| **Normally** | `[What it does] from the database.` |

**3. The comment.** After **Save**, the summary is no longer *Loads the shipment.* but:

```csharp
/// <summary>
/// Loads the shipment from the database.
/// </summary>
```

`CalculateWeight` does not start with *Load*, so it keeps its sentence.

- **The first rule that fits writes the comment.** The arrows beside the list move a rule up or down. The last rule is for
  everything else.
- **A new rule starts as a copy** of the rule you had selected, with all its sentences. If you also have async *Load*
  methods, change **Async methods** in the rule too.
- **Other things to type in Is for:** `returns void`, `type is bool`, `access is public`, `is static`. Join two with `and`:
  `name starts with Load and returns value`.

## Add a rule by describing it

**Describe a rule...** lets AI write the rule. You say in your own words what you want.

**1. Your code:**

```csharp
public bool IsDelivered { get; set; }
```

**2. What you say.** Choose **Describe a rule...** and type, for example:

> The comment of a Boolean property starts with "True when"

AI proposes a rule, and you see what it does to your own code before you take it. An example of a proposal (yours can
differ):

| | |
|---|---|
| For | Boolean properties |
| How many | Matches 23 elements in this solution |
| `Shipment.IsDelivered`, before | Gets or sets a value indicating whether the shipment is delivered. |
| `Shipment.IsDelivered`, with the rule | True when the shipment is delivered. |

Not quite right? Say what to change, for example *only public properties*, and choose **Refine**.

**3. The comment.** Choose **Add the rule**. It stands on the page, before the other rules. Choose **Save** to keep it. From
then on **Document This** writes, without AI:

```csharp
/// <summary>
/// True when the shipment is delivered.
/// </summary>
```

![Adding a rule by describing it](images/dialog-add-rule.png "A proposal: what the rule is for, what it writes, and your own code before and after")

## Teach by example

**Teach by example...** goes the other way round: you show comments you like, and AI finds the sentence behind them.

**1. Your code, with the comments you want:**

| Property | The comment you type |
|---|---|
| `TrackingNumber` | `<summary>Holds the tracking number.</summary>` |
| `DeliveryDate` | `<summary>Holds the delivery date.</summary>` |

**2. The sentence.** AI writes a template from them, and ShinyDoc checks that it gives your comments back. An example of a
result:

> Holds [the name].

**3. The comment.** Choose **Use this template**, then **Save**. A property AI never saw, `TotalWeight`, gets:

```csharp
/// <summary>
/// Holds the total weight.
/// </summary>
```

All the steps: [Teach a template by example](howto-teach-template.md).

## Whole template

**Sentences** has what most people change. **Whole template**, beside it, has the rest of the comment too: parameters, return
value, exceptions and remarks. For example, the text for a cancellation token.

**1. Your code:**

```csharp
public Task<Shipment> SendParcelAsync(Parcel parcel, CancellationToken cancellationToken)
```

**2. The template.** Pick **Method**, choose **Whole template** and find these two lines:

```text
{{ else if p.role is cancellation }}
The token to monitor for cancellation requests.
```

Change the second one to `Stops the work when it is cancelled.`

**3. The comment.** After **Save**, that line of the comment is:

```csharp
/// <param name="cancellationToken">Stops the work when it is cancelled.</param>
```

What stands in `{{ }}` comes from your code, or decides which line is written. **How to write a template**, below the box, lists
all of it. If something is wrong, a red line says what.

## For the solution or for all yours

**Applies to**, at the top of the page, says who gets your change:

- **This solution:** everyone who works on it. It is saved in the `.shinydoc` folder; commit that with your code.
- **All my solutions:** only you, in every solution that has no template of its own.

## Undo a change

- **Discard changes** puts back what was saved last.
- **Earlier versions** shows what you saved before. Choose **Show** beside one, then **Save**.
- **Back to ShinyDoc's own** drops your version.

## Switch a kind off

The switch beside a kind turns it off: ShinyDoc then writes no comments for it. For example, switch **Field** off when you don't
comment fields. **File header** and **Namespace** start switched off.

## Words the templates use

ShinyDoc makes words of your names: `CustomerId` becomes *the ID of the customer*. **Solution Settings ▸ Comments ▸ Words** has
two lists for it: **Short forms** and **Prefixes to ignore in names** ([word lists](solution-settings.md#word-lists)). Your
company name, for file headers, is under **Templates ▸ File header**.
