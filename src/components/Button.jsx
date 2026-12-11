const GRADIENT = 'bg-gradient-to-r from-[#4F39F6] to-[#9514FA]';

// variant "solid"   -> filled gradient button
// variant "outline" -> gradient border, white inside
// width             -> any CSS width, e.g. "165px", "100%", "12rem" (it is a minimum width,
//                      so longer text can still grow the button)
// href              -> renders an <a>; without it a real <button> is rendered
const Button = ({
  children,
  href,
  variant = 'solid',
  width,
  icon,
  className = '',
  backgroundColor,
  ...rest
}) => {
  const Tag = href ? 'a' : 'button';
  const tagProps = href ? { href } : { type: 'button' };

  if (variant === 'outline') {
    return (
      <Tag
        {...tagProps}
        {...rest}
        className={`inline-flex rounded-full ${GRADIENT} p-[1.5px] transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#4F39F6]/15 ${className}`}
      >
        <span
          style={{ minWidth: width }}
          className="inline-flex h-[49px] items-center justify-center gap-2.5 rounded-full bg-white px-5 text-base font-bold"
        >
          {icon}
          <span className={`${GRADIENT} bg-clip-text text-transparent`}>{children}</span>
        </span>
      </Tag>
    );
  }

  return (
    <Tag
      {...tagProps}
      {...rest}
      style={{ minWidth: width }}
      className={`inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full ${backgroundColor ? backgroundColor : GRADIENT} px-6 text-base font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#4F39F6]/25 ${className}`}
    >
      {icon}
      {children}
    </Tag>
  );
};

export default Button;
