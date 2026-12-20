---
layout: page
permalink: /research/
title: Research
description: >-
  I develop **adaptive inductive biases for data-efficient optimization and discovery**. These are assumptions that open-ended search can propose, optimization can revise, and limited data can fit.
nav: true
nav_order: 0
---

<!-- _pages/research.md -->

<style>
/* This page renders inside .container (default.liquid), capped at 1140px by
    _base.scss, unlike the About page's uncapped .wide-about-container.
    Widen it here so the publication cards have more room. */
.container.mt-5 {
    max-width: 75% !important;
}

@media (max-width: 768px) {
    .container.mt-5 {
        max-width: 95% !important;
    }
}

/* Compact publication cards for inline use within the topic sections below */
.research-pubs .blog-post-card-horizontal {
    padding: 1.1rem 1.25rem;
    min-height: auto;
    margin-bottom: 1rem;
}
.research-pubs .post-title-horizontal {
    font-size: 1.4rem !important;
    margin-bottom: 0.35rem;
}
.research-pubs .post-date {
    font-size: 1.05rem;
    margin-bottom: 0.6rem;
}
.research-pubs .post-tags-left .tag-link {
    font-size: 0.76rem;
    padding: 0.32rem 0.78rem;
}
.research-pubs .post-right-section {
    padding-top: 0;
}
.research-pubs .paper-thumbnail {
    max-height: 190px;
}

.post article .gp-separator {
    margin-top: 1.5rem;
    margin-bottom: 2rem;
}

.post article .gp-separator + h2 {
    margin-top: 3rem !important;
}

.research-pubs {
    margin-bottom: 0.75rem;
}

.research-pubs .publication-abstract {
    margin-top: 1.5rem;
}

.post article .research-pubs + h2 {
    margin-top: 4.5rem !important;
}

/* Three-line clamp with inline "read more..." (see assets/js/research-readmore.js).
   The toggle matches .more-authors-toggle: gray, underlined, theme-color hover. */
.research-clamp {
    position: relative;
}

.research-clamp > p {
    margin-bottom: 0;
}

.post article .research-clamp {
    margin-bottom: 1.5rem;
}

.research-clamp.is-clamped > p {
    max-height: var(--clamp-height);
    overflow: hidden;
}

.research-clamp-toggle {
    appearance: none;
    -webkit-appearance: none;
    display: inline;
    margin: 0;
    border: 0;
    background: none;
    padding: 0;
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    line-height: inherit;
    letter-spacing: inherit;
    color: #999;
    cursor: pointer;
    text-decoration: underline;
}

.research-clamp-toggle:hover,
.research-clamp-toggle:focus-visible {
    color: var(--global-theme-color);
}

.research-clamp-toggle:focus-visible {
    outline: 2px solid #999;
    outline-offset: 2px;
}

.research-clamp.is-clamped .research-clamp-toggle {
    position: absolute;
    right: 0;
    bottom: 0;
    z-index: 1;
    padding: 0 0 0 3.5em;
    background: linear-gradient(
        to right,
        transparent 0%,
        var(--global-bg-color) 2.6em,
        var(--global-bg-color) 100%
    );
}
</style>
<script defer src="{{ '/assets/js/research-readmore.js' | relative_url }}"></script>

<!-- GP / Bayesian optimization separator -->
<div class="gp-separator" aria-hidden="true">
  <svg class="gp-separator-svg" role="presentation" focusable="false"></svg>
</div>
<script src="{{ '/assets/js/gp-separator.js' | relative_url }}"></script>

**How can a learning system use limited data and computation well when its modeling assumptions may need to change?**
{: .no-readmore }

