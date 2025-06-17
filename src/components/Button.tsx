import { CSSProperties, PropsWithChildren, useState } from 'react'

type Props = React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>


function Button({ children, ...props }: PropsWithChildren<Props>) {
  const [hover, setHover] = useState(false);

  const defaultStyle: CSSProperties = {
    width: '100px',
    height: '50px',
    color: '#101018',
    fontFamily: 'pixel',
    fontSize: 25,
    backgroundColor: hover ? '#DDDDDD': 'white',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    borderBottom: `${hover ? '3px' : '5px'} solid #303038`,
  }

  return (
    <div 
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...props}
      style={{...defaultStyle, ...props.style}} 
      >
      {children}
    </div>
  )
}

export default Button
