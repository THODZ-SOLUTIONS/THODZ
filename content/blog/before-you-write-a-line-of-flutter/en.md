---
title: 'Before you write a line of Flutter: diagram domains, defer architecture, and break the design'
description: 'Why jumping straight into Clean Architecture or pixel-perfect UI from a Figma handoff creates expensive rework, and a practical pre-code workflow for mobile engineers.'
metaTitle: 'Before you write a line of Flutter'
metaDescription: 'Jumping straight into Clean Architecture or pixel-perfect UI from a Figma file creates rework. A pre-code workflow for Flutter engineers.'
date: 2026-11-22
author: 'Hachem Djefafla'
authorUrl: 'https://hachem-djefafla.netlify.app/'
canonical: 'https://hachem-djefafla.netlify.app/blog/before-you-write-a-line-of-flutter/'
---

A designer hands you a crisp Figma file for a new feature, say a peer-to-peer wallet transfer and receipt flow. Everything looks clean: short user names, round currency numbers, three recent transactions, and a primary action button at the bottom.

At that moment, most mobile engineers make one of two expensive mistakes:

- **Jumping straight into UI.** Building the screens pixel by pixel, only to rewrite the layout two weeks later when real backend payloads, missing avatars, and multi-line errors arrive.
- **Over-engineering architecture on day one.** Creating folders for repositories, use cases, DTOs, mappers, and state notifiers before understanding where the real domain boundaries sit.

In *Mobile System Design*, Tjeerd in ’t Veen highlights a better starting point.

> **The principle**
>
> Treat architecture as the last decision, not the first. Before choosing patterns or writing widgets, understand the problem space well enough to uncover what the mockup is hiding.

## Step 1: Decompose into a domain and component diagram

Instead of opening your IDE to scaffold folders, draw a rough diagram of the domains and components the feature actually touches. Keep implementation details (BLoC vs. Riverpod, Drift vs. Hive) out of it.

For a wallet transfer screen, a five-minute decomposition reveals three distinct domains that a static mockup flattens into one view.

