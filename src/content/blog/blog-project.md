---
title: "Creating a personal blog"
description: "How difficult can it be?"
pubDate: 2026-12-23
category: "post"
tags:
  - AI
  - Astro Framework
draft: false
---

# A blog uh? Really innovative

So I wanted to change the previous static website that I had.

The first try to have anything resembling a personal website was an extension of my CV. I wasn't extremely happy with this approach because if anyone had my resume and my website, side by side, they would have pretty much the same information. The site would have a bit more information regarding my interest and personal projects (always related to programming).

This blog is my attempt to expand the topics and have a more personal tone and avoid an exclusively professionalized content.

## The vision

What I wanted to achieve with this was actually very clear. The first iteration had to have the following:
- Markdown support for writing the posts
- Modular. I should only add a new markdown file and automatically add it to the posts lists.
- Minimalist design
- I should have the option to change the theme later in the future.

With the requirements gathered it was time to do it... so I asked `ChatGPT`!

I'm not very fond of this AI era that we are entering (already living in it actually), but I need to stay updated to these recent changes. In my work I already use AI quite extensively and I thought that it was a good idea to use some of the things that I learned and apply it to this project.

## Do a Blog. Make no mistakes!

First I need a prompt. Here it is:

> I want to make a personal blog to be available via github pages. I already have a personal website in github and I'm looking to reuse the repo and turn it into a blog (https://github.com/miguelfAndrade/miguel_andrade/tree/old-website)
> The blog should have the following rules:
> 
> - Should have a minimalist design. I think I'll go with this (https://github.com/withastro/astro)
> - I need to be able to change the design in the future
> - It needs to be modular for the post. I want to use markdown as an easy way to write articles.
> - It needs to handle automatically new articles additions (Maybe a folder with all the articles and javascript to load them)
>
> For these requirements make a step by step plan to achieve this

How I get to this prompt? Well, I used a basic way to communicate with the AI. I've just asked stuff to it!

```mermaid
flowchart TD
    A[Resource search] --> B[Analyze search results and narrow choices]
    B --> C[Create the prompt based on the choices made]
    C --> D[Follow the To-Do list and apply it to the repo]
    D --> E[Troubleshoot the current blog state]
    E --> F[Ask for more features]
    F --> E
    F --> G[Good enough to commit]
    G --> F
```

In a nutshell this was the workflow I used during almost 2 hours to have a first version. I must say it was pretty impressive to have all this without an agentic workflow running locally. And it cost me 0€, because I used the free version of `ChatGPT`.

All of this is built on [Astro](https://astro.build/), a web framework for content-driven websites (The first phrase that is on their website). I was surprise I out-of-the-box it was. The structure was AI suggested and it looks something like this:

```
root/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
│
├── public/
│   └── img/
│
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   └── PostCard.astro
│   │
│   ├── content/
│   │   └── blog/
│   │       └── post.md
│   │
│   │
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── PostLayout.astro
│   │
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── 404.astro
│   │   └── blog/
│   │       ├── index.astro
│   │       └── [...slug].astro
│   │
│   ├── styles/
│   │   └── global.css
│   │
│   └── content.config.ts
│
├── astro.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

All the posts go under `root/src/content/blog/`. Here lives all the markdown files that will be transformed into HTML to appear as articles. The rest of the structure is almost all from the `Astro Framework`. 

The `.astro` files have the basic structure of the website and use custom tags from the framework.

We also have the CI in github, responsible for the website build and deploy for github pages.

The configuration files are a mix of astro specific files and node/npm basic files.

I'll not enter in technical details in this article, the intent here is to document the journey fo creating blog.

## Look at me! I'm a meat proxy now!

I still have refinements to do here, but they are pretty straight forward using this rudimentary AI workflow, which is enough for this work. Some of the pending features:
- Search bar (in the future when there are a lot of posts)
- Portuguese Language (Still thinking about this one. Not sure if I want to have double the work for the same post)

On a final note, I wanted to retire my old site and create a new one without taking one month to go in depth on a framework just to do a simple static site. This was way more easier than I thought and just shows to me the potential that this technology has. Although I really think the struggle of trying to build something is necessary to actually learn. The learning is more about the process than it is from the goal.

*This blog was AI made, but this article was totally human made (me). Expect mistakes! A lot of them!*
