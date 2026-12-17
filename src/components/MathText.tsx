import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
  block?: boolean;
}

type Segment =
  | { type: 'text'; value: string; bold: boolean }
  | { type: 'newline' }
  | { type: 'inline'; value: string; bold: boolean }
  | { type: 'display'; value: string };

function parseRichSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  let textBuffer = '';
  let bold = false;

  const flushText = () => {
    if (textBuffer.length > 0) {
      segments.push({ type: 'text', value: textBuffer, bold });
      textBuffer = '';
    }
  };

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      textBuffer += '$';
      i += 2;
      continue;
    }

    if (input[i] === '\n') {
      flushText();
      segments.push({ type: 'newline' });
      i += 1;
      continue;
    }

    if (input[i] === '*' && input[i + 1] === '*') {
      // Only toggle bold if there's a closing ** ahead (or we're closing an open bold)
      if (bold || input.indexOf('**', i + 2) !== -1) {
        flushText();
        bold = !bold;
        i += 2;
        continue;
      }
    }

    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flushText();
        segments.push({ type: 'display', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    if (input[i] === '$') {
      const end = input.indexOf('$', i + 1);
      if (end !== -1) {
        const inner = input.slice(i + 1, end);
        if (!inner.includes('\n')) {
          flushText();
          segments.push({ type: 'inline', value: inner.trim(), bold });
          i = end + 1;
          continue;
        }
      }
    }

    textBuffer += input[i];
    i += 1;
  }

  flushText();
  return segments;
}

function renderKatex(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return latex;
  }
}

export const MathText: React.FC<MathTextProps> = ({
  text,
  className = '',
  block = false,
}) => {
  const segments = useMemo(() => parseRichSegments(text), [text]);

  if (block && segments.length === 1 && segments[0].type === 'text') {
    const html = renderKatex(text, true);
    return (
      <div
        className={className}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'newline') {
          return <br key={idx} />;
        }
        if (seg.type === 'text') {
          return seg.bold ? (
            <strong key={idx} className="font-bold text-slate-900 dark:text-white">
              {seg.value}
            </strong>
          ) : (
            <React.Fragment key={idx}>{seg.value}</React.Fragment>
          );
        }
        const html = renderKatex(seg.value, seg.type === 'display');
        if (seg.type === 'display') {
          return (
            <span
              key={idx}
              className="block my-2 overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return (
          <span
            key={idx}
            className={`inline-block align-baseline mx-0.5 ${seg.bold ? 'font-bold' : ''}`}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
};

export const FormulaBox: React.FC<{ latex: string; className?: string }> = ({
  latex,
  className = '',
}) => {
  const html = useMemo(() => renderKatex(latex, true), [latex]);
  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
