export default function Container({ as: Element = 'div', className = '', children, ...props }) {
  return (
    <Element className={`mx-auto w-full max-w-screen-2xl p-4 sm:p-6 lg:p-8 ${className}`} {...props}>
      {children}
    </Element>
  );
}
