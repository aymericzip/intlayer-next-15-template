# Next.js 15 + Intlayer template

A Next.js 15 app ready to translate: 19 languages, one URL per language, and a live demo of each Intlayer feature with its code next to it.

[Live demo](https://next-15.intlayer.org) · [Setup guide](https://intlayer.org/doc/environment/nextjs/15) · [Intlayer on GitHub](https://github.com/aymericzip/intlayer)

## Get started

```sh
git clone https://github.com/aymericzip/intlayer-next-15-template.git my-app
cd my-app
npm install
npm run dev
```

Open <http://localhost:3000>.

## Make it yours

| To                       | Do this                                                                                                  |
| ------------------------ | -------------------------------------------------------------------------------------------------------- |
| Change a text            | Edit [`components/showcase.content.ts`](./components/showcase.content.ts), or any other `*.content` file |
| Add or remove a language | Edit `locales` in [`intlayer.config.ts`](./intlayer.config.ts)                                           |
| Translate missing texts  | `npx intlayer fill` ([AI provider setup](https://intlayer.org/doc/concept/cli/fill))                     |
| Edit texts in the page   | `npm run start:editor`, then open <http://localhost:8000>                                                |

The database, live content and analytics demos need an access key from [Intlayer Studio](https://studio.intlayer.org), set in `INTLAYER_CLIENT_ID` and `INTLAYER_CLIENT_SECRET`.

## Why Intlayer

- Each component keeps its texts in a file beside it, and TypeScript flags a missing or misspelled key.
- The build leaves out the texts your app never reads, so pages stay light.
- Missing translations are filled by the AI provider you choose, with your own key.
- Teammates can edit texts directly in the page with the free visual editor.

[Read more about Intlayer](https://intlayer.org/doc/why)

## Going further

- [Step-by-step guide](https://intlayer.org/doc/environment/nextjs/15)
- [Everything a content file can do](https://intlayer.org/doc/concept/content)
- [Configuration options](https://intlayer.org/doc/concept/configuration)
- [Discord](https://discord.gg/7uxamYVeCk) for questions, [GitHub issues](https://github.com/aymericzip/intlayer/issues) for bugs