I study this through **inductive bias**, the assumptions that make some patterns easier to learn than others. A kernel is a clear example. It sets which inputs count as similar, how observations constrain unseen points, and where uncertainty sends the next experiment. Two flexible models can disagree on a small dataset, because one makes the useful pattern cheap to learn and the other makes it expensive. My PhD thesis asks how to [discover these assumptions](#open-ended-model-discovery), [revise them during optimization](#adaptive-optimization), and [fit them efficiently](#efficient-learning).
{: .no-readmore }

## Open-ended model discovery

A search can only use an assumption that it is able to propose. My most developed work on this question uses language models and coding agents to propose kernels.

[CAKE](#suwandi2025cake) puts kernel design inside the Bayesian optimization loop. A language model proposes and revises kernel compositions from the task description and the data seen so far. Each candidate is ranked by how well it fits and by the experiments it would recommend.

[Kernel Autoresearch (Kernaut)](#suwandi2026kernaut) extends this from compositions to programs and treats kernel design as open-ended model discovery. Coding agents write kernels as code. Construction contracts make sure that every accepted program is a valid kernel, and a quality-diversity archive keeps high-performing kernels whose behavior differs. As a result, the search keeps a varied set of strong designs instead of a single one.

[Agentic Kernel Discovery](#suwandi2027akd) is a method for high-dimensional structured inputs. A coding agent writes representation programs, and construction contracts keep the resulting kernels valid. We applied it to molecules, DNA sequences, and proteins. The selected kernels improve geometric mean predictive density by about 9% on DNA, 6% to 12% on molecules, and 4% on drug--target affinities over the best hand-designed reference, and they also outperform references with pretrained embeddings on average.

The same search also fits a forecasting kernel. [Agentic Kernel Discovery for wireless traffic](#suwandi2026spct) uses Kernaut to choose a Gaussian process kernel for uplink traffic. The selected D2M kernel combines a daily periodic term with two Matérn components. On the test day it lowers five-minute mean absolute error by 8.8% on cells and 12.7% on grids relative to a daily periodic baseline. The paper received the Best Paper Award at SPCT 2026.

The same idea applies when an agent proposes a whole workflow instead of a kernel. [LLM4Chip-R1](#li2026llm4chip) has a language model write and debug electromagnetic simulation code and configure the optimizer, so users without photonics expertise can build inverse-design pipelines for photonic-crystal surface-emitting lasers.

<div class="publications research-pubs">
{% bibliography --group_by none --query @*[key=suwandi2025cake]* %}
{% bibliography --group_by none --query @*[key=suwandi2026kernaut]* %}
{% bibliography --group_by none --query @*[key=suwandi2027akd]* %}
{% bibliography --group_by none --query @*[key=suwandi2026spct]* %}
{% bibliography --group_by none --query @*[key=li2026llm4chip]* %}
</div>

## Adaptive optimization

When each evaluation is expensive, the inductive bias also decides which point to query next. [GRAPE](#suwandi2026grape) targets high-dimensional black-box search, including adversarial attacks and LLM prompt optimization. It first reduces uncertainty about the local gradient, then picks the direction with the largest expected decrease conditional on descent. This matters because a step that is almost sure to descend can still be too small to justify the query.

[Q-exponential Bayesian optimization](#suwandi2026qed) keeps a closed-form acquisition function and adds a shape parameter that sets how heavily large deviations are weighted. On beamformer and adaptive-filter tuning, the heavier tail improves the search under impulsive outliers.

In ongoing work on **Multiverse Bayesian Optimization (MvBO)**, I ask how a finite representation budget should be shared across complementary kernels whose features are fitted jointly. Which useful directions survive that budget, and how does the structure that is left out change later optimization?

<div class="publications research-pubs">
{% bibliography --group_by none --query @*[key=suwandi2026grape]* %}
{% bibliography --group_by none --query @*[key=suwandi2026qed]* %}
</div>

## Efficient learning

Fitting the bias must stay cheap enough to leave budget for experiments. [Grid spectral mixture kernels](#suwandi2022gaussian) give multidimensional covariance a structured spectrum. [SLIM-KL](#suwandi2023gaussian) uses the sparsity of those weights, so agents can fit a kernel while raw data stays local. [ZAP](#suwandi2026breaking) estimates the full hyperparameter gradient from two loss evaluations, however many parameters there are.

The same interest in computational structure appears outside kernels. [FedMAvg](#wang2021demystifying) pairs alternating minimization with model averaging for communication-efficient federated matrix factorization. [MIMOMamba](#li2026mimomamba) uses a matrix polynomial, so a state-space model can mix channels and still train in linear time.

<div class="publications research-pubs">
{% bibliography --group_by none --query @*[key=suwandi2022gaussian]* %}
{% bibliography --group_by none --query @*[key=suwandi2023gaussian]* %}
{% bibliography --group_by none --query @*[key=suwandi2026breaking]* %}
{% bibliography --group_by none --query @*[key=wang2021demystifying]* %}
{% bibliography --group_by none --query @*[key=li2026mimomamba]* %}
</div>

## Prediction under interaction

An approximate universal predictor is trained under one policy and then used to plan under another. [Approximate Universal Prediction under Interaction](#suwandi2026universal) asks which error guarantees survive that change. The transfer coefficient factors into a policy likelihood ratio and the task evidence available before each prediction, so a rare task and a rarely visited action branch can compound. Within one fixed universal mixture, excess prediction error of order κη 2^K(μ) is sharp. For bounded returns, the value error is the probability of a poorly covered branch plus a square-root term in the training KL budget.

<div class="publications research-pubs">
{% bibliography --group_by none --query @*[key=suwandi2026universal]* %}
</div>

Three things decide what limited data can teach. They are which alternatives search can propose, what a model treats as cheap to learn, and how fast that preference can be fitted. I combine algorithm design, mathematical analysis, and empirical evaluation. If this overlaps with your interests, [email me](mailto:{{ site.email | encode_email }})!
{: .no-readmore }