<figure class="post-figure"><div class="post-figure-canvas" dir="ltr"><svg class="post-figure-svg post-figure-svg--wide" viewBox="0 0 900 470" role="img" aria-labelledby="dd-title dd-desc"><title id="dd-title">Wallet transfer: domain and component diagram</title><desc id="dd-desc">Transfer Screen UI depends on three domains. Contacts and Identity uses a local cache and phonebook and can be stale. Wallet and Limits uses a live balance and daily fee rules and must be fresh. Execution and Recovery uses an idempotency key and timeout reconciliation to handle uncertain network state.</desc><defs><marker id="dd-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="dd-arrowhead"></path></marker></defs><rect class="dd-band" x="0" y="0" width="900" height="104" rx="14"></rect><rect class="dd-band" x="0" y="130" width="900" height="168" rx="14"></rect><rect class="dd-band" x="0" y="324" width="900" height="146" rx="14"></rect><text class="dd-layer" x="18" y="22">PRESENTATION</text><text class="dd-layer" x="18" y="152">DOMAINS</text><text class="dd-layer" x="18" y="346">DATA &amp; STRATEGY</text><rect class="dd-box dd-box--ui" x="300" y="32" width="300" height="56" rx="12"></rect><text class="dd-title" x="450" y="66" text-anchor="middle">Transfer Screen UI</text><path class="dd-link" d="M450 88 V118 H162 V168" marker-end="url(#dd-arrow)"></path><path class="dd-link" d="M450 88 V168" marker-end="url(#dd-arrow)"></path><path class="dd-link" d="M450 118 H738 V168" marker-end="url(#dd-arrow)"></path><g><rect class="dd-box dd-box--domain" x="30" y="172" width="264" height="112" rx="12"></rect><text class="dd-title" x="162" y="204" text-anchor="middle">Contacts &amp; Identity</text><text class="dd-sub" x="162" y="228" text-anchor="middle">Who can I pay?</text><rect class="dd-pill dd-pill--cache" x="54" y="244" width="216" height="26" rx="13"></rect><text class="dd-pilltext dd-pilltext--cache" x="162" y="262" text-anchor="middle">Cacheable · stale is OK</text><path class="dd-link" d="M162 284 V362" marker-end="url(#dd-arrow)"></path><rect class="dd-box dd-box--data" x="30" y="366" width="264" height="76" rx="12"></rect><text class="dd-data" x="162" y="396" text-anchor="middle">Local cache</text><text class="dd-sub" x="162" y="420" text-anchor="middle">+ phonebook</text></g><g><rect class="dd-box dd-box--domain" x="318" y="172" width="264" height="112" rx="12"></rect><text class="dd-title" x="450" y="204" text-anchor="middle">Wallet &amp; Limits</text><text class="dd-sub" x="450" y="228" text-anchor="middle">Can I afford it?</text><rect class="dd-pill dd-pill--live" x="342" y="244" width="216" height="26" rx="13"></rect><text class="dd-pilltext dd-pilltext--live" x="450" y="262" text-anchor="middle">Must be fresh</text><path class="dd-link" d="M450 284 V362" marker-end="url(#dd-arrow)"></path><rect class="dd-box dd-box--data" x="318" y="366" width="264" height="76" rx="12"></rect><text class="dd-data" x="450" y="396" text-anchor="middle">Live balance</text><text class="dd-sub" x="450" y="420" text-anchor="middle">+ daily fee rules</text></g><g><rect class="dd-box dd-box--domain" x="606" y="172" width="264" height="112" rx="12"></rect><text class="dd-title" x="738" y="204" text-anchor="middle">Execution &amp; Recovery</text><text class="dd-sub" x="738" y="228" text-anchor="middle">Did it go through?</text><rect class="dd-pill dd-pill--recover" x="630" y="244" width="216" height="26" rx="13"></rect><text class="dd-pilltext dd-pilltext--recover" x="738" y="262" text-anchor="middle">Uncertain-state path</text><path class="dd-link" d="M738 284 V362" marker-end="url(#dd-arrow)"></path><rect class="dd-box dd-box--data" x="606" y="366" width="264" height="76" rx="12"></rect><text class="dd-data" x="738" y="396" text-anchor="middle">Idempotency key</text><text class="dd-sub" x="738" y="420" text-anchor="middle">+ timeout reconciliation</text></g></svg><svg class="post-figure-svg post-figure-svg--tall" viewBox="0 0 360 640" role="img" aria-labelledby="dd-title-t dd-desc-t"><title id="dd-title-t">Wallet transfer: domain and component diagram</title><desc id="dd-desc-t">Transfer Screen UI depends on three domains. Contacts and Identity uses a local cache and phonebook and can be stale. Wallet and Limits uses a live balance and daily fee rules and must be fresh. Execution and Recovery uses an idempotency key and timeout reconciliation to handle uncertain network state.</desc><defs><marker id="dd-arrow-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="dd-arrowhead"></path></marker></defs><rect class="dd-box dd-box--ui" x="16" y="12" width="328" height="52" rx="12"></rect><text class="dd-title" x="180" y="44" text-anchor="middle">Transfer Screen UI</text><path class="dd-link" d="M30 64 V508"></path><g><path class="dd-link" d="M30 156 H54" marker-end="url(#dd-arrow-t)"></path><rect class="dd-box dd-box--domain" x="56" y="112" width="288" height="92" rx="12"></rect><text class="dd-title" x="72" y="140">Contacts &amp; Identity</text><text class="dd-sub" x="72" y="162">Who can I pay?</text><rect class="dd-pill dd-pill--cache" x="72" y="172" width="200" height="24" rx="12"></rect><text class="dd-pilltext dd-pilltext--cache" x="84" y="188">Cacheable · stale is OK</text><path class="dd-link" d="M200 204 V220" marker-end="url(#dd-arrow-t)"></path><rect class="dd-box dd-box--data" x="56" y="224" width="288" height="56" rx="12"></rect><text class="dd-data" x="72" y="248">Local cache</text><text class="dd-sub" x="72" y="268">+ phonebook</text></g><g><path class="dd-link" d="M30 332 H54" marker-end="url(#dd-arrow-t)"></path><rect class="dd-box dd-box--domain" x="56" y="288" width="288" height="92" rx="12"></rect><text class="dd-title" x="72" y="316">Wallet &amp; Limits</text><text class="dd-sub" x="72" y="338">Can I afford it?</text><rect class="dd-pill dd-pill--live" x="72" y="348" width="200" height="24" rx="12"></rect><text class="dd-pilltext dd-pilltext--live" x="84" y="364">Must be fresh</text><path class="dd-link" d="M200 380 V396" marker-end="url(#dd-arrow-t)"></path><rect class="dd-box dd-box--data" x="56" y="400" width="288" height="56" rx="12"></rect><text class="dd-data" x="72" y="424">Live balance</text><text class="dd-sub" x="72" y="444">+ daily fee rules</text></g><g><path class="dd-link" d="M30 508 H54" marker-end="url(#dd-arrow-t)"></path><rect class="dd-box dd-box--domain" x="56" y="464" width="288" height="92" rx="12"></rect><text class="dd-title" x="72" y="492">Execution &amp; Recovery</text><text class="dd-sub" x="72" y="514">Did it go through?</text><rect class="dd-pill dd-pill--recover" x="72" y="524" width="200" height="24" rx="12"></rect><text class="dd-pilltext dd-pilltext--recover" x="84" y="540">Uncertain-state path</text><path class="dd-link" d="M200 556 V572" marker-end="url(#dd-arrow-t)"></path><rect class="dd-box dd-box--data" x="56" y="576" width="288" height="56" rx="12"></rect><text class="dd-data" x="72" y="600">Idempotency key</text><text class="dd-sub" x="72" y="620">+ timeout reconciliation</text></g></svg></div><figcaption><strong>Figure 1.</strong> Five minutes of decomposition turns one flat mockup into three domains with different freshness and failure rules.</figcaption></figure>

Once you see those boundaries on paper:

- You realize **Contacts** can load from a local cache while **Wallet Limits** must be fresh.
- You notice **Transfer Execution** needs an uncertain-state recovery path if the network drops mid-request.
- Architecture becomes obvious, because it simply mirrors the boundaries you just mapped, rather than forcing the problem into a template you copied from another project.

## Step 2: Build a flow skeleton before polish

Before building custom animations or polished cards, wire up a bare-bones flow skeleton: plain screens, stubbed data, and real navigation transitions from entry point to completion.

A flow skeleton answers structural questions early:

- What happens when the user hits the OS back gesture mid-transfer?
- Where does state live if the user navigates away to top up their balance and returns?
- Does deep-linking into a transaction receipt work without mounting three parent screens first?

## Step 3: Challenge the designer with worst-case content

Designers naturally design for the happy path. Look at almost any Figma card:

- **Name:** Amine K.
- **Amount:** 2,500.00 DZD
- **Status:** Completed

Production data is never that polite. Before writing production UI code, sit with the designer and test the layout against the worst content imaginable, so the layout breaks in Figma and not in production.

| Stress case | Example | What it exposes |
| --- | --- | --- |
| Extreme string lengths | A 48-character registered business name on a KYB merchant receipt | Truncate, wrap, or stack? |
| Large numbers | 148,950,000.00 DZD next to a status badge on a 360dp screen | Which element keeps priority? |
| Mixed LTR/RTL | Arabic labels, an English merchant name, and a 20-digit IBAN in one row | Direction handling and alignment |
| Font scaling | System text scale at 1.5x or 2.0x | Fixed heights and overflow |
| Degraded states | Missing photos, zero history, 500+ items, multi-sentence errors | Empty, loading, and error design |

### Why naive Flutter layouts fail under real content

A classic Figma-to-Flutter trap looks fine with “Amine K.” and “2,500 DZD”, then throws a `RenderFlex overflowed` exception the moment a real merchant name arrives.

<p class="code-label code-label--bad">✗ Breaks · <code>transaction_row.dart</code></p>

```dart
// Breaks on long merchant names, large amounts, or 1.8x font scale
Row(
  mainAxisAlignment: MainAxisAlignment.spaceBetween,
  children: [
    Text(transaction.merchantName, style: titleStyle),
    Text(transaction.formattedAmount, style: amountStyle),
  ],
)
```

Stress-testing that row early forces an explicit layout contract between engineering and design: which element truncates, which wraps, and when the row stacks vertically.

That contract is exactly what the companion repository for this article encodes: [**flutter_design_stress_harness**](https://github.com/hachem-djefafla/flutter_design_stress_harness) runs the row against a matrix of worst-case payloads — extreme merchant names, 148,950,000.00 DZD amounts, Arabic RTL, and a **1.8x accessibility font scale** — on a 360dp viewport. The naive row passed the happy path and threw a `RenderFlex overflowed` the moment the 1.8x profile hit it: text scaling multiplies the name *and* the amount, and a horizontal `Row` has no width left to give.

The fix is not a smaller font. It is an explicit layout contract that reads the text scale and changes shape before it overflows:

<p class="code-label code-label--good">✓ Fixed · <code>transaction_row.dart</code> · SafeTransactionRow</p>

```dart
/// Hardened layout contract:
/// - Bounds amount width and scales down gracefully on compact screens.
/// - Switches to a vertical stack at large accessibility text scales (> 1.35x).
class SafeTransactionRow extends StatelessWidget {
  const SafeTransactionRow({super.key, required this.item});

  final TransactionItem item;

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;
    // Ask the OS what the user's font scale actually is — don't assume 1.0.
    final scaledBaseSize = MediaQuery.textScalerOf(context).scale(16);
    final stackVertically = scaledBaseSize > 21.6; // > 1.35x text scale

    final merchantDetails = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          item.merchantName,
          maxLines: stackVertically ? 3 : 2,
          overflow: TextOverflow.ellipsis,
          style: textTheme.titleMedium,
        ),
        const SizedBox(height: 4),
        Text(
          item.status,
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
          style: textTheme.bodySmall,
        ),
      ],
    );

    final amountText = FittedBox(
      fit: BoxFit.scaleDown,
      alignment: stackVertically
          ? AlignmentDirectional.centerStart
          : AlignmentDirectional.centerEnd,
      child: Text(
        item.formattedAmount,
        maxLines: 1,
        softWrap: false,
        style: textTheme.titleMedium?.copyWith(
          fontWeight: FontWeight.bold,
        ),
      ),
    );

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: LayoutBuilder(
          builder: (context, constraints) {
            // Large text scale: stop fighting for one line and stack.
            if (stackVertically) {
              return Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  merchantDetails,
                  const SizedBox(height: 10),
                  amountText,
                ],
              );
            }

            // Compact horizontal mode: give the amount a hard width budget
            // so the merchant name can never squeeze it past the card edge.
            return Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(child: merchantDetails),
                const SizedBox(width: 12),
                ConstrainedBox(
                  constraints: BoxConstraints(
                    maxWidth: constraints.maxWidth * 0.48,
                  ),
                  child: amountText,
                ),
              ],
            );
          },
        ),
      ),
    );
  }
}
```

Three decisions in that widget do the work:

- **`MediaQuery.textScalerOf(context).scale(16)`** reads the real system font scale instead of assuming `1.0`. At 1.8x the base size comes back as 28.8px, which crosses the 1.35x threshold and flips `stackVertically` on — the row becomes a `Column` before the text ever overflows.
- **`LayoutBuilder`** supplies the card’s actual width, so the amount gets a `ConstrainedBox` budget of `maxWidth * 0.48` in horizontal mode rather than competing unbounded with the merchant name.
- **`FittedBox(fit: BoxFit.scaleDown)`** is the last line of defense: an amount like `148,950,000.00 DZD` shrinks to fit its budget instead of painting over the card edge.

> **The 1.8x catch**
>
> The overflow that exposed this was not a 48-character name — it was a normal-length row at **1.8x font scale**. Font scaling multiplies every text widget in the layout, so a row that fits perfectly at 1.0x can fail at 1.8x with the exact same content. Reading the scale with `textScalerOf` and stacking past 1.35x is what makes the widget survive the accessibility settings real users actually enable.

The harness’s test suite (`test/stress_matrix_test.dart`) pins this down: it replays all four profiles — happy path, worst-case strings, Arabic RTL, and 1.8x font scale — on a 360dp viewport and fails CI the moment any `RenderFlex` overflows, so the contract cannot silently regress.

## A pre-code checklist for every new feature

> **Before you scaffold anything**
>
> - **Map domains first.** Sketch components, data sources, and failure states before creating architecture folders.
> - **Validate the skeleton.** Prove the navigation and state lifecycle end to end with unstyled screens.
> - **Break the mockup early.** Review empty, long-text, RTL, large-font, and error variants with your designer while changes cost minutes in Figma instead of days in code.
> - **Automate the worst case.** Turn those extreme payloads into widget and golden tests so regressions never sneak back in — the [companion stress harness](https://github.com/hachem-djefafla/flutter_design_stress_harness) for this article does exactly that for the transaction row.
