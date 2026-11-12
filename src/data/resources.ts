// Shared data for the AI documentation toolkits shown on /resources. `id`
// doubles as the anchor id (linkable as /resources#id), the Sender.net
// form/resource key, and the `resource` query param used by success.astro —
// keep it in sync with netlify/functions/subscribe.mjs and success.astro's
// RESOURCE_FILES map if you rename one.
//
// Set `hidden: true` to pull a toolkit off the grid without losing the
// content — flip it back to reinstate.
export interface Toolkit {
  id: string;
  formName: string;
  tag: string;
  tagColor: string;
  title: string;
  audience: string;
  desc: string;
  contents: string[];
  ctaLabel: string;
  hidden?: boolean;
}

export const toolkits: Toolkit[] = [
  {
    id: 'ai-docs-playbook',
    formName: 'ai-docs-playbook',
    tag: 'Free · For individual writers',
    tagColor: 'tag-purple',
    title: 'The AI Docs Playbook',
    audience: 'Practical AI workflows for technical writers who want a more consistent documentation process.',
    desc: 'Five reusable workflows based on documentation work. They work with ChatGPT, Claude, Gemini, and other AI assistants.',
    contents: [
      'Set up an AI assistant with the right documentation context so it works based on your standards instead of making assumptions.',
      'Turn support conversations into clear, actionable documentation tasks.',
      'Draft documentation from screenshots while identifying details that still need to be verified.',
      'Run a copy edit that checks your documentation against your style guide without rewriting your voice.',
      'Create or restructure documentation pages using established documentation patterns.',
    ],
    ctaLabel: 'Get the Playbook',
  },
  {
    id: 'ai-doc-pipeline',
    formName: 'ai-doc-pipeline',
    tag: 'Free · For technical writers & docs teams',
    tagColor: 'tag-teal',
    title: 'The AI Documentation Pipeline',
    audience: 'For technical writers and documentation leads who keep their docs in a git repository and want the whole team to use AI the same way.',
    desc: 'Five skills that take a documentation ticket through research, planning, drafting, and review. Each skill saves its work to a file, so everyone follows the same process and anyone can see how a page was put together.',
    contents: [
      'The documentation process behind the skills, and why AI makes it easy to skip research and planning.',
      'Five skills for branching, research, planning, drafting, and review, which you can run in order or one at a time.',
      'A walkthrough of one ticket through all five skills, with screenshots of each stage.',
      'An AGENTS.md template that gives your AI coding agent your style rules and repository layout.',
      'Setup for Claude Code, Codex, GitHub Copilot, Cursor, and Gemini CLI, with the skills in a public repository.',
    ],
    ctaLabel: 'Get the Pipeline',
  },
  {
    id: 'ai-ready-docs-framework',
    formName: 'ai-ready-docs-framework',
    tag: 'Free · For docs teams & leads',
    tagColor: 'tag-neutral',
    title: 'The AI-Ready Documentation Framework',
    audience: 'For documentation leads and teams preparing their docs for AI tools, including coding agents, copilots, and RAG systems.',
    desc: 'A seven-phase framework for improving how AI tools discover, read, and use documentation. It covers benchmarking, machine-readable delivery, content structure, agent instruction files, AI-assisted workflows, maintenance, and measurement.',
    contents: [
      'The seven-phase framework: baseline benchmarking, machine-readable delivery, page structure improvements, agent instruction files, AI-assisted contribution workflows, maintenance, and measurement.',
      'How to create and automate llms.txt and llms-full.txt, with setup guidance for Docusaurus, MkDocs, Sphinx, Read the Docs, and GitBook.',
      'The reference-table pattern for converting configuration documentation from paragraphs into structured content that AI tools can extract more easily.',
      'An AGENTS.md template with guidance on writing useful instructions and deciding what belongs in the file.',
      'A companion case study showing how one team measured problems, prioritized fixes, and decided which changes were worth building.',
    ],
    ctaLabel: 'Get the Framework',
  },
  {
    id: 'translation-pipeline',
    formName: 'translation-pipeline',
    tag: 'Free · For multilingual teams',
    tagColor: 'tag-yellow',
    title: 'The AI Translation Pipeline',
    audience: 'For teams maintaining documentation in multiple languages who want a more reliable translation workflow.',
    desc: 'A structured system for translating documentation with change detection, glossary management, and human review built into the process. It helps teams automate repetitive translation work while keeping control over terminology and quality.',
    contents: [
      'Translation script with change detection: translates only the content that has changed since the last run.',
      'CI workflow: creates translation updates in a separate branch and opens a pull request for human review.',
      'Three-layer glossary system: manages terminology at the global, folder, and file levels.',
      'Review guide: helps reviewers identify common AI translation issues and check for accuracy before publishing.',
    ],
    ctaLabel: 'Get the Translation Pipeline',
  },
];

export const visibleToolkits = toolkits.filter((t) => !t.hidden);
