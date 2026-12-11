import { useState } from "react";
import { Card } from "@ds";
import {
  DEFAULT_LANGUAGE,
  DICTIONARIES,
  LANGUAGES,
  STEP_ONE_KEYS,
  STEP_ONE_LANGUAGES,
  STEP_THREE_HTML,
  STEP_THREE_JS,
  STEP_TWO_SNIPPET,
  type LanguageCode,
} from "@/data/plugins/i18";
import { CodeBlock, InlineCode } from "./parts/CodeBlock";
import { LanguageFlag } from "./parts/LanguageFlag";

function dictionaryJson(code: LanguageCode): string {
  const entries = STEP_ONE_KEYS.map((key) => `    "${key}": "${DICTIONARIES[code][key]}"`);
  return `{\n${entries.join(",\n")}\n}`;
}

function StepLabel({ children }: { children: string }) {
  return (
    <span className="mb-2.5 inline-block bg-ds-success/15 px-2.75 py-1.5 text-xs font-bold text-ds-success uppercase">
      {children}
    </span>
  );
}

export default function I18Screen() {
  const [language, setLanguage] = useState<LanguageCode>(DEFAULT_LANGUAGE);
  const dictionary = DICTIONARIES[language];

  return (
    <div className="grid grid-cols-1 gap-5">
      <Card title="Example">
        <h5 className="mb-2.5 text-ds-body text-ds-ink">
          You can change the language of demo text as well as the menu with simple function fire on buttons click. Try it:
        </h5>
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Language">
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setLanguage(item.code)}
              className="inline-flex h-9.25 cursor-pointer items-center gap-1.5 rounded-ds-xs border border-transparent bg-ds-surface-pearl px-4 text-ds-body font-medium text-ds-surface-tile-3 transition-colors hover:bg-ds-canvas-parchment focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
            >
              <LanguageFlag code={item.flag} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
        <h5 className="mt-5 mb-2 text-ds-body text-ds-ink">Example:</h5>
        <div
          className="h-21.25 border border-dashed border-ds-hairline bg-ds-surface-pearl/15 p-6"
          lang={language}
        >
          <p data-lang="demo-text" className="text-ds-ink">
            {dictionary["demo-text"]}
          </p>
        </div>
      </Card>

      <Card title="i18support Configuration" bodyClassName="flex flex-col gap-5">
        <div>
          <StepLabel>Step 1</StepLabel>
          <p className="mb-4 text-ds-ink-muted-48">
            To enable i18n support in your application, you need to define all translatable text. The most effective way
            to do this is by storing the text in an external JSON file. For example:
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {STEP_ONE_LANGUAGES.map((code) => (
              <div key={code}>
                <h5 className="mb-2.5 text-ds-body text-ds-ink">{`${code}.json`}</h5>
                <CodeBlock language="javascript">{dictionaryJson(code)}</CodeBlock>
              </div>
            ))}
          </div>
        </div>
        <div>
          <StepLabel>Step 2</StepLabel>
          <p className="mb-4 text-ds-ink-muted-48">
            Next you need to add html indicators in all place you want to use{" "}
            <InlineCode>data-lang</InlineCode> .
          </p>
          <CodeBlock language="markup">{STEP_TWO_SNIPPET}</CodeBlock>
        </div>
        <div>
          <StepLabel>Step 3</StepLabel>
          <p className="mb-4 text-ds-ink-muted-48">
            After that if you want to change the language you just need to add buttons and fire the{" "}
            <InlineCode>selectedLanguage</InlineCode> .
          </p>
          <div className="w-full md:w-1/2">
            <h5 className="mb-2.5 text-ds-body text-ds-ink">HTML Code</h5>
            <CodeBlock language="markup">{STEP_THREE_HTML}</CodeBlock>
            <h5 className="mt-5 mb-2.5 text-ds-body text-ds-ink">Javascript Code</h5>
            <CodeBlock language="javascript">{STEP_THREE_JS}</CodeBlock>
          </div>
        </div>
      </Card>
    </div>
  );
}
