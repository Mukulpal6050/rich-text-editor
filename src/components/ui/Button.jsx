function Button({ children, className = '', variant = 'primary', ...props }) {
  const classes = [
    'btn',
    variant === 'primary' ? '' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button


