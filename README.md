<img align="right" width="29%" src="studio/cover.svg" alt="A path through an isometric field of blocks">

# AI Engineer Handbook

**Can you cut a $3,000 inference bill to under $800 without dropping below the quality target?**

Run the experiment, inspect what failed and contribute a test that the next engineer can use. Read the guides directly on GitHub. No sign-up, model key or GPU required.

[**Start reading →**](docs/01_fundamentals.md) · [**Try the cost challenge**](#the-2200-challenge) · [Contribute](CONTRIBUTING.md)

[![Checks](https://github.com/0xSHSH/ai-engineer-handbook/actions/workflows/handbook.yml/badge.svg)](https://github.com/0xSHSH/ai-engineer-handbook/actions/workflows/handbook.yml)
[![Contributors](https://img.shields.io/github/contributors/0xSHSH/ai-engineer-handbook)](https://github.com/0xSHSH/ai-engineer-handbook/graphs/contributors)
[![MIT](https://img.shields.io/badge/license-MIT-bcff74)](LICENSE)

## Choose a first session

| Time | Goal | Start |
| --- | --- | --- |
| 5 min | See how a chatbot made a costly promise | [Failure museum](docs/production/01_incidents.md) |
| 10 min | Reproduce a retrieval bug without an LLM | [Retrieval exercise](docs/production/03_retrieval.md) |
| 20 min | Scope a campus FAQ on a ₹500 budget | [English](docs/production/02_budget.md) · [हिन्दी](docs/hi/01_budget.md) |
| 30 min | Practice a production design review | [Agent permissions](docs/production/04_agents.md) · [Release gates](docs/production/05_eval.md) |
| 7 sessions | Build a project for your portfolio | [Launch plan](docs/production/06_launch.md) |

<p><img width="77%" src="screens/home-1440.png" alt="Desktop handbook showing learning paths"> <img width="20%" src="screens/home-390.png" alt="Mobile light theme"></p>

## The $2,200 challenge

Start with one million calls per month. Each uses 1,000 input and 200 output tokens. The main model costs $2 per million input tokens and $5 per million output tokens. The smaller model costs $0.10 and $0.50 respectively. Can you meet the budget by routing at most 80% of requests to the smaller model? [Run the Python lab](labs/replay.py) or check the worked solution below. The quality score and prices are teaching assumptions. Use the separate calculator with your own rates for budgeting.

<details><summary>See the mission and one worked solution</summary>

![Cost and quality mission](screens/mission-1440.png)

One million monthly calls at 1,000 input and 200 output tokens each cost $3,000 using the example rates. Route 800,000 simpler calls to a smaller model at $0.0002 each. The remaining 200,000 cost $600. That gives **$760**, a saving of $2,240. A real rollout would require routing accuracy tests, representative quality checks and latency measurements.

</details>

**Try a counterexample.** In the retrieval playground, type “return window”. The expired policy wins. Why might adding more context make this worse? [Inspect the evidence](docs/production/03_retrieval.md).

## Reading map

- **Foundations** · [AI basics](docs/01_fundamentals.md) · [Assistants](docs/02_assistant_guide.md) · [Capabilities](docs/03_capability_guide.md) · [Models](docs/04_model_guide.md) · [Prompting](docs/05_prompt_engineering.md)
- **Build** · [Engineering roadmap](docs/06_engineering_roadmap.md) · [Workflows](docs/07_workflows.md) · [Templates](docs/08_templates/README.md) · [Project briefs](docs/09_examples/README.md) · [Image generation](docs/image-generation/AI_Image_Generation_Handbook.md)
- **Get hired** · [15 interview guides](docs/interviews/README.md) · [Python](docs/interviews/03_technical_python.md) · [System design](docs/interviews/08_system_design.md) · [SQL](docs/interviews/10_sql_guide.md)
- **Reference** · [FAQ](docs/10_faq.md) · [Resources](docs/11_resources.md) · [Roadmap](ROADMAP.md)

Use Ctrl or Cmd + K to search the offline reader. Bookmarks, progress and theme use browser storage when available. Private browsing, changing the folder or clearing site data may reset them. Source links and GitHub editing require internet access. Mermaid diagrams appear as text in the offline reader.

## Community gallery

| Lab | What to change | Evidence |
| --- | --- | --- |
| [Replay lab](labs/replay.py) | Add a synonym or change the effective date | Three Python checks with no external dependencies |
| [Cost mission](studio/engine.js) | Propose a different quality penalty | [Reproducible scenarios](studio/test.cjs) |

**First pull request?** [Pick a 15-minute task](CONTRIBUTING.md#your-first-15-minutes), [submit an incident](https://github.com/0xSHSH/ai-engineer-handbook/issues/new?template=incident.md) or [propose a translation](https://github.com/0xSHSH/ai-engineer-handbook/issues/new?template=first.md). The Contribute tab rotates through four challenges weekly. The project welcomes corrections and test cases as much as new chapters.

## Optional offline edition

[Download ZIP for offline use](https://github.com/0xSHSH/ai-engineer-handbook/releases/download/v2.0.0/Handbook.zip). Extract all files together and open index.html.

## Build and verify

Use Python 3.12 and Node.js 24 from the repository root.

~~~sh
python labs/replay.py
node --test studio/test.cjs
python -m pip install -r studio/requirements.txt
python studio/build.py
python -m pip install playwright
python -m playwright install chromium
python studio/browser.py
~~~

Open dist/index.html locally or serve the dist directory from a static host. The build checks relative file targets in rendered guide links. Browser tests check the reader, mission and mobile layout. External sources and factual claims still need human review.

## Support the handbook

Star the repository, review an exercise or share a reproducible failure. [Meet the contributors](https://github.com/0xSHSH/ai-engineer-handbook/graphs/contributors).

Maintained by **Shanmukh Sharma** · [MIT license](LICENSE) · [Changelog](CHANGELOG.md)


---

If you found this repository useful, you can support [Shanmukh Sharma’s open-source work](https://buymeacoffee.com/shanmukhsharma).

[![Buy me a coffee](https://img.shields.io/badge/Buy_me_a_coffee-FFDD00?style=flat-square&logo=buymeacoffee&logoColor=000000)](https://buymeacoffee.com/shanmukhsharma)
