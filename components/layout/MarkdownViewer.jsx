'use client';
import { Children } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';

export default function MarkdownViewer({
  content,
  className = '',
  listStyle = 'default',
}) {
  const cardListStyles =
    listStyle === 'cards'
      ? '[&>ul]:m-0 [&>ul]:grid [&>ul]:list-none [&>ul]:grid-cols-1 [&>ul]:gap-3 [&>ul>li]:rounded-md [&>ul>li]:border [&>ul>li]:border-border-subtle [&>ul>li]:bg-surface [&>ul>li]:p-4 [&>ul>li]:shadow-sm [&>ul>li>ul]:mt-2 [&>ul>li>ul]:border-t [&>ul>li>ul]:border-border-subtle [&>ul>li>ul]:pt-2 sm:[&>ul]:grid-cols-2 lg:[&>ul]:grid-cols-3'
      : '';

  return (
    <div
      className={`space-y-4 text-base leading-[26px] text-text-secondary ${cardListStyles} ${className}`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        components={{
          h1: ({ children }) => (
            Children.count(children) === 0 ? (
              <hr className="my-6 h-px border-0 bg-[#D1D5DB]" />
            ) : (
              <h1 className="text-[28px] font-bold leading-[38px] text-brand-accent">
                {children}
              </h1>
            )
          ),
          h2: ({ children }) => (
            <h2 className="text-[22px] font-semibold leading-[30px] text-brand-accent">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-lg font-semibold leading-[26px] text-brand-accent">
              {children}
            </h3>
          ),
          ul: ({ children }) => (
            <ul className="my-2 ml-5 list-disc space-y-1">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="my-2 ml-5 list-decimal space-y-1">{children}</ol>
          ),
          li: ({ children }) => (
            <li className="pl-1 marker:text-brand-accent">{children}</li>
          ),
          p: ({ children }) => (
            <p className="m-0 whitespace-pre-line text-pretty leading-[26px]">
              {children}
            </p>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-brand-accent underline underline-offset-2 hover:text-brand-teal-hover"
            >
              {children}
            </a>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-text-primary">{children}</strong>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-brand-teal pl-4 text-text-secondary">
              {children}
            </blockquote>
          ),
          hr: () => (
            <hr className="my-6 h-px border-0 bg-[#D1D5DB]" />
          ),
          pre: ({ children }) => (
            <pre className="overflow-x-auto rounded-md bg-app-bg p-4 text-sm">
              {children}
            </pre>
          ),
          code: ({ children }) => (
            <code className="rounded bg-app-bg px-1 py-0.5 text-sm text-text-primary">
              {children}
            </code>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border border-border-subtle bg-brand-teal-tint px-3 py-2 font-semibold text-text-primary">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-border-subtle px-3 py-2 align-top">
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
