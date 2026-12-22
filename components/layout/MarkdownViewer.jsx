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
      ? '[&>ul]:m-0 [&>ul]:grid [&>ul]:list-none [&>ul]:grid-cols-1 [&>ul]:gap-3 [&>ul>li]:rounded-md [&>ul>li]:border [&>ul>li]:border-[#D1D5DB] [&>ul>li]:bg-white [&>ul>li]:p-4 [&>ul>li]:shadow-sm [&>ul>li>ul]:mt-2 [&>ul>li>ul]:border-t [&>ul>li>ul]:border-[#D1D5DB] [&>ul>li>ul]:pt-2 sm:[&>ul]:grid-cols-2 lg:[&>ul]:grid-cols-3'
      : '';

  return (
    <div
      className={`space-y-4 text-base leading-[26px] text-[#4B5563] ${cardListStyles} ${className}`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        components={{
          h1: ({ children }) => (
            Children.count(children) === 0 ? (
              <hr className="my-6 h-px border-0 bg-[#D1D5DB]" />
            ) : (
              <h1 className="text-[28px] font-bold leading-[38px] text-[#111827]">
                {children}
              </h1>
            )
          ),
          h2: ({ children }) => (
            <h2 className="text-[22px] font-semibold leading-[30px] text-[#111827]">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-lg font-semibold leading-[26px] text-[#111827]">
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
            <li className="pl-1 marker:text-[#00796B]">{children}</li>
          ),
          p: ({ children }) => (
            <p className="m-0 whitespace-pre-line text-pretty leading-[26px]">
              {children}
            </p>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-[#00796B] underline underline-offset-2 hover:text-[#005047]"
            >
              {children}
            </a>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-[#111827]">{children}</strong>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-[#00796B] pl-4 text-[#4B5563]">
              {children}
            </blockquote>
          ),
          hr: () => (
            <hr className="my-6 h-px border-0 bg-[#D1D5DB]" />
          ),
          pre: ({ children }) => (
            <pre className="overflow-x-auto rounded-md bg-[#F3F4F6] p-4 text-sm">
              {children}
            </pre>
          ),
          code: ({ children }) => (
            <code className="rounded bg-[#F3F4F6] px-1 py-0.5 text-sm text-[#111827]">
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
            <th className="border border-[#D1D5DB] bg-[#E7F3EF] px-3 py-2 font-semibold text-[#111827]">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-[#D1D5DB] px-3 py-2 align-top">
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
